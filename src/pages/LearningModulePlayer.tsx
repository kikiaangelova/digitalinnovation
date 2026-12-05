import { useEffect, useState, useCallback, useRef } from 'react';
import { LearningPhaseBar, WhatYouWillLearn, THEORY_MODULE_OUTCOMES } from '@/components/learning/LearningStructure';
import StructuredFeedback from '@/components/feedback/StructuredFeedback';
import SkillsImproved from '@/components/learning/SkillsImproved';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useLang } from '@/context/LangContext';
import { supabase } from '@/integrations/supabase/client';
import AppHeader from '@/components/layout/AppHeader';
import { LEARNING_MODULES, type LearningModule, type QuizQuestion } from '@/data/learning-modules';
import { fetchProtectedLearningModule } from '@/lib/learning-module-service';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import { awardXp } from '@/lib/xp';
import ReactMarkdown from 'react-markdown';
import { AutoTermTooltips } from '@/components/ui/term-tooltip';
import {
  shouldAwardCompletionXp,
  buildRevisionReopenPayload,
  buildRevisionRowFilters,
  buildFeedbackQueryFilters,
  deriveRevisionState,
  revisionStateLabel,
} from '@/lib/content-mvp-revision';
import {
  CasePackBlock, EntryTaskBlock, LearningOutcomesBlock, MisconceptionsBlock,
  ModelBoundariesBlock, QualityStatusBadge, SourcePackBlock,
} from '@/components/learning/PilotStudentSections';
import {
  ArrowLeft, BookOpen, CheckCircle2, XCircle, Brain, Target,
  Lightbulb, Rocket, Send, ChevronRight, FileText, Zap, BarChart3,
  Save, Clock, Loader2, MessageSquare, RotateCcw,
} from 'lucide-react';

type Phase = 'theory' | 'quiz' | 'case_study' | 'sim_decision' | 'analytical' | 'application' | 'results';

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

/**
 * Modules where a teacher-feedback driven revision loop is enabled.
 * Everything else keeps the existing first-completion flow unchanged.
 */
const REVISION_ENABLED_SLUGS = ['network-effects'];

export default function LearningModulePlayer() {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();
  const { lang } = useLang();
  const navigate = useNavigate();
  const t = (en: string, bg: string) => lang === 'bg' ? bg : en;

  const catalogModule = LEARNING_MODULES.find(m => m.slug === slug);
  const [mod, setMod] = useState<LearningModule | null>(null);
  const [moduleLoadState, setModuleLoadState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [moduleReloadKey, setModuleReloadKey] = useState(0);

  const [phase, setPhase] = useState<Phase>('theory');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [analyticalAnswer, setAnalyticalAnswer] = useState('');
  const [caseAnswers, setCaseAnswers] = useState<Record<string, string>>({});
  const [applicationAnswer, setApplicationAnswer] = useState('');
  const [saving, setSaving] = useState(false);
  const [existingResponse, setExistingResponse] = useState<any>(null);
  const [dbModuleId, setDbModuleId] = useState<string | null>(null);
  const [catalogState, setCatalogState] = useState<'loading' | 'ready' | 'unregistered'>('loading');
  const [scores, setScores] = useState({ concept: 0, analytical: 0, strategic: 0, application: 0 });

  // Auto-save state
  const [autoSaveStatus, setAutoSaveStatus] = useState<SaveStatus>('idle');
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const autoSaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [startupSynced, setStartupSynced] = useState(false);

  // Teacher feedback + revision loop (pilot modules only, no schema change)
  const [feedback, setFeedback] = useState<{ id: string; comment: string | null } | null>(null);
  const [feedbackError, setFeedbackError] = useState(false);
  const [isRevision, setIsRevision] = useState(false);
  const [resubmitted, setResubmitted] = useState(false);
  const [revising, setRevising] = useState(false);

  useEffect(() => {
    if (!user || !catalogModule) return;
    let cancelled = false;
    setMod(null);
    setModuleLoadState('loading');
    void fetchProtectedLearningModule(catalogModule.slug)
      .then((module) => {
        if (cancelled) return;
        setMod(module);
        setModuleLoadState('ready');
      })
      .catch(() => {
        if (!cancelled) setModuleLoadState('error');
      });
    return () => { cancelled = true; };
  }, [user?.id, catalogModule, moduleReloadKey]);

  // Look up the registered catalogue row. A learner session never
  // creates catalogue rows — if the slug is not registered we show an
  // honest unavailable state instead of writing to `learning_modules`.
  useEffect(() => {
    if (!mod) return;
    let cancelled = false;
    setCatalogState('loading');
    supabase.from('learning_modules').select('id').eq('slug', mod.slug).maybeSingle()
      .then(({ data }) => {
        if (cancelled) return;
        if (data) {
          setDbModuleId(data.id);
          setCatalogState('ready');
        } else {
          setDbModuleId(null);
          setCatalogState('unregistered');
        }
      });
    return () => { cancelled = true; };
  }, [mod]);

  // Load existing response
  useEffect(() => {
    if (!user || !dbModuleId) return;
    supabase.from('learning_module_responses').select('*')
      .eq('user_id', user.id).eq('module_id', dbModuleId).maybeSingle()
      .then(({ data }) => {
        if (data) {
          setExistingResponse(data);
          if (data.completed_at) {
            setQuizAnswers((data.quiz_answers as any) || {});
            setAnalyticalAnswer(data.analytical_answer || '');
            setApplicationAnswer(data.application_answer || '');
            setQuizSubmitted(true);
            setScores({
              concept: data.concept_score || 0,
              analytical: data.analytical_score || 0,
              strategic: data.strategic_score || 0,
              application: data.application_score || 0,
            });
            setPhase('results');
          }
        }
      });
  }, [user, dbModuleId]);

  // Auto-save answers with debounce
  const performAutoSave = useCallback(async () => {
    if (!user || !dbModuleId || existingResponse?.completed_at) return;
    setAutoSaveStatus('saving');
    try {
      const payload = {
        user_id: user.id,
        module_id: dbModuleId,
        quiz_answers: quizAnswers,
        analytical_answer: analyticalAnswer,
        application_answer: applicationAnswer,
        updated_at: new Date().toISOString(),
      };

      if (existingResponse) {
        // Never overwrite an already-graded quiz score during a draft/revision
        // auto-save — only the explicit submit path writes scores.
        await supabase
          .from('learning_module_responses')
          .update(payload as any)
          .eq('id', existingResponse.id)
          .eq('user_id', user.id);
      } else {
        const insertPayload = {
          ...payload,
          quiz_score: 0,
          quiz_max: mod?.quiz_questions.length || 0,
        };
        const { data } = await supabase.from('learning_module_responses').insert(insertPayload as any).select('id').single();
        if (data) setExistingResponse({ ...insertPayload, id: data.id });
      }

      setAutoSaveStatus('saved');
      setLastSavedAt(new Date());
    } catch {
      setAutoSaveStatus('error');
    }
  }, [user, dbModuleId, existingResponse, quizAnswers, analyticalAnswer, applicationAnswer, mod]);

  // Trigger auto-save on answer changes (debounced 2s)
  useEffect(() => {
    if (!user || !dbModuleId || existingResponse?.completed_at) return;
    if (analyticalAnswer.length === 0 && applicationAnswer.length === 0) return;

    if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    autoSaveTimer.current = setTimeout(() => {
      performAutoSave();
    }, 2000);

    return () => {
      if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    };
  }, [analyticalAnswer, applicationAnswer, performAutoSave]);

  // Fetch the student's own teacher feedback for this response. RLS keeps
  // this scoped to the learner; nothing is written here.
  const responseId: string | null = existingResponse?.id ?? null;
  const revisionEnabled = !!mod && REVISION_ENABLED_SLUGS.includes(mod.slug);

  useEffect(() => {
    if (!user || !responseId || !revisionEnabled) return;
    let cancelled = false;
    void (async () => {
      const filters = buildFeedbackQueryFilters(user.id, responseId);
      const { data, error } = await supabase
        .from('teacher_feedback')
        .select('id, comment')
        .eq('student_id', filters.student_id)
        .eq('target_type', filters.target_type)
        .eq('target_id', filters.target_id)
        .maybeSingle();
      if (cancelled) return;
      if (error) {
        setFeedbackError(true);
        setFeedback(null);
        return;
      }
      setFeedbackError(false);
      setFeedback(data ? { id: data.id, comment: data.comment ?? null } : null);
    })();
    return () => { cancelled = true; };
  }, [user, responseId, revisionEnabled]);

  // Reopen the SAME response row for revision. No insert, no new row.
  const handleStartRevision = async () => {
    if (!existingResponse?.id || !user?.id) return;
    setRevising(true);
    const rowFilters = buildRevisionRowFilters(existingResponse.id, user.id);
    const { error } = await supabase
      .from('learning_module_responses')
      .update(buildRevisionReopenPayload() as any)
      .eq('id', rowFilters.id)
      .eq('user_id', rowFilters.user_id);
    setRevising(false);
    if (error) {
      toast.error(t('Could not reopen your response.', 'Отговорът ти не можа да се отвори отново.'));
      return;
    }
    setExistingResponse({ ...existingResponse, completed_at: null });
    setIsRevision(true);
    setResubmitted(false);
    setPhase('analytical');
    toast.success(t('Your response is open again.', 'Отговорът ти е отворен отново.'));
  };

  if (!catalogModule) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="flex items-center justify-center py-20 text-muted-foreground">{t('Not here. Maybe it moved.', 'Няма го тук. Явно се е преместил.')}</div>
      </div>
    );
  }

  if (moduleLoadState === 'loading') {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="flex items-center justify-center gap-2 py-20 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> {t('Loading lesson…', 'Зареждане на урока…')}
        </div>
      </div>
    );
  }

  if (moduleLoadState === 'error') {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="mx-auto max-w-xl px-4 py-16">
          <Card className="p-6 space-y-3 text-center">
            <p role="alert" className="text-sm text-destructive">
              {t('The lesson could not be loaded. Please try again.', 'Урокът не можа да се зареди. Опитай отново.')}
            </p>
            <Button
              variant="outline"
              className="min-h-[44px]"
              onClick={() => setModuleReloadKey((key) => key + 1)}
            >
              {t('Retry', 'Опитай отново')}
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  if (!mod) {
    return null;
  }

  if (catalogState === 'unregistered') {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="mx-auto max-w-xl px-4 py-16">
          <Card className="p-6 space-y-3 text-center">
            <h1 className="text-lg font-semibold">
              {t('This module is not available yet', 'Този модул още не е наличен')}
            </h1>
            <p className="text-sm text-muted-foreground">
              {t(
                'The content exists, but the module has not been registered by a teacher or admin yet, so your progress could not be saved. Please try again later.',
                'Съдържанието съществува, но модулът още не е регистриран от учител или админ, затова напредъкът ти не може да се запази. Опитай пак по-късно.',
              )}
            </p>
          <Button variant="outline" onClick={() => navigate('/learn')} className="min-h-[44px]">
              <ArrowLeft className="h-4 w-4 mr-1" /> {t('Back to modules', 'Обратно към модулите')}
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const quizScore = mod.quiz_questions.reduce((acc, q) => {
    const selected = quizAnswers[q.id];
    const correct = q.options.find(o => o.correct)?.id;
    return acc + (selected === correct ? 1 : 0);
  }, 0);

  const quizMax = mod.quiz_questions.length;

  const handleQuizSubmit = () => {
    if (Object.keys(quizAnswers).length < quizMax) {
      toast.error(t('Answer everything first.', 'Първо отговори на всичко.'));
      return;
    }
    setQuizSubmitted(true);
  };

  const calculateScores = () => {
    const conceptPct = Math.round((quizScore / Math.max(quizMax, 1)) * 100);
    const analyticalPct = analyticalAnswer.trim().length >= 50 ? Math.min(100, Math.round((analyticalAnswer.trim().length / 200) * 100)) : analyticalAnswer.trim().length > 0 ? 30 : 0;
    const strategicPct = Math.round((conceptPct + analyticalPct) / 2);
    const applicationPct = applicationAnswer.trim().length >= 50 ? Math.min(100, Math.round((applicationAnswer.trim().length / 200) * 100)) : applicationAnswer.trim().length > 0 ? 30 : 0;
    return { concept: conceptPct, analytical: analyticalPct, strategic: strategicPct, application: applicationPct };
  };

  const handleSubmitAll = async () => {
    if (!user || !dbModuleId) return;
    if (analyticalAnswer.trim().length < 20) {
      toast.error(t('Develop your argument a bit further. Minimum 20 characters.', 'Развий аргумента си с още малко контекст. Минимум 20 знака.'));
      return;
    }
    // Application answer is optional — no minimum enforced

    setSaving(true);
    const finalScores = calculateScores();
    setScores(finalScores);

    const payload = {
      user_id: user.id,
      module_id: dbModuleId,
      quiz_answers: quizAnswers,
      quiz_score: quizScore,
      quiz_max: quizMax,
      analytical_answer: analyticalAnswer,
      application_answer: applicationAnswer,
      concept_score: finalScores.concept,
      analytical_score: finalScores.analytical,
      strategic_score: finalScores.strategic,
      application_score: finalScores.application,
      completed_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    if (existingResponse) {
      await supabase.from('learning_module_responses').update(payload as any).eq('id', existingResponse.id);
    } else {
      await supabase.from('learning_module_responses').insert(payload as any);
    }

    // NOTE: No auto-sync to startup — user chooses explicitly via "Use in My Startup" button

    // Completion XP is awarded once, on first completion only. A revision
    // after teacher feedback improves the work — it does not pay out again.
    let totalXp = 0;
    if (shouldAwardCompletionXp(isRevision)) {
      const xpResult = await awardXp('theory_complete', mod.slug);
      totalXp = xpResult.xp_awarded;

      const quizPct = (quizScore / Math.max(quizMax, 1)) * 100;
      if (quizPct >= 60) {
        const quizXpResult = await awardXp('theory_quiz_pass', mod.slug);
        totalXp += quizXpResult.xp_awarded;
      }
    }

    setExistingResponse((prev: any) =>
      prev ? { ...prev, completed_at: payload.completed_at } : prev,
    );
    setSaving(false);
    setPhase('results');
    setLastSavedAt(new Date());
    if (isRevision) {
      setResubmitted(true);
      toast.success(t('Revision submitted.', 'Подобреният отговор е изпратен.'));
      return;
    }
    const { fireCelebration } = await import('@/components/ui/celebration-overlay');
    fireCelebration({
      xp: totalXp,
      title: t('Done. Nice one.', 'Готово. Браво на теб.'),
      subtitle: totalXp > 0 ? `+${totalXp} XP ${t('in the bank', 'в банката')}` : t('Solid work.', 'Свърши го както трябва.'),
    });
  };

  // Transfer application answer to My Startup
  const handleUseInStartup = async () => {
    if (!user || !mod.startup_field || applicationAnswer.trim().length < 10) return;
    try {
      const { data: project } = await supabase.from('startup_projects')
        .select('id')
        .eq('user_id', user.id)
        .maybeSingle();
      
      if (project) {
        await supabase.from('startup_projects')
          .update({ [mod.startup_field]: applicationAnswer.trim() } as any)
          .eq('id', project.id);
      } else {
        await supabase.from('startup_projects')
          .insert({ user_id: user.id, [mod.startup_field]: applicationAnswer.trim() } as any);
      }
      setStartupSynced(true);
      toast.success(t('Saved into your startup ✅', 'Записах го в стартъпа ти ✅'));
    } catch {
      toast.error(t("Didn't save. Try again.", 'Не се записа. Пробвай пак.'));
    }
  };

  // Save status indicator component
  const SaveStatusIndicator = () => {
    if (existingResponse?.completed_at) return null;
    return (
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        {autoSaveStatus === 'saving' && (
          <><Loader2 className="h-3 w-3 animate-spin" /> {t('Saving…', 'Записвам…')}</>
        )}
        {autoSaveStatus === 'saved' && lastSavedAt && (
          <><Save className="h-3 w-3 text-progress" /> {t('Saved', 'Записано')} · {lastSavedAt.toLocaleTimeString()}</>
        )}
        {autoSaveStatus === 'error' && (
          <><XCircle className="h-3 w-3 text-destructive" /> {t("Didn't save", 'Не се записа')}</>
        )}
      </div>
    );
  };

  const hasCase = !!mod.embedded_case;
  const phases: { key: Phase; label: string }[] = [
    { key: 'theory', label: t('Read', 'Прочети') },
    { key: 'quiz', label: t('Check', 'Провери') },
    ...(hasCase ? [{ key: 'case_study' as Phase, label: t('Case', 'Казус') }] : []),
    { key: 'analytical', label: t('Think', 'Помисли') },
    { key: 'application', label: t('Apply', 'Приложи') },
    { key: 'results', label: t('Recap', 'Обобщи') },
  ];
  const phaseIdx = phases.findIndex(p => p.key === phase);
  const nextAfterQuiz: Phase = hasCase ? 'case_study' : 'analytical';

  const canNavigateTo = (key: Phase): boolean => {
    if (phase === 'results') return true;
    if (key === 'theory') return true;
    if (key === 'quiz' && phaseIdx >= 1) return true;
    if (key === 'case_study' && quizSubmitted) return true;
    if (key === 'analytical' && quizSubmitted) return true;
    if (key === 'application' && quizSubmitted) return true;
    if (key === 'results' && existingResponse?.completed_at) return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="container mx-auto max-w-3xl px-4 py-8 space-y-6">
        {/* Navigation */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => navigate('/learn')}>
            <ArrowLeft className="h-4 w-4 mr-1" /> {t('Back', 'Назад')}
          </Button>
        </div>

        {/* Title */}
        <div>
          <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            {lang === 'bg' ? mod.title_bg : mod.title_en}
          </h1>
          {mod.quality_status && (
            <div className="mt-2">
              <QualityStatusBadge status={mod.quality_status} lang={lang as 'en' | 'bg'} />
            </div>
          )}
        </div>

        {/* Learning Structure Bar */}
        <LearningPhaseBar
          currentPhase={phase === 'theory' ? 'learn' : phase === 'quiz' ? 'practice' : phase === 'case_study' ? 'practice' : phase === 'analytical' ? 'feedback' : phase === 'application' ? 'reflect' : 'next'}
          lang={lang as 'en' | 'bg'}
          completedPhases={phase === 'results' ? ['learn', 'practice', 'feedback', 'reflect', 'next'] : []}
        />
        <WhatYouWillLearn outcomes={THEORY_MODULE_OUTCOMES} lang={lang as 'en' | 'bg'} activityType={{ en: 'Theory Module', bg: 'Теоретичен модул' }} />

        {/* Phase Progress */}
        <div className="flex items-center gap-1 flex-wrap">
          {phases.map((p, i) => (
            <div key={p.key} className="flex items-center gap-1">
              <button
                onClick={() => { if (canNavigateTo(p.key)) setPhase(p.key); }}
                className={`text-xs px-3 py-1.5 rounded-full transition-colors ${i === phaseIdx ? 'bg-primary text-primary-foreground font-semibold' : i < phaseIdx ? 'bg-primary/20 text-primary' : 'bg-accent text-muted-foreground'}`}
              >
                {p.label}
              </button>
              {i < phases.length - 1 && <ChevronRight className="h-3 w-3 text-muted-foreground" />}
            </div>
          ))}
        </div>

        {/* THEORY PHASE — 4-block structure */}
        {phase === 'theory' && (
          <div className="space-y-4">
            {/* Optional pilot blocks — student-safe only */}
            <LearningOutcomesBlock outcomes={mod.learning_outcomes} lang={lang as 'en' | 'bg'} />
            <EntryTaskBlock task={mod.entry_task} lang={lang as 'en' | 'bg'} />

            {/* Block 1: Hook */}
            {mod.hook && (
              <div className="rounded-xl border-2 border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 p-5">
                <p className="text-sm font-bold text-foreground mb-1">{t('Why this matters', 'Защо това е важно')}</p>
                <p className="text-sm text-foreground/90 leading-relaxed">{lang === 'bg' ? mod.hook.bg : mod.hook.en}</p>
              </div>
            )}

            {/* Block 2: Concept (trimmed theory + metaphor) */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-4">
              <Badge variant="outline" className="mb-2">📐 {t('The idea', 'Идеята')}</Badge>
              <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                <ReactMarkdown>{lang === 'bg' ? mod.theory_bg : mod.theory_en}</ReactMarkdown>
              </div>
              {mod.metaphor && (
                <div className="rounded-lg bg-accent/60 p-4 text-sm text-foreground/80 italic">
                  {lang === 'bg' ? mod.metaphor.bg : mod.metaphor.en}
                </div>
              )}
            </div>

            {/* Block 3: Framework */}
            {mod.framework && (
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 space-y-3">
                <p className="text-sm font-bold text-foreground">🗺️ {t('Framework', 'Рамка')}: <span className="text-primary">{mod.framework.name}</span></p>
                <ul className="space-y-1.5">
                  {(lang === 'bg' ? mod.framework.bullets_bg : mod.framework.bullets_en).map((b, i) => (
                    <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>{b}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-primary font-medium pt-1">
                  🚀 {lang === 'bg' ? mod.framework.apply_bg : mod.framework.apply_en}
                </p>
              </div>
            )}

            {/* Block 4: Provocations */}
            {mod.provocations && mod.provocations.length > 0 && (
              <div className="rounded-xl bg-accent/40 p-5 space-y-2">
                <p className="text-sm font-bold text-foreground flex items-center gap-1.5">💭 {t('Pause. Think.', 'Спри. Помисли.')}</p>
                {mod.provocations.map((p, i) => (
                  <p key={i} className="text-sm text-foreground/80 italic">"{lang === 'bg' ? p.bg : p.en}"</p>
                ))}
                <p className="text-xs text-muted-foreground pt-1">{t('No right answer here. Think like a founder.', 'Няма верен отговор. Мисли като основател.')}</p>
              </div>
            )}

            {/* Boundaries, misconceptions and sources — student-safe */}
            <ModelBoundariesBlock boundaries={mod.model_boundaries} lang={lang as 'en' | 'bg'} />
            <MisconceptionsBlock misconceptions={mod.misconceptions} lang={lang as 'en' | 'bg'} />
            <SourcePackBlock sources={mod.source_pack} lang={lang as 'en' | 'bg'} />

            <div className="flex justify-end pt-2">
              <Button onClick={() => setPhase('quiz')}>
                {t('Check your understanding', 'Провери разбирането си')} <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* QUIZ PHASE */}
        {phase === 'quiz' && (
          <div className="space-y-4">
            <Badge variant="outline">{t('🧠 Quick check', '🧠 Бърза проверка')}</Badge>
            {mod.quiz_questions.map((q, qi) => {
              const correctId = q.options.find(o => o.correct)?.id;
              return (
                <div key={q.id} className="rounded-xl border border-border bg-card p-5 space-y-3">
                  <p className="text-sm font-semibold text-foreground">
                    {qi + 1}. {lang === 'bg' ? q.question_bg : q.question_en}
                  </p>
                  <div className="space-y-2">
                    {q.options.map(opt => {
                      const selected = quizAnswers[q.id] === opt.id;
                      const isCorrect = opt.correct;
                      let cls = 'border-border hover:border-primary/40 hover:bg-accent/40';
                      if (quizSubmitted) {
                        if (isCorrect) cls = 'border-primary bg-primary/10 ring-2 ring-primary/30';
                        else if (selected && !isCorrect) cls = 'border-destructive bg-destructive/10 ring-2 ring-destructive/30';
                      } else if (selected) {
                        cls = 'border-primary bg-primary/10 ring-2 ring-primary/30 shadow-sm';
                      }
                      return (
                        <button
                          key={opt.id}
                          disabled={quizSubmitted}
                          onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: opt.id }))}
                          className={`w-full text-left rounded-lg border-2 p-3 text-sm transition-all duration-150 ${cls}`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                              selected && !quizSubmitted ? 'border-primary bg-primary' :
                              quizSubmitted && isCorrect ? 'border-primary bg-primary' :
                              quizSubmitted && selected && !isCorrect ? 'border-destructive bg-destructive' :
                              'border-muted-foreground/40'
                            }`}>
                              {(selected || (quizSubmitted && isCorrect)) && (
                                <CheckCircle2 className="h-3.5 w-3.5 text-primary-foreground" />
                              )}
                            </div>
                            <span className={`flex-1 ${selected && !quizSubmitted ? 'text-primary font-medium' : 'text-foreground'}`}>
                              {lang === 'bg' ? opt.bg : opt.en}
                            </span>
                            {quizSubmitted && isCorrect && <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />}
                            {quizSubmitted && selected && !isCorrect && <XCircle className="h-4 w-4 text-destructive shrink-0" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {!quizSubmitted ? (
              <div className="flex justify-end">
                <Button
                  onClick={handleQuizSubmit}
                  disabled={Object.keys(quizAnswers).length < quizMax}
                  className={Object.keys(quizAnswers).length < quizMax ? 'opacity-50' : ''}
                >
                  {t('Check', 'Провери')}
                  {Object.keys(quizAnswers).length < quizMax && (
                    <span className="ml-2 text-xs opacity-70">({Object.keys(quizAnswers).length}/{quizMax})</span>
                  )}
                </Button>
              </div>
            ) : (
              <div className="rounded-xl border border-border bg-card p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">{t('Score', 'Резултат')}: {quizScore}/{quizMax}</p>
                  <p className="text-xs text-muted-foreground">{Math.round((quizScore / quizMax) * 100)}%</p>
                </div>
                <Button onClick={() => setPhase(nextAfterQuiz)}>
                  {hasCase
                    ? t('Into the case', 'Към казуса')
                    : t('To the analysis', 'Към анализа')
                  } <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            )}
          </div>
        )}

        {/* CASE STUDY PHASE */}
        {phase === 'case_study' && mod.embedded_case && (
          <div className="space-y-4">
            {/* Case header */}
            <div className="rounded-xl border-2 border-primary/30 bg-card p-6 space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <Badge className={`text-xs border-0 ${mod.embedded_case.outcome_type === 'success' ? 'bg-primary/15 text-primary' : mod.embedded_case.outcome_type === 'failure' ? 'bg-destructive/15 text-destructive' : 'bg-warning/15 text-warning'}`}>
                  {mod.embedded_case.outcome_type === 'success' ? '✅ ' : mod.embedded_case.outcome_type === 'failure' ? '❌ ' : '⚠️ '}
                  {t('Real case', 'Реален казус')}
                </Badge>
              </div>
              <h2 className="text-lg font-bold text-foreground">
                {lang === 'bg' ? mod.embedded_case.title_bg : mod.embedded_case.title_en}
              </h2>
              <div className="rounded-lg bg-accent/50 p-3">
                <p className="text-xs font-semibold text-primary mb-1">🎯 {t('What you learn here', 'Какво учиш тук')}</p>
                <p className="text-sm text-foreground">{lang === 'bg' ? mod.embedded_case.learning_goal_bg : mod.embedded_case.learning_goal_en}</p>
              </div>
            </div>

            {/* Context */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                {t('Context', 'Контекст')}
              </h3>
              <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                <ReactMarkdown>{lang === 'bg' ? mod.embedded_case.context_bg : mod.embedded_case.context_en}</ReactMarkdown>
              </div>
            </div>

            {/* Problem */}
            <div className="rounded-xl border border-warning/30 bg-warning/5 p-5 space-y-2">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Target className="h-4 w-4 text-warning" />
                {t('The problem', 'Проблемът')}
              </h3>
              <p className="text-sm text-foreground italic">{lang === 'bg' ? mod.embedded_case.problem_bg : mod.embedded_case.problem_en}</p>
            </div>

            {/* Key Decision */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-2">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-primary" />
                {t('The call', 'Решението')}
              </h3>
              <p className="text-sm text-foreground">{lang === 'bg' ? mod.embedded_case.key_decision_bg : mod.embedded_case.key_decision_en}</p>
            </div>

            {/* Outcome */}
            <div className={`rounded-xl border p-5 space-y-2 ${mod.embedded_case.outcome_type === 'success' ? 'border-primary/30 bg-primary/5' : 'border-destructive/30 bg-destructive/5'}`}>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                {mod.embedded_case.outcome_type === 'success'
                  ? <CheckCircle2 className="h-4 w-4 text-primary" />
                  : <XCircle className="h-4 w-4 text-destructive" />
                }
                {t('What happened', 'Какво стана')}
              </h3>
              <p className="text-sm text-foreground">{lang === 'bg' ? mod.embedded_case.outcome_bg : mod.embedded_case.outcome_en}</p>
            </div>

            {/* Pilot case pack — facts, interpretations, assumptions, exhibits */}
            <CasePackBlock pack={mod.embedded_case.case_pack} lang={lang as 'en' | 'bg'} />

            {/* Analytical Questions */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Brain className="h-4 w-4 text-primary" />
                {t('Your take', 'Твоят анализ')}
              </h3>
              <p className="text-xs text-muted-foreground">
                {t('Answer at least one question in depth. Your analysis will receive AI feedback after submission.',
                   'Отговори на поне един въпрос в дълбочина. Анализът ти ще получи AI обратна връзка след изпращане.')}
              </p>
              {mod.embedded_case.analytical_questions.map((q, qi) => (
                <div key={q.id} className="space-y-2">
                  <p className="text-sm font-semibold text-foreground">
                    {qi + 1}. {lang === 'bg' ? q.question_bg : q.question_en}
                  </p>
                  <Textarea
                    value={caseAnswers[q.id] || ''}
                    onChange={e => setCaseAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder={t('Write here…', 'Пиши тук…')}
                    className="min-h-[100px]"
                    disabled={!!existingResponse?.completed_at}
                  />
                  <p className={`text-xs ${(caseAnswers[q.id] || '').length >= 50 ? 'text-primary' : (caseAnswers[q.id] || '').length >= 20 ? 'text-yellow-500' : 'text-muted-foreground'}`}>
                    {(caseAnswers[q.id] || '').length} {t('chars', 'знака')}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <Button onClick={() => setPhase('analytical')}>
                {t('Next: think it through', 'Напред: помисли')} <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* ANALYTICAL PHASE */}
        {phase === 'analytical' && (
          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="outline">{t('🔍 Think it through', '🔍 Помисли')}</Badge>
              <SaveStatusIndicator />
            </div>
            <p className="text-sm font-semibold text-foreground">
              {lang === 'bg' ? mod.analytical_question_bg : mod.analytical_question_en}
            </p>
            <Textarea
              value={analyticalAnswer}
              onChange={e => setAnalyticalAnswer(e.target.value)}
              placeholder={t('Write here…', 'Пиши тук…')}
              className="min-h-[120px]"
              disabled={!!existingResponse?.completed_at}
            />
            <p className="text-xs text-muted-foreground">{analyticalAnswer.length} {t('chars', 'знака')} ({t('min 20', 'мин. 20')})</p>
            <div className="flex justify-end">
              <Button onClick={() => setPhase('application')}>
                {t('Now use it', 'Сега го приложи')} <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* APPLICATION PHASE — Optional */}
        {phase === 'application' && (
          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="outline">{t('🚀 Use it in your startup', '🚀 Приложи го в стартъпа си')}</Badge>
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                  {t('Optional', 'По избор')}
                </Badge>
              </div>
              <SaveStatusIndicator />
            </div>
            {mod.startup_field && (
              <div className="rounded-lg bg-primary/5 border border-primary/20 p-3 flex items-start gap-2">
                <Rocket className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground">
                  {t(
                    'This step is optional. If you write an answer, you can transfer it to My Startup later.',
                    'Тази стъпка е по избор. Ако напишеш отговор, можеш да го прехвърлиш в Моят стартъп по-късно.'
                  )}
                </p>
              </div>
            )}
            <p className="text-sm font-semibold text-foreground">
              {lang === 'bg' ? mod.application_question_bg : mod.application_question_en}
            </p>
            <Textarea
              value={applicationAnswer}
              onChange={e => setApplicationAnswer(e.target.value)}
              placeholder={t('How does this fit your idea?', 'Как ти пасва това на идеята ти?')}
              className="min-h-[120px]"
              disabled={!!existingResponse?.completed_at}
            />
            <p className="text-xs text-muted-foreground">{applicationAnswer.length} {t('chars', 'знака')}</p>
            {!existingResponse?.completed_at && (
              <div className="flex items-center justify-between gap-3">
                <Button variant="ghost" size="sm" onClick={handleSubmitAll} disabled={saving} className="text-muted-foreground">
                  {t('Skip, send it', 'Пропусни, изпрати')}
                </Button>
                <Button onClick={handleSubmitAll} disabled={saving}>
                  <Send className="h-4 w-4 mr-1" />
                  {saving ? t('Saving…', 'Записвам…') : t('Send it', 'Изпрати')}
                </Button>
              </div>
            )}
            {existingResponse?.completed_at && (
              <div className="flex justify-end">
                <Button onClick={() => setPhase('results')}>
                  {t('See how you did', 'Виж как мина')} <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            )}
          </div>
        )}

        {/* RESULTS PHASE */}
        {phase === 'results' && (
          <div className="space-y-4">
            <Badge variant="outline">{t('Result & feedback', 'Резултат и обратна връзка')}</Badge>

            {/* Quiz result */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">{t('Score', 'Резултат')}</h3>
              <div className="flex items-center gap-3">
                <Progress value={(quizScore / Math.max(quizMax, 1)) * 100} className="h-2 flex-1" />
                <span className="text-sm font-bold text-foreground">{quizScore}/{quizMax}</span>
              </div>
            </div>

            {/* Outcome Scores */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">{t('Skill scores', 'Точки по умения')}</h3>
              <div className="space-y-3">
                {[
                  { key: 'concept', icon: Brain, en: 'Concept Understanding', bg: 'Разбиране на концепции', score: scores.concept },
                  { key: 'analytical', icon: Target, en: 'Analytical Thinking', bg: 'Аналитично мислене', score: scores.analytical },
                  { key: 'strategic', icon: Lightbulb, en: 'Strategic Reasoning', bg: 'Стратегическо мислене', score: scores.strategic },
                  { key: 'application', icon: Rocket, en: 'Startup Application', bg: 'Приложение в стартъп', score: scores.application },
                ].map(cat => (
                  <div key={cat.key}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <cat.icon className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-xs font-medium text-foreground">{t(cat.en, cat.bg)}</span>
                      </div>
                      <span className={`text-xs font-bold ${cat.score >= 70 ? 'text-primary' : cat.score >= 40 ? 'text-warning' : 'text-muted-foreground'}`}>
                        {cat.score}%
                      </span>
                    </div>
                    <Progress value={cat.score} className="h-1.5" />
                  </div>
                ))}
              </div>
            </div>

            {/* Written Answers Summary */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <h3 className="text-sm font-semibold text-foreground">{t('Your answers', 'Твоите отговори')}</h3>
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">{t('Your analysis', 'Твоят анализ')}</p>
                <p className="text-xs text-foreground bg-accent/50 rounded-lg p-3">{analyticalAnswer || '—'}</p>
              </div>
              {applicationAnswer && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">{t('Your application', 'Как го приложи')}</p>
                  <p className="text-xs text-foreground bg-accent/50 rounded-lg p-3">{applicationAnswer}</p>
                </div>
              )}
            </div>

            {/* "Use in My Startup" button — explicit action */}
            {revisionEnabled && (
              <div className="rounded-xl border border-border bg-card p-5 space-y-3" data-testid="teacher-feedback-panel">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-primary" />
                  {t('Teacher feedback', 'Обратна връзка от учителя')}
                </h3>
                <Badge variant="outline" className="text-[11px]" data-testid="revision-state">
                  {revisionStateLabel(
                    deriveRevisionState({
                      resubmitted,
                      isRevision,
                      isCompleted: !!existingResponse?.completed_at,
                      hasFeedback: !!feedback,
                    }),
                    lang === 'bg' ? 'bg' : 'en',
                  )}
                </Badge>
                {feedbackError ? (
                  <p role="alert" className="text-xs text-destructive">
                    {t(
                      'Feedback could not be loaded right now. This does not affect your submitted work — try again later.',
                      'Обратната връзка не можа да се зареди в момента. Това не влияе на изпратената ти работа — опитай пак по-късно.',
                    )}
                  </p>
                ) : feedback ? (
                  <>
                    <p className="text-sm text-foreground whitespace-pre-line bg-accent/50 rounded-lg p-3">
                      {feedback.comment?.trim() || t('No comment left.', 'Няма оставен коментар.')}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t(
                        'This is your teacher’s comment on the work you submitted. It is not a level or a mastery score.',
                        'Това е коментарът на учителя ти по изпратената работа. Не е ниво и не е оценка за майсторство.',
                      )}
                    </p>
                    {!!existingResponse?.completed_at && (
                      <Button
                        variant="outline"
                        className="min-h-[44px]"
                        disabled={revising}
                        onClick={handleStartRevision}
                      >
                        {revising ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : <RotateCcw className="h-4 w-4 mr-1" />}
                        {t('Revise response', 'Подобри отговора')}
                      </Button>
                    )}
                  </>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    {t(
                      'Your teacher has not left feedback yet. When they do, you will be able to revise this response.',
                      'Учителят ти още не е оставил обратна връзка. Когато го направи, ще можеш да подобриш този отговор.',
                    )}
                  </p>
                )}
              </div>
            )}

            {/* "Use in My Startup" button — explicit action */}
            {mod.startup_field && applicationAnswer.trim().length >= 10 && (
              <div className="rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Rocket className="h-5 w-5 text-primary" />
                  <span className="text-sm font-semibold text-foreground">
                    {t('Save to your startup', 'Запази в стартъпа')}
                  </span>
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0 ml-auto">
                    {t('Recommended', 'Препоръчвам')}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {t(
                    'Transfer your application answer directly into your startup project.',
                    'Прехвърли отговора за приложение директно в стартъп проекта си.'
                  )}
                </p>
                {startupSynced ? (
                  <div className="flex items-center gap-2 text-progress text-sm font-medium">
                    <CheckCircle2 className="h-4 w-4" />
                    {t('Saved ✅', 'Записано ✅')}
                  </div>
                ) : (
                  <Button variant="outline" onClick={handleUseInStartup} className="w-full">
                    <Rocket className="h-4 w-4 mr-1" />
                    {t('Save to startup', 'Запази в стартъпа')}
                  </Button>
                )}
              </div>
            )}

            {/* Skills improved */}
            <SkillsImproved
              activityType="theory_module"
              scorePercent={Math.round((quizScore / Math.max(quizMax, 1)) * 100)}
              lang={lang as 'en' | 'bg'}
            />

            {/* AI Structured Feedback */}
            {mod && (
              <StructuredFeedback
                context={{
                  type: 'quiz_result',
                  moduleTitle: lang === 'bg' ? mod.title_bg : mod.title_en,
                  quizScore,
                  quizMax,
                  analyticalAnswer,
                  applicationAnswer,
                }}
                lang={lang as 'en' | 'bg'}
              />
            )}

            {mod.case_transition_en && (
              <TheoryToCaseCTA mod={mod} lang={lang} t={t} navigate={navigate} />
            )}

            {/* Optional Actions Section */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                {t('Next move?', 'Следващ ход?')}
              </h3>

              {/* Primary: Continue */}
              <div className="space-y-2">
                {LEARNING_MODULES.findIndex(m => m.slug === slug) < LEARNING_MODULES.length - 1 ? (
                  <Button
                    className="w-full"
                    onClick={() => {
                      const nextIdx = LEARNING_MODULES.findIndex(m => m.slug === slug) + 1;
                      navigate(`/learn/${LEARNING_MODULES[nextIdx].slug}`);
                    }}
                  >
                    {t('Next module', 'Следващ модул')} <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                ) : (
                  <Button className="w-full" onClick={() => navigate('/learn')}>
                    {t('Back to all', 'Обратно към всички')} <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                )}
              </div>

              {/* Secondary: Optional paths */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-border">
                <button
                  onClick={() => navigate('/simulator')}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/30 hover:bg-accent/50 transition-colors text-left"
                >
                  <BarChart3 className="h-5 w-5 text-muted-foreground shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground">{t('Open Simulator', 'Отвори симулатора')}</p>
                    <p className="text-[10px] text-muted-foreground">{t('Optional · Test the strategy', 'По избор · Тествай стратегията')}</p>
                  </div>
                </button>
                <button
                  onClick={() => navigate('/my-startup')}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/30 hover:bg-accent/50 transition-colors text-left"
                >
                  <Rocket className="h-5 w-5 text-muted-foreground shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground">{t('My Startup', 'Моят стартъп')}</p>
                    <p className="text-[10px] text-muted-foreground">{t('Optional · Work on the idea', 'По избор · Работи по идеята')}</p>
                  </div>
                </button>
              </div>
            </div>

            <div className="flex justify-start">
              <Button variant="outline" onClick={() => navigate('/learn')}>
                <ArrowLeft className="h-4 w-4 mr-1" /> {t('Back', 'Назад')}
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// Sub-component: Theory → Case CTA (fetches matching case from DB)
function TheoryToCaseCTA({ mod, lang, t, navigate }: { mod: LearningModule; lang: string; t: (en: string, bg: string) => string; navigate: (path: string) => void }) {
  const [caseId, setCaseId] = useState<string | null>(null);
  const [caseTitle, setCaseTitle] = useState('');

  useEffect(() => {
    if (!mod.related_case_topic) return;
    supabase.from('case_studies')
      .select('id, title, title_bg')
      .eq('published', true)
      .ilike('topic', `%${mod.related_case_topic}%`)
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setCaseId(data.id);
          setCaseTitle(lang === 'bg' ? (data.title_bg || data.title) : data.title);
        }
      });
  }, [mod.related_case_topic, lang]);

  if (!caseId) return null;

  return (
    <Card className="p-5 border-primary/20 bg-accent">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 shrink-0">
          <FileText className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-foreground mb-1">
            {t('Try it in a case', 'Пробвай в казус')}
          </h3>
          <p className="text-xs text-muted-foreground mb-3">
            {lang === 'bg' ? mod.case_transition_bg : mod.case_transition_en}
          </p>
          <Button size="sm" onClick={() => navigate(`/case/${caseId}/preview`)}>
            <FileText className="h-3.5 w-3.5 mr-1" />
            {t('Start the case', 'Започни казуса')}
          </Button>
        </div>
      </div>
    </Card>
  );
}
