import type {
  Bilingual,
  CasePack,
  ContentQualityStatus,
  EntryTask,
  LearningOutcome,
  Misconception,
  SourceRef,
  TeacherPack,
} from './module-pilot-types';

export interface QuizOption {
  id: string;
  en: string;
  bg: string;
  correct: boolean;
}

export interface QuizQuestion {
  id: string;
  question_en: string;
  question_bg: string;
  options: QuizOption[];
}

export interface CaseAnalyticalQuestion {
  id: string;
  question_en: string;
  question_bg: string;
}

export interface EmbeddedCaseStudy {
  title_en: string;
  title_bg: string;
  learning_goal_en: string;
  learning_goal_bg: string;
  context_en: string;
  context_bg: string;
  problem_en: string;
  problem_bg: string;
  key_decision_en: string;
  key_decision_bg: string;
  outcome_en: string;
  outcome_bg: string;
  outcome_type: 'success' | 'failure' | 'mixed';
  analytical_questions: CaseAnalyticalQuestion[];
  case_pack?: CasePack;
}

export interface ConceptCard {
  id: string;
  name_en: string;
  name_bg: string;
  explanation_en: string;
  explanation_bg: string;
  example_en: string;
  example_bg: string;
  takeaway_en: string;
  takeaway_bg: string;
}

export interface SimDecisionOption {
  id: string;
  label_en: string;
  label_bg: string;
  description_en: string;
  description_bg: string;
}

export interface SimulatorDecision {
  scenario_en: string;
  scenario_bg: string;
  question_en: string;
  question_bg: string;
  options: SimDecisionOption[];
}

export interface TheoryHook {
  en: string;
  bg: string;
}

export interface TheoryFramework {
  name: string;
  bullets_en: string[];
  bullets_bg: string[];
  apply_en: string;
  apply_bg: string;
}

export interface TheoryMetaphor {
  en: string;
  bg: string;
}

export interface TheoryProvocation {
  en: string;
  bg: string;
}

/** Full lesson content is returned only by the authenticated learning-module function. */
export interface LearningModule {
  slug: string;
  title_en: string;
  title_bg: string;
  theory_en: string;
  theory_bg: string;
  quiz_questions: QuizQuestion[];
  analytical_question_en: string;
  analytical_question_bg: string;
  application_question_en: string;
  application_question_bg: string;
  display_order: number;
  level?: number;
  subject_key?: string;
  startup_field?: string;
  embedded_case?: EmbeddedCaseStudy;
  concepts?: ConceptCard[];
  simulator_decision?: SimulatorDecision;
  related_case_topic?: string;
  case_transition_en?: string;
  case_transition_bg?: string;
  related_sim_concepts_en?: string[];
  related_sim_concepts_bg?: string[];
  sim_transition_en?: string;
  sim_transition_bg?: string;
  hook?: TheoryHook;
  framework?: TheoryFramework;
  metaphor?: TheoryMetaphor;
  provocations?: TheoryProvocation[];
  quality_status?: ContentQualityStatus;
  learning_outcomes?: LearningOutcome[];
  source_pack?: SourceRef[];
  model_boundaries?: Bilingual[];
  misconceptions?: Misconception[];
  entry_task?: EntryTask;
  /** Present only in responses released to verified teachers and admins. */
  teacher_pack?: TeacherPack;
}

/** Public navigation metadata only — never lesson, quiz, case or teacher content. */
export type ModuleCatalogEntry = Pick<
  LearningModule,
  'slug' | 'title_en' | 'title_bg' | 'display_order' | 'level' | 'subject_key'
>;

export const LEARNING_MODULES: ModuleCatalogEntry[] = [
  { slug: 'network-effects', title_en: 'Network Effects', title_bg: 'Мрежови ефекти', display_order: 1 },
  { slug: 'platform-business-models', title_en: 'Platform Business Models', title_bg: 'Платформени бизнес модели', display_order: 2 },
  { slug: 'customer-acquisition-cost', title_en: 'Customer Acquisition Cost', title_bg: 'Цена за привличане на клиент (CAC)', display_order: 3 },
  { slug: 'product-market-fit', title_en: 'Product-Market Fit', title_bg: 'Продуктово-пазарно съответствие', display_order: 4 },
  { slug: 'digital-ecosystems', title_en: 'Digital Ecosystems', title_bg: 'Дигитални екосистеми', display_order: 5 },
  { slug: 'marketing-fundamentals', title_en: 'Marketing Fundamentals', title_bg: 'Основи на маркетинга', display_order: 6, level: 2 },
  { slug: 'pricing-and-revenue', title_en: 'Pricing & Revenue', title_bg: 'Ценообразуване и приходи', display_order: 7, level: 2 },
  { slug: 'team-and-roles', title_en: 'Team & Roles', title_bg: 'Екип и роли', display_order: 8, level: 2 },
  { slug: 'operations-fundamentals', title_en: 'Operations & Processes', title_bg: 'Операции и процеси', display_order: 9, level: 2 },
  { slug: 'supply-chain-basics', title_en: 'Supply Chain Basics', title_bg: 'Основи на веригата за доставки', display_order: 10, level: 2 },
];

export const CASE_TOPIC_TO_MODULE: Record<string, string> = {
  'Platform Economy': 'network-effects',
  'Network Effects': 'network-effects',
  'FinTech': 'customer-acquisition-cost',
  'FinTech Disruption': 'customer-acquisition-cost',
  'EdTech': 'product-market-fit',
  'AI': 'digital-ecosystems',
  'AI Smart Cities': 'digital-ecosystems',
  'Digital Twin': 'digital-ecosystems',
  'Spotify': 'platform-business-models',
  'Algorithm Economy': 'platform-business-models',
};

export const LEVEL_1_MODULES = LEARNING_MODULES.filter((m) => (m.level || 1) === 1);
export const LEVEL_2_MODULES = LEARNING_MODULES.filter((m) => m.level === 2);

export const LEVEL_INFO = {
  1: {
    en: 'Innovation Thinking',
    bg: 'Иновационно мислене',
    desc_en: 'Master the foundations of digital innovation, network effects, and platform strategy.',
    desc_bg: 'Овладей основите на дигиталната иновация, мрежовите ефекти и платформената стратегия.',
  },
  2: {
    en: 'Business Fundamentals',
    bg: 'Бизнес основи',
    desc_en: 'Marketing, pricing, team building, operations, and supply chain — the business skills every founder needs.',
    desc_bg: 'Маркетинг, ценообразуване, екип, операции и верига за доставки — бизнес уменията за всеки основател.',
  },
} as const;

export const LEGACY_MODULE_SUBJECT_KEY = 'digital-innovation';

export function moduleSubjectKey(mod: Pick<ModuleCatalogEntry, 'subject_key'>): string {
  return mod.subject_key || LEGACY_MODULE_SUBJECT_KEY;
}

export function modulesForSubject(subjectKey: string): ModuleCatalogEntry[] {
  return LEARNING_MODULES.filter((m) => moduleSubjectKey(m) === subjectKey);
}
