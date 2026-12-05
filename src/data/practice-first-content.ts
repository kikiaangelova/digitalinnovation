/**
 * Practice-first content seed V1 — draft learning modules for the 5
 * approved themes in `content-structure.ts`. All modules are
 * `needs_review`. Nothing here is educator_approved.
 */
import { PRACTICE_THEORY_RATIO, type ThemeId } from './content-structure';

export type ModuleReviewStatus =
  | 'needs_review'
  | 'needs_content_review'
  | 'ready_for_educator_review'
  | 'educator_approved';

export interface PracticeTask {
  id: string;
  title_en: string;
  title_bg: string;
  kind:
    | 'observation'
    | 'information_search'
    | 'fact_vs_assumption'
    | 'analysis'
    | 'comparison'
    | 'mvp_definition'
    | 'experiment_design'
    | 'case_evaluation'
    | 'decision'
    | 'reflection'
    | 'iteration';
  brief_en: string;
  brief_bg: string;
  /**
   * Optional CEFE-style experiential learning block. Non-breaking:
   * when present the practice page can render an action → visible result →
   * processing → generalizing → applying flow with a teacher check and a
   * named evidence artifact. Content-only — no submissions, no XP.
   */
  cefe?: {
    action_en: string;
    action_bg: string;
    visibleResult_en: string;
    visibleResult_bg: string;
    processingQuestions_en: string[];
    processingQuestions_bg: string[];
    generalizing_en: string;
    generalizing_bg: string;
    applying_en: string;
    applying_bg: string;
    teacherCheck_en: string;
    teacherCheck_bg: string;
    evidence_en: string;
    evidence_bg: string;
  };
}

export interface CaseConnection {
  caseId: string;
  reviewStatus: 'needs_content_review';
  note_en?: string;
  note_bg?: string;
}

export interface PracticeFirstModule {
  id: string;
  themeId: ThemeId;
  title_en: string;
  title_bg: string;
  status: ModuleReviewStatus;
  theoryBlock_en: string;
  theoryBlock_bg: string;
  practiceRatio: typeof PRACTICE_THEORY_RATIO;
  keyConcepts: string[];
  dictionaryConcepts: string[];
  practiceTasks: PracticeTask[];
  informationSearchTask?: { prompt_en: string; prompt_bg: string };
  caseConnection?: CaseConnection;
  kikiQuestions: { en: string; bg: string }[];
  /** Bulgarian evidence labels (existing compatibility field). */
  evidenceOfSkill: string[];
  evidenceOfSkill_en?: string[];
  reflectionPrompt: { en: string; bg: string };
  improvementPrompt: { en: string; bg: string };
}

const R = PRACTICE_THEORY_RATIO;

/**
 * Batch 1 — Entrepreneurship theme only.
 * All modules are drafts (`needs_review`). No educator approval implied.
 * Standard English terms (MVP, Lean Startup, BMC, Lean Canvas, Go-to-market,
 * Pitch, Product-market fit, Pivot, Persevere, Startup) are kept as-is in
 * both languages.
 */
export const ENTREPRENEURSHIP_MODULES: PracticeFirstModule[] = [
  {
    id: 'entr-01-thinking-and-action',
    themeId: 'entrepreneurship',
    title_en: 'What entrepreneurship means as thinking and action',
    title_bg: 'Какво означава предприемачество като мислене и действие',
    status: 'needs_review',
    theoryBlock_en:
      "Two people leave a bakery queue without ordering. That is an observation. “They would pay to order in advance” is a hypothesis. The entrepreneurial move is to test the link: ask what stopped them and offer a trial order before developing a system. Watch what people actually do, not just what they approve of. This approach works inside an existing business as well as in a startup.",
    theoryBlock_bg:
      "На опашката в пекарната двама души си тръгват, без да поръчат. Това е наблюдение. „Те биха платили за предварителна поръчка“ е хипотеза. Предприемаческото действие е да провериш връзката: попитай какво им попречи и предложи пробна поръчка, преди да разработваш система. Гледай какво правят, не само какво одобряват. Можеш да работиш така и в съществуващ бизнес, не само когато започваш стартъп.",
    practiceRatio: R,
    keyConcepts: ['Entrepreneurial mindset', 'Action vs intention', 'Startup', 'Small bets'],
    dictionaryConcepts: ['Entrepreneurship', 'Entrepreneurial mindset', 'Startup', 'Lean Startup'],
    practiceTasks: [
      {
        id: 'entr-01-t1',
        title_en: 'Map three real problems you noticed this week',
        title_bg: 'Опиши три реални проблема, които забеляза тази седмица',
        kind: 'observation',
        brief_en:
          "Record three specific incidents from the past seven days. Note where and when each happened, who it affected and what you saw. Leave out names and do not propose a solution.",
        brief_bg:
          "Запиши три конкретни случки от последните седем дни. За всяка посочи къде и кога стана, кого засегна и какво видя. Не записвай имена и не предлагай решение.",
        cefe: {
          action_en:
            'Spend 30 minutes walking through 2 different environments (school, home, transport, a shop). Record 3 concrete problems in a short log with time, place and who was affected.',
          action_bg:
            'Отдели 30 минути и премини през 2 различни среди (училище, дом, транспорт, магазин). Запиши 3 конкретни проблема в кратък журнал с час, място и кого засяга.',
          visibleResult_en:
            'A written observation log with 3 dated entries. Each entry: time, place, who, what happened, why it matters. No solutions in the problem line.',
          visibleResult_bg:
            'Писмен журнал с 3 датирани записа. Всеки запис: час, място, кой, какво се случи, защо има значение. В реда за проблема не се появява решение.',
          processingQuestions_en: [
            'Which of the 3 problems did you see with your own eyes, and which did you only hear about?',
            'For each problem, what did you observe vs. what did you assume?',
            'Which problem repeats and which was a one-off?',
          ],
          processingQuestions_bg: [
            'Кои от 3-те проблема видя с очите си, а за кои само чу?',
            'За всеки проблем: какво наблюдава и какво допусна?',
            'Кой проблем се повтаря и кой беше еднократен?',
          ],
          generalizing_en:
            'Real problems are located in time, place and people. A problem you can point to is more useful than a problem you can only describe.',
          generalizing_bg:
            'Реалните проблеми имат време, място и хора. Проблем, който можеш да посочиш, е по-полезен от такъв, който само описваш.',
          applying_en:
            'Rewrite one entry as a one-sentence problem statement without a solution, ready for the next task.',
          applying_bg:
            'Пренапиши един запис като изречение-проблем без решение, готово за следващата задача.',
          teacherCheck_en:
            'Log has 3 dated entries; each names a person or group; no solution appears in the problem line.',
          teacherCheck_bg:
            'Журналът има 3 датирани записа; всеки посочва човек или група; в реда за проблема няма решение.',
          evidence_en: 'Observation log with 3 entries.',
          evidence_bg: 'Журнал с 3 наблюдения.',
        },
      },
      {
        id: 'entr-01-t2',
        title_en: 'Turn one observation into a small testable hypothesis',
        title_bg: 'Превърни едно наблюдение в малка проверима хипотеза',
        kind: 'decision',
        brief_en:
          "Choose one incident. State which group you expect to take what action and in response to what offer. Add one observation in support and one result that would change your hypothesis.",
        brief_bg:
          "Избери една случка. Напиши коя група очакваш да предприеме какво действие и при какво предложение. Добави едно наблюдение в подкрепа и един резултат, при който ще промениш хипотезата.",
        cefe: {
          action_en:
            'Pick one problem from your log. Write it as: "I believe [X people] would [do Y] if we offered [Z], because [reason]. This is true if [measurable signal]. This is false if [measurable signal]."',
          action_bg:
            'Избери един проблем от журнала. Напиши го така: „Вярвам, че [X хора] биха [направили Y], ако им предложим [Z], защото [причина]. Ще е вярно, ако [измерим сигнал]. Ще е грешно, ако [измерим сигнал].“',
          visibleResult_en:
            'One written hypothesis card with an explicit confirming signal and an explicit disconfirming signal.',
          visibleResult_bg:
            'Една хипотеза-карта с ясен сигнал за потвърждение и ясен сигнал за опровергаване.',
          processingQuestions_en: [
            'What in your hypothesis is evidence and what is guess?',
            'How would you know within 7 days that the hypothesis is wrong?',
            'Which word could you delete without weakening the hypothesis?',
          ],
          processingQuestions_bg: [
            'Кое в хипотезата е доказателство и кое е предположение?',
            'Как за 7 дни ще разбереш, че хипотезата е грешна?',
            'Коя дума можеш да махнеш, без да отслабиш хипотезата?',
          ],
          generalizing_en:
            'A hypothesis is only useful if it can be shown wrong. Vague hypotheses cannot be tested.',
          generalizing_bg:
            'Хипотезата е полезна само ако може да бъде показана като грешна. Размитите хипотези не се тестват.',
          applying_en:
            'Rewrite the hypothesis after a peer challenges the weakest word.',
          applying_bg:
            'Пренапиши хипотезата, след като съученик оспори най-слабата дума.',
          teacherCheck_en:
            'Card includes a specific group, an action, an offer and at least one measurable disconfirming signal.',
          teacherCheck_bg:
            'Картата съдържа конкретна група, действие, предложение и поне един измерим сигнал за опровергаване.',
          evidence_en: 'Hypothesis card.',
          evidence_bg: 'Хипотеза-карта.',
        },
      },
    ],
    caseConnection: {
      caseId: 'school-youth-environment',
      reviewStatus: 'needs_content_review',
      note_en: 'Use as an example of noticing a problem inside a familiar environment.',
      note_bg: 'Използвай като пример за забелязване на проблем в позната среда.',
    },
    kikiQuestions: [
      { en: 'What is the problem — in one sentence, without a solution?', bg: 'Какъв е проблемът — в едно изречение, без решение?' },
      { en: 'Who has this problem, and how often?', bg: 'Кой има този проблем и колко често?' },
      { en: 'What did you observe, and what did you assume?', bg: 'Какво наблюдава и какво допусна?' },
      { en: 'What is the smallest action you can take this week to learn more?', bg: 'Кое е най-малкото действие тази седмица, за да научиш повече?' },
      { en: 'What evidence would tell you this is not worth pursuing?', bg: 'Кое доказателство би показало, че не си струва?' },
    ],
    evidenceOfSkill: ["Три наблюдения без готово решение","Една проверима хипотеза"],
    evidenceOfSkill_en: ["Three observations without a proposed solution","One testable hypothesis"],
    reflectionPrompt: {
      en: "What did you see first-hand, and what are you only assuming about people?",
      bg: "Кое видя лично и кое само предполагаш за хората?",
    },
    improvementPrompt: {
      en: "What small action would give you grounds to keep going or change direction?",
      bg: "Какво малко действие би ти дало основание да продължиш или да смениш посоката?",
    },
  },

  {
    id: 'entr-02-curiosity-and-problem-discovery',
    themeId: 'entrepreneurship',
    title_en: 'Curiosity, observation and problem discovery',
    title_bg: 'Любопитство, наблюдение и откриване на проблеми',
    status: 'needs_review',
    theoryBlock_en:
      "“People are waiting” describes what you can see. “They are waiting because payment is slow” is an explanation. Record when the delay begins and what people do while they wait. Then ask about the last specific incident without suggesting a cause. The Five Whys helps you look beyond the symptom, but it does not turn guesses into evidence.",
    theoryBlock_bg:
      "„Хората чакат“ описва какво се вижда. „Чакат, защото плащането е бавно“ вече е обяснение. Запиши кога започва забавянето и какво правят хората, докато чакат. После ги попитай за последния конкретен случай, без да предлагаш отговор. Методът „Пет пъти защо“ помага да стигнеш отвъд симптома, но не превръща предположенията в доказателства.",
    practiceRatio: R,
    keyConcepts: ['Curiosity as method', 'Observation vs interpretation', 'Symptom vs root cause'],
    dictionaryConcepts: ['Problem discovery', 'Customer interview', 'Root cause'],
    practiceTasks: [
      {
        id: 'entr-02-t1',
        title_en: 'Silent observation, 20 minutes',
        title_bg: 'Тиха наблюдателна сесия, 20 минути',
        kind: 'observation',
        brief_en:
          "Observe a familiar situation for 20 minutes without recording names or taking photos. Write three observations with specific actions. Separately note the problem each might suggest.",
        brief_bg:
          "Наблюдавай позната ситуация 20 минути, без да записваш имена или снимки. Опиши три наблюдения с конкретно действие. Отделно запиши какъв проблем може да подсказва всяко.",
        cefe: {
          action_en:
            'Go to a real public place (school corridor, canteen, bus, cafe). For 20 minutes record only what you see and hear. No interpretation. Add a timestamp every 2–3 minutes.',
          action_bg:
            'Отиди на реално обществено място (коридор, столова, автобус, кафене). За 20 минути записвай само какво виждаш и чуваш. Без интерпретации. Слагай часова отметка на всеки 2–3 минути.',
          visibleResult_en:
            'A raw observation sheet with timestamps and a second column that separates "observed" from "assumed".',
          visibleResult_bg:
            'Суров лист за наблюдение с часови отметки и втора колона, която разделя „наблюдавано“ от „допуснато“.',
          processingQuestions_en: [
            'Where did you slip from observation into interpretation?',
            'What surprised you compared to what you expected before you started?',
            'Which 3 possible problems emerged — and are they problems for the users or for you?',
          ],
          processingQuestions_bg: [
            'Къде премина от наблюдение към интерпретация?',
            'Какво те изненада спрямо това, което очакваше преди началото?',
            'Кои 3 възможни проблема излязоха — и проблем ли са за потребителите или за теб?',
          ],
          generalizing_en:
            'Observation without interpretation is a discipline. Most people describe what they think, not what actually happened.',
          generalizing_bg:
            'Наблюдението без интерпретация е дисциплина. Повечето хора описват какво си мислят, а не какво се случи.',
          applying_en:
            'Design one 10-minute follow-up observation focused on one behavior you noticed.',
          applying_bg:
            'Проектирай едно допълващо 10-минутно наблюдение, фокусирано върху едно поведение, което забеляза.',
          teacherCheck_en:
            'Sheet has ≥8 timestamped entries; observed and assumed columns are separated; 3 candidate problems listed.',
          teacherCheck_bg:
            'Листът има ≥8 записа с часови отметки; колоните „наблюдавано“ и „допуснато“ са отделени; 3 възможни проблема са изброени.',
          evidence_en: 'Timestamped observation sheet.',
          evidence_bg: 'Лист за наблюдение с часови отметки.',
        },
      },
      {
        id: 'entr-02-t2',
        title_en: 'Five whys on one problem',
        title_bg: '„Пет пъти защо“ върху един проблем',
        kind: 'analysis',
        brief_en:
          "Choose one problem from Module 1. Ask up to five successive “Why?” questions. Record the answers and what supports them. Mark where you start guessing and how you would test that link.",
        brief_bg:
          "Избери един проблем от Модул 1. Задай до пет последователни въпроса „Защо?“. Запиши отговорите и основанието за всеки. Отбележи къде започваш да гадаеш и как ще провериш точно тази връзка.",
        cefe: {
          action_en:
            'Take one problem from Module 1. Write it at the top. Ask "why does this happen?" five times, writing each answer on a new line. After each answer, mark [evidence] or [guess].',
          action_bg:
            'Вземи един проблем от Модул 1. Напиши го най-отгоре. Попитай „защо се случва това?“ пет пъти, като записваш всеки отговор на нов ред. След всеки отговор отбележи [доказателство] или [предположение].',
          visibleResult_en:
            'A five-level "why" chain, each level marked evidence or guess.',
          visibleResult_bg:
            'Верига „защо“ с 5 нива, всяко ниво отбелязано като доказателство или предположение.',
          processingQuestions_en: [
            'At which level did guesses start replacing evidence?',
            'Does the root cause you reached match the symptom you started from?',
            'Which "why" would need an interview or a source to be answered honestly?',
          ],
          processingQuestions_bg: [
            'На кое ниво предположенията започнаха да заменят доказателствата?',
            'Съвпада ли достигнатата коренова причина със симптома, от който тръгна?',
            'Кое „защо“ се нуждае от интервю или източник, за да получи честен отговор?',
          ],
          generalizing_en:
            'Symptoms are what you notice. Root causes are one or two "whys" deeper than most people go.',
          generalizing_bg:
            'Симптомите са това, което забелязваш. Кореновите причини са едно-две „защо“ по-дълбоко от там, докъдето стигат повечето хора.',
          applying_en:
            'Turn the deepest "why" without evidence into a question you can answer with one interview or 3 sources.',
          applying_bg:
            'Превърни най-дълбокото „защо“ без доказателство във въпрос, на който можеш да отговориш с едно интервю или 3 източника.',
          teacherCheck_en:
            'Chain has 5 levels; at least one level marked as guess; the final line reframes the problem, not just the symptom.',
          teacherCheck_bg:
            'Веригата има 5 нива; поне едно ниво е отбелязано като предположение; последният ред преформулира проблема, а не симптома.',
          evidence_en: 'Five whys chain.',
          evidence_bg: 'Верига „пет пъти защо“.',
        },
      },
    ],
    informationSearchTask: {
      prompt_en: 'Find 2 sources (article, report, video, interview) on the same problem. Note who published, when.',
      prompt_bg: 'Намери 2 източника (статия, доклад, видео, интервю) за същия проблем. Запиши кой и кога го е публикувал.',
    },
    caseConnection: {
      caseId: 'food-waste-sustainability',
      reviewStatus: 'needs_content_review',
    },
    kikiQuestions: [
      { en: 'What did you see with your own eyes vs. read online?', bg: 'Какво видя с очите си и какво прочете онлайн?' },
      { en: 'What is the symptom and what may be the real problem under it?', bg: 'Кое е симптомът и кой може да е реалният проблем под него?' },
      { en: 'Who is affected most, and how do you know?', bg: 'Кой е най-засегнат и откъде знаеш?' },
      { en: 'Which of your questions still has no evidence?', bg: 'Кой въпрос все още няма доказателство?' },
    ],
    evidenceOfSkill: ["Запис на действията без тълкуване","Хипотеза за причина с предложена проверка"],
    evidenceOfSkill_en: ["A record of actions without interpretation","A proposed cause and a way to test it"],
    reflectionPrompt: {
      en: "Which answer to “why” rests on an observation, and which still needs checking?",
      bg: "Кой отговор на „защо“ се опира на наблюдение и кой има нужда от проверка?",
    },
    improvementPrompt: {
      en: "What will you observe next time to distinguish between two possible causes?",
      bg: "Какво ще наблюдаваш следващия път, за да различиш две възможни причини?",
    },
  },

  {
    id: 'entr-03-fact-opinion-assumption',
    themeId: 'entrepreneurship',
    title_en: 'Fact, opinion, assumption and information search',
    title_bg: 'Факт, мнение, допускане и търсене на информация',
    status: 'needs_review',
    theoryBlock_en:
      "Five out of eight people did not finish their order. That is a fact about this group if the record is reliable. “The form is confusing” may be a customer’s opinion. “More people will order if we remove a field” is an assumption to test. Record a source for the fact, whose view the opinion is and what could disprove the assumption.",
    theoryBlock_bg:
      "Пет от осем души не са довършили поръчката. Това е факт за точно тази група, ако имаш надежден запис. „Формата е объркваща“ може да е мнение на клиент. „Ако махнем едно поле, повече хора ще поръчат“ е допускане за проверка. За факт напиши откъде идва; за мнение посочи чия гледна точка е; за допускане уточни какво би го опровергало.",
    practiceRatio: R,
    keyConcepts: ['Fact vs opinion vs assumption', 'Evidence', 'Source quality'],
    dictionaryConcepts: ['Assumptions', 'Evidence', 'Information search'],
    practiceTasks: [
      {
        id: 'entr-03-t1',
        title_en: 'Label 10 statements',
        title_bg: 'Етикетирай 10 твърдения',
        kind: 'fact_vs_assumption',
        brief_en:
          "Take ten claims from one article, post or interview. Classify them as verifiable facts, opinions or assumptions. Next to a claimed fact put a specific source or mark it “unverified”.",
        brief_bg:
          "Извади десет твърдения от една статия, публикация или интервю. Отбележи кое е проверим факт, кое е мнение и кое е допускане. До заявения факт напиши конкретен източник или „непотвърдено“.",
        cefe: {
          action_en:
            'Pick a short article, social media post or founder interview (max 500 words). Extract exactly 10 statements. In a three-column table label each as fact / opinion / assumption. For every "fact" add the source that would verify it.',
          action_bg:
            'Избери кратка статия, публикация или интервю на основател (до 500 думи). Извлечи точно 10 твърдения. В таблица с три колони отбележи всяко като факт / мнение / допускане. За всеки „факт“ добави източник, който може да го провери.',
          visibleResult_en:
            'A 10-row table: statement | label | source (only for facts).',
          visibleResult_bg:
            'Таблица от 10 реда: твърдение | етикет | източник (само за фактите).',
          processingQuestions_en: [
            'Which statements were dressed as facts but are actually assumptions?',
            'Which opinion is presented as if everyone shared it?',
            'Which "fact" would be hardest to verify — and why?',
          ],
          processingQuestions_bg: [
            'Кои твърдения са облечени като факти, но всъщност са допускания?',
            'Кое мнение е представено така, сякаш всички го споделят?',
            'Кой „факт“ би бил най-труден за проверка — и защо?',
          ],
          generalizing_en:
            'A confident tone is not evidence. Statements count as facts only when they have a source.',
          generalizing_bg:
            'Уверен тон не е доказателство. Твърденията се броят като факти само ако имат източник.',
          applying_en:
            'Choose the weakest "fact" and rewrite it honestly as an opinion or assumption.',
          applying_bg:
            'Избери най-слабия „факт“ и го пренапиши честно като мнение или допускане.',
          teacherCheck_en:
            'Table has 10 rows; every "fact" has a source; at least one label was reclassified during the task.',
          teacherCheck_bg:
            'Таблицата има 10 реда; всеки „факт“ има източник; поне един етикет е бил преоценен по време на задачата.',
          evidence_en: 'Labeled 10-row table.',
          evidence_bg: 'Таблица с 10 етикетирани твърдения.',
        },
      },
      {
        id: 'entr-03-t2',
        title_en: 'Turn 3 assumptions into checkable questions',
        title_bg: 'Превърни 3 допускания в проверими въпроси',
        kind: 'information_search',
        brief_en:
          "Write three assumptions about your idea. For each, formulate a question you can investigate this week, state the method and explain what answer would change your course.",
        brief_bg:
          "Напиши три допускания за твоята идея. За всяко формулирай въпрос, който можеш да провериш тази седмица, опиши метода и какъв отговор би те накарал да промениш курса.",
        cefe: {
          action_en:
            'From your own idea list 3 unverified assumptions. For each, write one specific question you can answer within 7 days (search, message, 5-minute interview). Set a check-by date.',
          action_bg:
            'От собствената си идея запиши 3 непроверени допускания. За всяко напиши един конкретен въпрос, на който можеш да отговориш до 7 дни (търсене, съобщение, 5-минутно интервю). Задай краен срок.',
          visibleResult_en:
            'An "assumption → question" table with 3 rows and a deadline per row.',
          visibleResult_bg:
            'Таблица „допускане → въпрос“ с 3 реда и срок за всеки ред.',
          processingQuestions_en: [
            'Which assumption were you most tempted to leave unchecked, and why?',
            'Which question is answerable within 7 days without spending money?',
            'Which answer would force you to change the idea?',
          ],
          processingQuestions_bg: [
            'Кое допускане най-много ти се искаше да оставиш непроверено и защо?',
            'Кой въпрос е разрешим за 7 дни без разход?',
            'Кой отговор би те принудил да промениш идеята?',
          ],
          generalizing_en:
            'Assumptions become useful only when they turn into small, answerable questions.',
          generalizing_bg:
            'Допусканията стават полезни само когато се превърнат в малки въпроси, на които може да се отговори.',
          applying_en:
            'Answer one question this week and log the result next to it.',
          applying_bg:
            'Отговори на един въпрос тази седмица и запиши резултата до него.',
          teacherCheck_en:
            'Table has 3 rows; each question is specific and has a source or method plus a date.',
          teacherCheck_bg:
            'Таблицата има 3 реда; всеки въпрос е конкретен и има източник или метод плюс дата.',
          evidence_en: 'Assumption-to-question table.',
          evidence_bg: 'Таблица „допускане → въпрос“.',
        },
      },
    ],
    informationSearchTask: {
      prompt_en: 'For one assumption, find 3 independent sources. Note which agree, which disagree, which are unclear.',
      prompt_bg: 'За едно допускане намери 3 независими източника. Отбележи кои се съгласяват, кои не, кои са неясни.',
    },
    caseConnection: {
      caseId: 'chatgpt-ai-business-model',
      reviewStatus: 'needs_content_review',
      note_en: 'Great source of confidently stated assumptions to test.',
      note_bg: 'Добър пример за уверено изказани допускания за проверка.',
    },
    kikiQuestions: [
      { en: 'Which of your "facts" would fail a serious source check?', bg: 'Кои от твоите „факти“ биха паднали при сериозна проверка на източника?' },
      { en: 'What is your strongest evidence — and how strong is it really?', bg: 'Кое е най-силното ти доказателство — и колко силно е наистина?' },
      { en: 'What is still unknown, and does the decision depend on it?', bg: 'Какво все още не знаеш и зависи ли решението от това?' },
      { en: 'Whose opinion are you quoting, and why trust them?', bg: 'Чие мнение цитираш и защо му вярваш?' },
      { en: 'What would change your mind?', bg: 'Какво би те накарало да промениш мнението си?' },
    ],
    evidenceOfSkill: ["Твърдения с източници или отбелязана несигурност","Въпроси за проверка на допускания"],
    evidenceOfSkill_en: ["Claims with sources or a note of uncertainty","Questions that test assumptions"],
    reflectionPrompt: {
      en: "Which claim would change your decision if it turned out to be wrong?",
      bg: "Кое твърдение би променило решението ти, ако се окаже невярно?",
    },
    improvementPrompt: {
      en: "Pick one assumption and state what would count as a useful answer.",
      bg: "Избери едно допускане и посочи какво ще приемеш за достатъчно добър отговор.",
    },
  },

  {
    id: 'entr-04-opportunity-value-business-model',
    themeId: 'entrepreneurship',
    title_en: 'Opportunity, value creation and business model',
    title_bg: 'Възможност, създаване на стойност и бизнес модел',
    status: 'needs_review',
    theoryBlock_en:
      "An ordering app is a solution. The opportunity is whether people who regularly lose their lunch break to queues will change how they order. A value proposition explains what improves for them and compared with which alternative. The Business Model Canvas connects customers, value, channels and relationships with key activities, resources, partners, revenue and costs. What is on the canvas is your reasoning, not established fact.",
    theoryBlock_bg:
      "Приложение за поръчки е решение. Възможността е в хората, които редовно губят обедната си почивка в чакане, и в това дали ще променят начина си на поръчване. Стойностното предложение описва какво се подобрява за тях и спрямо коя алтернатива. Канавата на бизнес модела свързва клиента, стойността, каналите и отношенията с ключовите дейности, ресурси, партньори, приходи и разходи. Записаното в канавата е твоята логика, не потвърден факт.",
    practiceRatio: R,
    keyConcepts: ['Opportunity', 'Value proposition', 'Business Model Canvas', 'Lean Canvas'],
    dictionaryConcepts: ['Opportunity recognition', 'Value proposition', 'Business model'],
    practiceTasks: [
      {
        id: 'entr-04-t1',
        title_en: 'Draft a one-line value proposition',
        title_bg: 'Скицирай value proposition в едно изречение',
        kind: 'analysis',
        brief_en:
          "In one sentence say whom you serve, what problem you solve and what improves compared with today’s alternative. Underline a promise you cannot yet substantiate.",
        brief_bg:
          "В едно изречение кажи за кого е предложението, какъв проблем решава и каква полза дава спрямо днешната алтернатива. Подчертай обещание, което още не можеш да докажеш.",
        cefe: {
          action_en:
            'Write your value proposition using: "For [who], who [problem], our [solution] gives [main benefit], unlike [alternative]." Then challenge every word — cross out any word that is vague or unproven.',
          action_bg:
            'Напиши своето value proposition по формулата: „За [кой], който [проблем], нашето [решение] дава [основна полза], за разлика от [алтернатива].“ След това оспори всяка дума — зачеркни всяка размита или недоказана.',
          visibleResult_en:
            'Two versions of the sentence: original and challenged, plus a short note per crossed-out word explaining why it was weak.',
          visibleResult_bg:
            'Две версии на изречението: оригинал и оспорена, плюс кратка бележка защо всяка зачеркната дума е слаба.',
          processingQuestions_en: [
            'Which word was hardest to defend?',
            'Is your "who" a specific group or a general audience?',
            'Is your "unlike" honest — is that really the current alternative for these users?',
          ],
          processingQuestions_bg: [
            'Коя дума беше най-трудна за защита?',
            'Твоето „кой“ е конкретна група или обща аудитория?',
            'Твоето „за разлика от“ честно ли е — това ли използват тези хора днес?',
          ],
          generalizing_en:
            'A value proposition is a claim that can be checked. Vague words hide untested assumptions.',
          generalizing_bg:
            'Value proposition е твърдение, което подлежи на проверка. Размитите думи крият непроверени допускания.',
          applying_en:
            'Rewrite the sentence in a second version that removes every vague word.',
          applying_bg:
            'Пренапиши изречението във втора версия, която премахва всяка размита дума.',
          teacherCheck_en:
            'Both versions present; at least 2 words challenged with reasons; final version names a specific group and a concrete alternative.',
          teacherCheck_bg:
            'Двете версии присъстват; поне 2 думи са оспорени с причина; финалната версия посочва конкретна група и конкретна алтернатива.',
          evidence_en: 'Two-version value proposition sheet.',
          evidence_bg: 'Лист с две версии на value proposition.',
        },
      },
      {
        id: 'entr-04-t2',
        title_en: 'Fill a rough Lean Canvas',
        title_bg: 'Попълни груб Lean Canvas',
        kind: 'mvp_definition',
        brief_en:
          "Fill in five Lean Canvas fields: problem, customer segment, value proposition, solution and channels. Note what you observed, what you still assume and which check comes first.",
        brief_bg:
          "Попълни пет полета на Lean Canvas: проблем, клиентски сегмент, стойностно предложение, решение и канали. До всяко посочи какво си наблюдавал, какво още допускаш и коя проверка е първа.",
        cefe: {
          action_en:
            'On paper or one page, fill only 5 Lean Canvas blocks: problem, customer segment, unique value proposition, solution, channels. Next to each block write "evidence", "assumption" or "guess".',
          action_bg:
            'На хартия или на една страница попълни само 5 блока от Lean Canvas: проблем, клиентски сегмент, уникално value proposition, решение, канали. До всеки блок напиши „доказателство“, „допускане“ или „предположение“.',
          visibleResult_en:
            'A one-page 5-block canvas with an evidence-quality tag on every block.',
          visibleResult_bg:
            'Едностраничен canvas с 5 блока, всеки маркиран по качеството на доказателството.',
          processingQuestions_en: [
            'Which block is fully evidence — and how strong is that evidence?',
            'Which block is fully guess, and does the whole idea depend on it?',
            'Where does the customer segment not match the channel you chose?',
          ],
          processingQuestions_bg: [
            'Кой блок е изцяло доказателство — и колко силно е това доказателство?',
            'Кой блок е изцяло предположение и зависи ли цялата идея от него?',
            'Къде клиентският сегмент не съвпада с избрания канал?',
          ],
          generalizing_en:
            'A canvas is honest only when each block is labeled by evidence quality. It is a map, not a claim.',
          generalizing_bg:
            'Canvas е честен само когато всеки блок е маркиран по качеството на доказателството. Той е карта, не претенция.',
          applying_en:
            'Pick the weakest block and write one action to convert a guess into evidence within 7 days.',
          applying_bg:
            'Избери най-слабия блок и напиши едно действие, което ще превърне предположение в доказателство за 7 дни.',
          teacherCheck_en:
            '5 blocks filled; every block tagged by evidence quality; at least one improvement action written.',
          teacherCheck_bg:
            '5 блока попълнени; всеки маркиран по качество на доказателството; поне едно действие за подобрение.',
          evidence_en: 'Tagged Lean Canvas page.',
          evidence_bg: 'Маркиран Lean Canvas.',
        },
      },
    ],
    caseConnection: {
      caseId: 'revolut-fintech',
      reviewStatus: 'needs_content_review',
      note_en: 'Use to compare Revolut\'s early value proposition with today\'s.',
      note_bg: 'Използвай, за да сравниш ранното value proposition на Revolut с днешното.',
    },
    kikiQuestions: [
      { en: 'Who exactly is this for, and who is it not for?', bg: 'За кого точно е това и за кого не е?' },
      { en: 'What changes in the user\'s life if this works?', bg: 'Какво се променя в живота на потребителя, ако това работи?' },
      { en: 'What are they using today instead, and why?', bg: 'Какво използват днес вместо това и защо?' },
      { en: 'Which block on your canvas has the weakest evidence?', bg: 'Кой блок в твоя canvas има най-слабо доказателство?' },
      { en: 'How does value reach the user, and how does the work behind it sustain itself?', bg: 'Как стойността стига до потребителя и как работата зад нея се поддържа?' },
    ],
    evidenceOfSkill: ["Стойност спрямо алтернатива","Канава с отбелязани допускания"],
    evidenceOfSkill_en: ["Value compared with an alternative","A canvas with assumptions marked"],
    reflectionPrompt: {
      en: "What is the riskiest assumption on your canvas, and which other fields depend on it?",
      bg: "Кое е най-рисковото допускане в канавата и на кои други полета влияе?",
    },
    improvementPrompt: {
      en: "What will you test before developing the first version?",
      bg: "Какво ще провериш, преди да разработваш първата версия?",
    },
  },

  {
    id: 'entr-05-mvp-experiments-learning',
    themeId: 'entrepreneurship',
    title_en: 'MVP, experiments and learning',
    title_bg: 'MVP, експерименти и учене',
    status: 'needs_review',
    theoryBlock_en:
      "Before an MVP, check who repeatedly experiences the problem. Then choose the smallest first version that lets someone try the main benefit. For advance orders, that could be a simple form with manual confirmation rather than a whole platform. Define the action you will count, the conditions and the result that would make you stop. Praise is not an order.",
    theoryBlock_bg:
      "Преди MVP провери дали проблемът се повтаря и за кого. После избери най-малката първа версия, с която човек може да пробва ключовата полза. За предварителни поръчки това може да е проста форма и ръчно потвърждение, не цяла платформа. Уточни предварително какво действие ще броиш, при какви условия и какъв резултат би те отказал. Похвалата не е поръчка.",
    practiceRatio: R,
    keyConcepts: ['MVP', 'Experiment design', 'Learning goal', 'Lean Startup'],
    dictionaryConcepts: ['MVP (Minimum Viable Product)', 'Experiment', 'Lean Startup'],
    practiceTasks: [
      {
        id: 'entr-05-t1',
        title_en: 'Design one MVP in 5 lines',
        title_bg: 'Проектирай един MVP в 5 реда',
        kind: 'mvp_definition',
        brief_en:
          "Describe the first version in five lines: what it includes, who tries it, what you are testing, what action counts as a positive signal and what would disprove the hypothesis. Explain one feature you will leave out.",
        brief_bg:
          "Опиши първата версия в пет реда: какво включва, кой я пробва, какво проверяваш, какво действие ще приемеш за положителен сигнал и какво би опровергало хипотезата. Обоснови една функция, която няма да правиш.",
        cefe: {
          action_en:
            'Write 5 lines on one page: (1) what you will build (as small as possible), (2) who will test it, (3) what you want to learn, (4) what result confirms it, (5) what result rejects it. Treat the MVP as a learning tool, not a small final product.',
          action_bg:
            'Напиши 5 реда на една страница: (1) какво ще направиш (възможно най-малко), (2) кой ще го тества, (3) какво искаш да научиш, (4) какъв резултат го потвърждава, (5) какъв резултат го отхвърля. Гледай на MVP като на инструмент за учене, не като на умалена версия на финалния продукт.',
          visibleResult_en:
            'A 5-line MVP card focused on learning, not on shipping a product.',
          visibleResult_bg:
            'MVP-карта от 5 реда, фокусирана върху ученето, не върху издаването на продукт.',
          processingQuestions_en: [
            'Is this the smallest thing that answers the learning question?',
            'Would the confirming result honestly convince someone who doubts you?',
            'What are you refusing to build for now, and why?',
          ],
          processingQuestions_bg: [
            'Това ли е най-малкото нещо, което отговаря на въпроса за учене?',
            'Потвърждаващият резултат би ли убедил честно някой, който се съмнява?',
            'Какво отказваш да направиш засега и защо?',
          ],
          generalizing_en:
            'An MVP is a learning tool, not a small version of the final product. Its job is to produce evidence quickly.',
          generalizing_bg:
            'MVP е инструмент за учене, а не умалена версия на финалния продукт. Задачата му е бързо да произвежда доказателства.',
          applying_en:
            'Cut the MVP in half. What remains that still tests the same thing?',
          applying_bg:
            'Намали MVP наполовина. Какво остава, което пак тества същото нещо?',
          teacherCheck_en:
            'Card has all 5 lines; learning goal is specific; both confirming and rejecting results are testable.',
          teacherCheck_bg:
            'Картата има всичките 5 реда; целта на учене е конкретна; и потвърждаващият, и отхвърлящият резултат са проверими.',
          evidence_en: 'MVP learning card (5 lines).',
          evidence_bg: 'MVP-карта за учене (5 реда).',
        },
      },
      {
        id: 'entr-05-t2',
        title_en: 'Plan an experiment you can run in 7 days',
        title_bg: 'Планирай експеримент, който можеш да проведеш за 7 дни',
        kind: 'experiment_design',
        brief_en:
          "Plan a seven-day test. State what you are checking, which and how many participants you need, what you will observe and what would make you continue, revise the test or stop. Do not promise more than you can deliver.",
        brief_bg:
          "Планирай тест за седем дни. Напиши какво проверяваш, с кои и колко участници, какво ще наблюдаваш и при какъв резултат ще продължиш, промениш теста или спреш. Не обещавай повече, отколкото можеш да изпълниш.",
        cefe: {
          action_en:
            'Write a one-page experiment plan: hypothesis, method, sample (even if 5 people), success signal, honest failure signal, timeline. Keep it doable without spending money, without paid ads and without public social accounts. The MVP behind it stays a learning tool.',
          action_bg:
            'Напиши едностраничен план на експеримент: хипотеза, метод, извадка (дори 5 души), сигнал за успех, честен сигнал за провал, срок. Изпълним без разходи, без платена реклама и без публични профили. MVP-то зад него остава инструмент за учене.',
          visibleResult_en:
            'A one-page experiment plan you could hand to a peer to run.',
          visibleResult_bg:
            'Едностраничен план на експеримент, който можеш да подадеш на съученик за изпълнение.',
          processingQuestions_en: [
            'Which signal is real evidence and which is polite feedback?',
            'What could bias your sample, and how will you note it?',
            'What decision will you take if the failure signal appears?',
          ],
          processingQuestions_bg: [
            'Кой сигнал е реално доказателство и кой е учтива реакция?',
            'Какво може да изкриви извадката и как ще го отбележиш?',
            'Какво решение ще вземеш, ако се появи сигналът за провал?',
          ],
          generalizing_en:
            'Good experiments are decided before they start. You commit to a signal, then respect what the data says.',
          generalizing_bg:
            'Добрите експерименти се решават преди да започнат. Обвързваш се със сигнал и уважаваш какво казват данните.',
          applying_en:
            'Run one small step this week and log what actually happened vs. what you expected.',
          applying_bg:
            'Направи една малка стъпка тази седмица и запиши какво реално се случи спрямо очакваното.',
          teacherCheck_en:
            'Plan states hypothesis, sample, both signals and a decision rule; safe for minors; no public accounts or paid ads required.',
          teacherCheck_bg:
            'Планът съдържа хипотеза, извадка, двата сигнала и правило за решение; безопасен за непълнолетни; не изисква публични профили или платена реклама.',
          evidence_en: 'One-page experiment plan.',
          evidence_bg: 'Едностраничен план на експеримент.',
        },
      },
    ],
    caseConnection: {
      caseId: 'fashion-business',
      reviewStatus: 'needs_content_review',
      note_en: 'Use as an example of low-cost MVPs (pre-orders, single drop, one collection).',
      note_bg: 'Пример за евтин MVP (предварителни поръчки, единичен drop, една колекция).',
    },
    kikiQuestions: [
      { en: 'What are you trying to learn from this MVP?', bg: 'Какво се опитваш да научиш от този MVP?' },
      { en: 'What result would honestly surprise you?', bg: 'Какъв резултат честно би те изненадал?' },
      { en: 'How will you tell success from polite feedback?', bg: 'Как ще разграничиш успех от учтив отговор?' },
      { en: 'What would you refuse to change even if users asked, and why?', bg: 'Какво не би променил(а), дори потребителите да го поискат, и защо?' },
      { en: 'What is the smallest version of this experiment you can run this week?', bg: 'Кой е най-малкият вариант на този експеримент тази седмица?' },
    ],
    evidenceOfSkill: ["Първа версия с ясна цел на теста","Предварително определени критерии"],
    evidenceOfSkill_en: ["A first version with a clear test goal","Criteria defined in advance"],
    reflectionPrompt: {
      en: "Is your test checking need, usability or willingness to pay?",
      bg: "Тестът ти проверява ли нужда, ползваемост или готовност за плащане?",
    },
    improvementPrompt: {
      en: "What could you leave out of the first version without weakening the test?",
      bg: "Кое можеш да махнеш от първата версия, без тестът да загуби смисъл?",
    },
  },

  {
    id: 'entr-06-decision-pivot-pitch',
    themeId: 'entrepreneurship',
    title_en: 'Argued decision, pivot / persevere and pitch',
    title_bg: 'Аргументирано решение, pivot / persevere и pitch',
    status: 'needs_review',
    theoryBlock_en:
      "After the trial, compare the result with your original threshold. If the evidence supports the direction, continue with another check. If a distinct segment responds and your original one does not, change course and state what you learned. If the signal is weak, you can stop or refine the test. In your pitch, explain what you know, what you do not know and what you are asking for.",
    theoryBlock_bg:
      "След пробата сравни резултата с прага, който си определил предварително. Ако доказателството подкрепя посоката, продължи с още една проверка. Ако конкретен сегмент реагира, а първоначалният не, промени посоката и кажи какво запазваш от наученото. Ако сигналът е слаб, можеш да спреш или да уточниш теста. В краткото представяне кажи какво знаеш, какво още не знаеш и каква помощ или решение търсиш.",
    practiceRatio: R,
    keyConcepts: ['Argued decision', 'Pivot', 'Persevere', 'Pitch', 'Product-market fit'],
    dictionaryConcepts: ['Pivot', 'Go-to-market', 'Product-market fit'],
    practiceTasks: [
      {
        id: 'entr-06-t1',
        title_en: 'Write an argued pivot-or-persevere decision',
        title_bg: 'Напиши аргументирано решение pivot или persevere',
        kind: 'decision',
        brief_en:
          "On one page, record the result of your last test, the evidence and its limitation. Choose whether to continue, change direction or stop. Explain why and what you will do in the next two weeks.",
        brief_bg:
          "На една страница изложи резултата от последния тест, доказателството и ограничението му. Избери да продължиш, да смениш посоката или да спреш. Обясни защо и какво ще направиш през следващите две седмици.",
        cefe: {
          action_en:
            'Based on your latest experiment, write a one-page evidence-based decision: what you learned, evidence for and against, explicit choice of pivot / persevere / stop, and concrete next steps for the next 2 weeks.',
          action_bg:
            'Въз основа на последния си експеримент напиши едностранично аргументирано решение: какво научи, доказателства „за“ и „против“, ясен избор pivot / persevere / прекратяване и конкретни следващи стъпки за следващите 2 седмици.',
          visibleResult_en:
            'A one-page decision memo with an explicit pivot / persevere / stop choice and a review date.',
          visibleResult_bg:
            'Едностраничен меморандум за решение с ясен избор pivot / persevere / прекратяване и дата за преглед.',
          processingQuestions_en: [
            'What evidence supports your choice — and what evidence contradicts it?',
            'Are you pivoting because of learning, or because of discomfort?',
            'What would have to be true in 2 weeks for this decision to still hold?',
          ],
          processingQuestions_bg: [
            'Кои доказателства подкрепят избора ти — и кои му противоречат?',
            'Правиш ли pivot заради наученото или заради дискомфорт?',
            'Какво трябва да е вярно след 2 седмици, за да остане това решение валидно?',
          ],
          generalizing_en:
            'A decision under uncertainty is judged by the reasoning behind it, not by outcome alone. Pivot, persevere and stop are all valid — dressing an assumption as a decision is not.',
          generalizing_bg:
            'Решение при несигурност се оценява по аргументите зад него, а не само по резултата. Pivot, persevere и прекратяване са валидни — представянето на допускане за решение — не.',
          applying_en:
            'Add a review date to check the decision against new evidence.',
          applying_bg:
            'Добави дата за преглед, на която ще провериш решението спрямо новите доказателства.',
          teacherCheck_en:
            'Memo includes learnings, evidence on both sides, an explicit pivot / persevere / stop choice, 2-week actions and a review date.',
          teacherCheck_bg:
            'Меморандумът съдържа наученото, доказателства и в двете посоки, ясен избор pivot / persevere / прекратяване, 2-седмични действия и дата за преглед.',
          evidence_en: 'One-page decision memo.',
          evidence_bg: 'Едностраничен меморандум за решение.',
        },
      },
      {
        id: 'entr-06-t2',
        title_en: 'Deliver a 90-second honest pitch',
        title_bg: 'Направи 90-секунден честен pitch',
        kind: 'iteration',
        brief_en:
          "Prepare 90 seconds: who has the problem, how they handle it today, what your test supported, what you still do not know and what you are asking of the listener. Replace one unsupported promise with a concrete observation.",
        brief_bg:
          "Подготви 90 секунди: кой има проблема, как го решава сега, какво потвърди тестът, какво още не знаеш и какво искаш от слушателя. Замени едно неподкрепено обещание с конкретно наблюдение.",
        cefe: {
          action_en:
            'Prepare a 90-second spoken pitch: problem, who has it, evidence you gathered, current solution, what you learned, what you are asking for. Time it. Record it once (audio or video for yourself only) or deliver it in front of a peer. No public posting.',
          action_bg:
            'Подготви 90-секунден изговорен pitch: проблем, кой го има, събрани доказателства, текущо решение, какво научи, какво искаш. Засичай времето. Запиши го веднъж (аудио или видео само за себе си) или го представи пред съученик. Без публикуване.',
          visibleResult_en:
            'A short pitch outline plus a 90-second delivery and one line of peer feedback. This is an evidence-based decision to keep, adjust or pivot the story.',
          visibleResult_bg:
            'Кратка структура на pitch плюс 90-секундно изпълнение и един ред обратна връзка от съученик. Това е аргументирано решение дали да запазиш, коригираш или направиш pivot на историята.',
          processingQuestions_en: [
            'Which sentence in your pitch is not backed by evidence?',
            'Where were you tempted to overstate — and what kept you honest?',
            'What did the listener understand differently than you intended?',
          ],
          processingQuestions_bg: [
            'Кое изречение в pitch-а не е подкрепено с доказателство?',
            'Къде беше изкушен(а) да преувеличиш — и какво те задържа честен(а)?',
            'Какво разбра слушателят различно от това, което имаше предвид?',
          ],
          generalizing_en:
            'A pitch is a compressed honest story. Its job is to earn attention and feedback, not to sell a fantasy.',
          generalizing_bg:
            'Pitch е компактна честна история. Задачата му е да спечели внимание и обратна връзка, не да продаде фантазия.',
          applying_en:
            'Deliver version 2 after one round of feedback, changing at most 3 things.',
          applying_bg:
            'Представи версия 2 след един кръг обратна връзка, като промениш най-много 3 неща.',
          teacherCheck_en:
            'Outline present; delivery close to 90 seconds; at least one honest weakness named; no unsupported claims of traction; no public posting required.',
          teacherCheck_bg:
            'Структурата присъства; изпълнението е около 90 секунди; посочена е поне една честна слабост; няма недоказани твърдения за трактион; не се изисква публикуване.',
          evidence_en: 'Pitch outline + 90-second delivery + 1 line of feedback.',
          evidence_bg: 'Структура на pitch + 90-секундно изпълнение + 1 ред обратна връзка.',
        },
      },
    ],
    caseConnection: {
      caseId: 'small-business',
      reviewStatus: 'needs_content_review',
      note_en: 'Use to compare small-business decisions vs Startup decisions under uncertainty.',
      note_bg: 'Използвай, за да сравниш решения в малък бизнес спрямо решения в Startup при несигурност.',
    },
    kikiQuestions: [
      { en: 'What evidence supports your decision — and what evidence contradicts it?', bg: 'Кои доказателства подкрепят твоето решение — и кои му противоречат?' },
      { en: 'Are you pivoting because of learning or because of fear?', bg: 'Правиш ли pivot заради наученото или заради страх?' },
      { en: 'What would you change in version 2 of your pitch?', bg: 'Какво би променил(а) във версия 2 на твоя pitch?' },
      { en: 'What is still unknown, and how will you learn it before the next decision?', bg: 'Какво все още не знаеш и как ще го научиш преди следващото решение?' },
      { en: 'If someone challenged your strongest claim, could you defend it with data?', bg: 'Ако някой оспори най-силното ти твърдение, можеш ли да го защитиш с данни?' },
    ],
    evidenceOfSkill: ["Решение, свързано с резултата","Кратко представяне без недоказани обещания"],
    evidenceOfSkill_en: ["A decision tied to the result","A short pitch without unsupported promises"],
    reflectionPrompt: {
      en: "Which number or observation tipped your decision?",
      bg: "Кое число или наблюдение наклони решението ти?",
    },
    improvementPrompt: {
      en: "Which sentence in your pitch is more confident than the evidence allows?",
      bg: "Кое изречение в представянето ти е твърде уверено спрямо доказателствата?",
    },
  },
];

/**
 * Batch 2 — Innovation & Digital Innovation theme.
 * All modules are drafts (`needs_review`). Standard English terms
 * (platform, ecosystem, network effects, MVP, KPI, prototype, iteration,
 * case study, product/service/process/business model/digital innovation)
 * are kept as-is where they read more clearly than a forced translation.
 */
export const INNOVATION_MODULES: PracticeFirstModule[] = [
  {
    id: 'inno-01-idea-invention-innovation',
    themeId: 'innovation',
    title_en: 'Idea, invention and innovation',
    title_bg: 'Идея, изобретение и иновация',
    status: 'needs_review',
    theoryBlock_en:
      "“Replace the paper list with online booking” is an idea. A working new mechanism for assigning slots may be an invention. When an organisation puts the solution into use and changes how people actually book, you can call it an innovation. It need not be a world first: it must be new or significantly improved in its context and implemented.",
    theoryBlock_bg:
      "„Да има електронно записване вместо лист“ е идея. Работещ нов механизъм за разпределяне на часове може да е изобретение. Когато организацията въведе решението и то промени как хората действително се записват, вече можеш да говориш за иновация. Иновацията не е задължително световна новост: важно е решението да е ново или значително подобрено за случая и да е приложено.",
    practiceRatio: R,
    keyConcepts: ['Idea', 'Invention', 'Innovation', 'Adoption', 'Value in use'],
    dictionaryConcepts: ['Innovation', 'Invention', 'Adoption', 'Value creation'],
    practiceTasks: [
      {
        id: 'inno-01-t1',
        title_en: 'Sort 6 examples into idea, invention or innovation',
        title_bg: 'Подреди 6 примера като идея, изобретение или иновация',
        kind: 'comparison',
        brief_en:
          "Choose six familiar examples. Classify each as an idea, invention or implemented innovation. In one line state what supports your choice: a proposal, a working mechanism or evidence of actual use.",
        brief_bg:
          "Избери шест познати примера. Определи за всеки дали е идея, изобретение или приложена иновация. В един ред напиши какво подкрепя избора: намерение, работещ механизъм или данни за реална употреба.",
      },
      {
        id: 'inno-01-t2',
        title_en: 'Find one invention that never became an innovation',
        title_bg: 'Намери едно изобретение, което не е станало иновация',
        kind: 'information_search',
        brief_en:
          "Find an invention for which you cannot find evidence of use in the context you chose. Record the source and two possible reasons. Do not present missing information as proof.",
        brief_bg:
          "Намери едно изобретение, за което не откриваш данни за реално приложение в разглеждания контекст. Запиши източника и две възможни причини. Не представяй липсата на информация като доказателство.",
      },
    ],
    informationSearchTask: {
      prompt_en: 'Find one recent innovation (2023–2026) and one older one. For each: who uses it and what measurably improved.',
      prompt_bg: 'Намери една скорошна иновация (2023–2026) и една по-стара. За всяка: кой я използва и какво измеримо се подобри.',
    },
    caseConnection: {
      caseId: 'chatgpt-ai-business-model',
      reviewStatus: 'needs_content_review',
      note_en: 'Separate the invention (LLM) from the innovation (a product used by millions).',
      note_bg: 'Отдели изобретението (LLM) от иновацията (продукт, използван от милиони).',
    },
    kikiQuestions: [
      { en: 'What is new here: the idea, the invention, or the way it reaches people?', bg: 'Какво е новото: идеята, изобретението или начинът, по който стига до хората?' },
      { en: 'For whom does this create value, and how do you know?', bg: 'За кого създава стойност това и откъде знаеш?' },
      { en: 'What had to be true for this invention to become an innovation?', bg: 'Какво трябваше да е вярно, за да стане това изобретение иновация?' },
      { en: 'What evidence shows real adoption, not just interest?', bg: 'Какво доказателство показва реално приемане, а не само интерес?' },
    ],
    evidenceOfSkill: ["Класификация с основание","Разлика между прототип и реална употреба"],
    evidenceOfSkill_en: ["Classification with reasoning","Distinction between prototype and actual use"],
    reflectionPrompt: {
      en: "What shows that the proposal was put into use rather than just demonstrated?",
      bg: "Какво доказва, че предложението е въведено, а не само демонстрирано?",
    },
    improvementPrompt: {
      en: "What observation would distinguish first use from a lasting change?",
      bg: "Кое наблюдение би ти помогнало да разграничиш първа употреба от трайна промяна?",
    },
  },

  {
    id: 'inno-02-types-of-innovation',
    themeId: 'innovation',
    title_en: 'Types of innovation',
    title_bg: 'Видове иновации',
    status: 'needs_review',
    theoryBlock_en:
      "A clinic might offer remote appointments or improve how patients are routed on site. Either may reduce waiting, but the changes are different. To classify an innovation, ask what changed: the product, the service, the way work is done or the way the business delivers value and earns revenue. Digital describes the role of technology; it does not replace these categories.",
    theoryBlock_bg:
      "Клиника може да предложи нова услуга за дистанционен преглед или да подобри реда, по който насочва пациентите на място. И в двата случая чакането може да намалее, но промяната е различна. За да определиш вида на иновацията, питай какво е ново: продуктът, услугата, начинът на работа или начинът, по който бизнесът създава стойност и получава приходи. Дигиталното описва ролята на технологията, не замества тези категории.",
    practiceRatio: R,
    keyConcepts: [
      'Product innovation',
      'Service innovation',
      'Process innovation',
      'Business model innovation',
      'Digital innovation',
    ],
    dictionaryConcepts: [
      'Product innovation',
      'Service innovation',
      'Process innovation',
      'Business model innovation',
      'Digital innovation',
    ],
    practiceTasks: [
      {
        id: 'inno-02-t1',
        title_en: 'Classify 5 real examples by type',
        title_bg: 'Класифицирай 5 реални примера по вид',
        kind: 'analysis',
        brief_en:
          "Look at five companies or public services. For each, identify what changed, for whom and what category it fits. If there are two types of innovation, say which change leads.",
        brief_bg:
          "Разгледай пет компании или обществени услуги. За всяка посочи какво се е променило, за кого и в коя категория попада. Ако има два вида иновация, обясни коя промяна е водеща.",
      },
      {
        id: 'inno-02-t2',
        title_en: 'Same problem, two types of innovation',
        title_bg: 'Един и същ проблем, два вида иновация',
        kind: 'comparison',
        brief_en:
          "Pick one problem. Propose a product or service change and, separately, a process or business-model change. Compare who benefits and how you would measure it.",
        brief_bg:
          "Избери един проблем. Предложи промяна на продукта или услугата и отделно промяна на процеса или бизнес модела. Сравни кой получава полза и как ще я измериш.",
      },
    ],
    caseConnection: {
      caseId: 'digital-platform',
      reviewStatus: 'needs_content_review',
      note_en: 'Digital platforms usually combine service, process and business model innovation.',
      note_bg: 'Дигиталните платформи обикновено комбинират service, process и business model innovation.',
    },
    kikiQuestions: [
      { en: 'Which type of innovation is doing the real work here?', bg: 'Кой вид иновация върши реалната работа тук?' },
      { en: 'What would change if you removed the digital part?', bg: 'Какво би се променило, ако махнеш дигиталната част?' },
      { en: 'Who benefits from each type, and who does not?', bg: 'Кой печели от всеки вид и кой не?' },
      { en: 'Which process had to change behind the scenes for this to work?', bg: 'Кой процес трябваше да се промени зад кулисите, за да работи това?' },
    ],
    evidenceOfSkill: ["Примери, обосновани по вид","Две решения за един проблем"],
    evidenceOfSkill_en: ["Examples classified with justification","Two solutions to one problem"],
    reflectionPrompt: {
      en: "If the solution fits two types, which change creates the main benefit?",
      bg: "Ако решението попада в два вида, коя промяна носи основната полза?",
    },
    improvementPrompt: {
      en: "How could you solve the same problem without adding software?",
      bg: "Как може да решиш същия проблем без допълнителен софтуер?",
    },
  },

  {
    id: 'inno-03-improvement-and-managed-process',
    themeId: 'innovation',
    title_en: 'Innovation as improvement and a managed process',
    title_bg: 'Иновацията като подобрение и управляван процес',
    status: 'needs_review',
    theoryBlock_en:
      "If orders are late, do not start with a new tool. Follow one order from request to handover and mark where it waits or goes back for correction. Choose one change, an owner and a trial period. Compare time, errors or access before and after under similar conditions. Saving time in one place does not help if it simply shifts the queue elsewhere.",
    theoryBlock_bg:
      "Ако поръчките се бавят, не започвай с нов инструмент. Проследи една поръчка от заявката до предаването ѝ и отбележи къде чака или се връща за поправка. Избери една промяна, отговорник и срок за проба. Сравни времето, грешките или достъпа преди и след нея при сходни условия. Спестяването на време на едно място няма стойност, ако просто мести чакането другаде.",
    practiceRatio: R,
    keyConcepts: ['Improvement', 'Process understanding', 'Implementation', 'Managed change'],
    dictionaryConcepts: ['Process innovation', 'Continuous improvement', 'Implementation'],
    practiceTasks: [
      {
        id: 'inno-03-t1',
        title_en: 'Map a process before and after',
        title_bg: 'Опиши процес преди и след',
        kind: 'analysis',
        brief_en:
          "Map one process from start to finish. Mark where people wait, make mistakes or go back a step. Rewrite only the steps your change affects and name the expected benefit.",
        brief_bg:
          "Опиши един процес от началото до края. Отбележи къде хората чакат, грешат или се връщат назад. Пренапиши само стъпките, които една избрана промяна засяга; назови очакваната полза.",
      },
      {
        id: 'inno-03-t2',
        title_en: 'Plan the implementation',
        title_bg: 'Планирай внедряването',
        kind: 'decision',
        brief_en:
          "State who will introduce the change, with what resources and by when. Record the starting measure, the target result and when you will compare them.",
        brief_bg:
          "Определи кой ще въведе промяната, с какви ресурси и до кога. Запиши началното измерване, очаквания резултат и кога ще сравниш двете.",
      },
      {
        id: 'inno-03-t3',
        title_en: 'Identify what could fail',
        title_bg: 'Опиши какво може да се провали',
        kind: 'fact_vs_assumption',
        brief_en:
          "Describe three ways the change could fail. For each, say whether you have an observation or only an assumption, and how you would spot it in time.",
        brief_bg:
          "Опиши три начина промяната да не сработи. Към всеки напиши дали имаш наблюдение или само допускане и как ще забележиш проблема навреме.",
      },
    ],
    caseConnection: {
      caseId: 'small-business',
      reviewStatus: 'needs_content_review',
      note_en: 'Small businesses show clearly how process changes affect daily operations.',
      note_bg: 'Малкият бизнес показва ясно как промените в процеса влияят на ежедневната работа.',
    },
    kikiQuestions: [
      { en: 'What exactly is being improved: value, efficiency, experience or access?', bg: 'Какво точно се подобрява: стойност, ефективност, преживяване или достъп?' },
      { en: 'Which process must change for this improvement to hold in real use?', bg: 'Кой процес трябва да се промени, за да се задържи подобрението при реална употреба?' },
      { en: 'What could fail during implementation, and who notices first?', bg: 'Какво може да се провали при внедряването и кой ще забележи първи?' },
      { en: 'How will you know it worked, and with what evidence?', bg: 'Как ще разбереш, че е сработило, и с какво доказателство?' },
      { en: 'What would you leave unchanged, and why?', bg: 'Какво не би променил(а) и защо?' },
    ],
    evidenceOfSkill: ["Описание на процеса преди и след","План, измерване и проверка на риск"],
    evidenceOfSkill_en: ["A process map before and after","A plan, a measure and a risk check"],
    reflectionPrompt: {
      en: "Which step actually slows the process, and how can you tell?",
      bg: "Коя стъпка наистина забавя процеса и по какво го разбираш?",
    },
    improvementPrompt: {
      en: "What unwanted effect will you watch for while testing the improvement?",
      bg: "Кой нежелан ефект ще следиш, докато тестваш подобрението?",
    },
  },

  {
    id: 'inno-04-platforms-ecosystems-network-effects',
    themeId: 'innovation',
    title_en: 'Platforms, ecosystems and network effects',
    title_bg: 'Платформи, екосистеми и network effects',
    status: 'needs_review',
    theoryBlock_en:
      "A website selling its own stock is not necessarily a platform. A platform organises an interaction, for example between independent sellers and buyers. A network effect exists when other people’s participation changes the value: more relevant sellers add choice, but more irrelevant listings get in the way. The ecosystem includes payments, delivery and the rules that help a transaction happen.",
    theoryBlock_bg:
      "Сайт, който продава собствени стоки, не е непременно платформа. Платформата организира взаимодействие, например между независими продавачи и купувачи. За network effects говорим, когато участието на други хора променя ползата: повече подходящи продавачи дават избор, но повече неподходящи обяви пречат. Екосистемата включва и плащанията, доставките и правилата, без които сделката може да не се случи.",
    practiceRatio: R,
    keyConcepts: ['Platform', 'Ecosystem', 'Network effects', 'Two-sided market'],
    dictionaryConcepts: ['Platform', 'Ecosystem', 'Network effects'],
    practiceTasks: [
      {
        id: 'inno-04-t1',
        title_en: 'Map one platform and its two sides',
        title_bg: 'Опиши една платформа и двете ѝ страни',
        kind: 'analysis',
        brief_en:
          "Choose one platform. Describe two groups it connects and one typical transaction or interaction. For each group, state what it gets and what it contributes.",
        brief_bg:
          "Избери една платформа. Опиши две групи, които тя свързва, и една типична сделка или взаимодействие. За всяка група посочи какво получава и какъв принос прави.",
      },
      {
        id: 'inno-04-t2',
        title_en: 'Identify possible network effects',
        title_bg: 'Опиши възможните network effects',
        kind: 'analysis',
        brief_en:
          "For the same platform, give an example of when more participants help and when they get in the way. Explain whether the change comes from the same side or the other side and how you would measure it.",
        brief_bg:
          "За същата платформа дай пример кога повече участници помагат и кога пречат. Обясни дали промяната идва от същата или от другата страна и как би я измерил.",
      },
      {
        id: 'inno-04-t3',
        title_en: 'Sketch its ecosystem',
        title_bg: 'Скицирай нейната екосистема',
        kind: 'analysis',
        brief_en:
          "Map three outside participants, services or rules the interaction depends on. For each, describe what gets harder if it is missing.",
        brief_bg:
          "Нанеси три външни участника, услуги или правила, нужни за взаимодействието. За всяко опиши коя стъпка се затруднява, ако липсва.",
      },
    ],
    caseConnection: {
      caseId: 'digital-platform',
      reviewStatus: 'needs_content_review',
    },
    kikiQuestions: [
      { en: 'Which side of the platform is harder to attract, and why?', bg: 'Коя страна на платформата е по-трудна за привличане и защо?' },
      { en: 'What value does each side get on day one, before scale?', bg: 'Каква стойност получава всяка страна на ден 1, преди мащаб?' },
      { en: 'Where do network effects work against the platform?', bg: 'Къде network effects работят срещу платформата?' },
      { en: 'Which part of the ecosystem is the biggest single point of failure?', bg: 'Коя част от екосистемата е най-голямата единична точка на провал?' },
    ],
    evidenceOfSkill: ["Карта на участници и взаимодействие","Пример за полезен или отрицателен мрежов ефект"],
    evidenceOfSkill_en: ["A map of participants and an interaction","An example of a positive or negative network effect"],
    reflectionPrompt: {
      en: "Which interaction becomes more useful, and for which side?",
      bg: "Кое взаимодействие става по-полезно и за коя страна?",
    },
    improvementPrompt: {
      en: "What number would show that more participants actually make a transaction easier?",
      bg: "Кое число би ти показало, че повече участници действително улесняват сделката?",
    },
  },

  {
    id: 'inno-05-sports-innovation-applied',
    themeId: 'innovation',
    title_en: 'Sports innovation as an applied case area',
    title_bg: 'Спортни иновации като приложен казус',
    status: 'needs_review',
    theoryBlock_en:
      "Imagine a coach spending half an hour after practice collecting feedback from three places. Before proposing an app, find out which decisions are delayed and whose work would change. You can try one simpler record with fictional data. Measure how many complete records arrive on time. Do not collect health or other sensitive information for the exercise.",
    theoryBlock_bg:
      "Представи си, че след тренировка треньорът отделя половин час да събира обратна връзка от три места. Преди да предлагаш ново приложение, разбери кои решения се бавят заради това и чия работа ще се промени. Може да тестваш един опростен запис с измислени данни. Измери колко пълни записа стигат навреме. Не събирай здравни или други чувствителни данни за упражнението.",
    practiceRatio: R,
    keyConcepts: [
      'Training process',
      'Athlete data',
      'Wellbeing',
      'Fan experience',
      'Club management',
      'Performance tracking',
    ],
    dictionaryConcepts: ['Sports innovation', 'Performance data', 'Fan experience'],
    practiceTasks: [
      {
        id: 'inno-05-t1',
        title_en: 'Pick a user and a job to be improved',
        title_bg: 'Избери потребител и задача, която да се подобри',
        kind: 'decision',
        brief_en:
          "Choose one person or role in sport: athlete, coach, spectator or club organiser. Describe a specific task and when the difficulty occurs before proposing a solution.",
        brief_bg:
          "Избери един човек или роля в спорта: спортист, треньор, зрител или клубен организатор. Опиши конкретна задача и кога възниква затруднението, без да предлагаш решение още.",
      },
      {
        id: 'inno-05-t2',
        title_en: 'Design a small sports innovation concept',
        title_bg: 'Създай малък концепт за спортна иновация',
        kind: 'mvp_definition',
        brief_en:
          "Propose one small change for the same person. In a paragraph explain how it works, what type of innovation it would be if implemented and what benefit you expect. Use fictional data.",
        brief_bg:
          "Предложи една малка промяна за същия човек. В абзац опиши как работи, какъв тип иновация би била при внедряване и каква полза очакваш. Използвай измислени данни.",
      },
      {
        id: 'inno-05-t3',
        title_en: 'Define one performance metric',
        title_bg: 'Дефинирай един показател за представяне',
        kind: 'experiment_design',
        brief_en:
          "Choose one measure of benefit. State what you will count, against what baseline and over what period. Explain why the measure matters to your chosen user.",
        brief_bg:
          "Избери един показател за ползата. Напиши какво ще броиш, на каква база и за какъв период. Посочи защо показателят е важен за избрания потребител.",
      },
    ],
    caseConnection: {
      caseId: 'sports-innovation',
      reviewStatus: 'needs_content_review',
      note_en: 'Anchor case for this module.',
      note_bg: 'Основен казус за този модул.',
    },
    kikiQuestions: [
      { en: 'Whose work does the concept improve, and how would that person measure it?', bg: 'Чия работа подобрява концептът и как този човек би я измерил?' },
      { en: 'Is the change in the product, the process, the data or the business model?', bg: 'Промяната в продукта ли е, в процеса, в данните или в бизнес модела?' },
      { en: 'What would you need to observe at a training or a match to test this?', bg: 'Какво би трябвало да наблюдаваш на тренировка или мач, за да провериш това?' },
      { en: 'What could go wrong for the athlete, the coach or the fan?', bg: 'Какво може да се обърка за спортиста, треньора или фена?' },
      { en: 'Which KPI can you defend as honest?', bg: 'Кой KPI можеш да защитиш като честен?' },
    ],
    evidenceOfSkill: ["Задача на конкретен потребител","Идея за тест с подходящ показател"],
    evidenceOfSkill_en: ["A task for a specific user","A test idea and a suitable measure"],
    reflectionPrompt: {
      en: "Does the solution help the athlete, the coach or the club? What shows it?",
      bg: "Решението помага ли на спортиста, треньора или на клуба? По какво личи?",
    },
    improvementPrompt: {
      en: "How will you test the main benefit without using personal data?",
      bg: "Как ще тестваш основната полза, без да използваш лични данни?",
    },
  },

  {
    id: 'inno-06-measuring-communicating-improving',
    themeId: 'innovation',
    title_en: 'Measuring, communicating and improving innovation',
    title_bg: 'Измерване, комуникиране и подобряване на иновации',
    status: 'needs_review',
    theoryBlock_en:
      "“We process requests faster” does not say enough. Record the starting processing time, period and number of requests. Check those again after the change. Track errors as well, because faster is not necessarily better. When reporting, state what changed, for whom and what you cannot conclude yet. The next version should respond to a specific observation.",
    theoryBlock_bg:
      "„Обработваме заявките по-бързо“ не казва достатъчно. Запиши началното време за обработка, периода и броя заявки. После провери същото след промяната. Следи и грешките, защото по-бързото не е непременно по-добро. Когато обясняваш резултата, посочи какво се промени, за кого и кое още не можеш да заключиш. Следващата версия трябва да отговаря на конкретно наблюдение.",
    practiceRatio: R,
    keyConcepts: ['KPI', 'Baseline', 'Evidence of impact', 'Iteration'],
    dictionaryConcepts: ['KPI', 'Baseline', 'Iteration', 'Impact measurement'],
    practiceTasks: [
      {
        id: 'inno-06-t1',
        title_en: 'Define baseline and target',
        title_bg: 'Дефинирай базова стойност и цел',
        kind: 'experiment_design',
        brief_en:
          "Choose a change from an earlier lesson. Record the current outcome, how it was measured and what value you are aiming for. Label any example data as such.",
        brief_bg:
          "Избери промяна от предходен урок. Запиши как изглежда резултатът днес, как е измерен и към каква стойност се стремиш. Ако мериш на примерни данни, отбележи го.",
      },
      {
        id: 'inno-06-t2',
        title_en: 'Choose 1–2 honest KPIs',
        title_bg: 'Избери 1–2 честни KPI',
        kind: 'decision',
        brief_en:
          "Choose one or two measures. Explain what you count and why it shows benefit rather than mere activity. Add one check for an unwanted effect.",
        brief_bg:
          "Избери един или два показателя. Обясни какво броиш и защо показва полза, а не само повече активност. Добави една проверка за нежелан ефект.",
      },
      {
        id: 'inno-06-t3',
        title_en: 'Write a 6-line internal update',
        title_bg: 'Напиши 6-редов вътрешен ъпдейт',
        kind: 'reflection',
        brief_en:
          "In six lines, tell a colleague what changed, for whom, how you measured it, what you found, what remains unclear and what comes next.",
        brief_bg:
          "В шест реда съобщи на колега какво се промени, за кого, как го измери, какъв резултат получи, какво остава неясно и какво следва.",
      },
      {
        id: 'inno-06-t4',
        title_en: 'Design version 2',
        title_bg: 'Опиши версия 2',
        kind: 'iteration',
        brief_en:
          "Propose two changes for the next version. Link each to a specific observation and say how you would test whether the next version is more useful.",
        brief_bg:
          "Предложи две промени за следващата версия. Свържи всяка с конкретно наблюдение и кажи как ще провериш дали новата версия е по-полезна.",
      },
    ],
    caseConnection: {
      caseId: 'school-youth-environment',
      reviewStatus: 'needs_content_review',
      note_en: 'A small, familiar context to practise honest measurement.',
      note_bg: 'Малък познат контекст за упражняване на честно измерване.',
    },
    kikiQuestions: [
      { en: 'What is the honest evidence that this innovation worked?', bg: 'Кое е честното доказателство, че тази иновация е сработила?' },
      { en: 'Which KPI could be gamed without creating real value?', bg: 'Кой KPI би могъл да бъде манипулиран, без да се създаде реална стойност?' },
      { en: 'Who needs to understand this update, and what would confuse them?', bg: 'Кой трябва да разбере този ъпдейт и какво би го объркало?' },
      { en: 'What in version 1 would you not repeat?', bg: 'Какво от версия 1 не би повторил(а)?' },
      { en: 'What would you improve in version 2, and what evidence supports that?', bg: 'Какво би подобрил(а) във версия 2 и какво доказателство подкрепя това?' },
    ],
    evidenceOfSkill: ["Начално измерване и цел","Следваща версия, свързана с резултат"],
    evidenceOfSkill_en: ["A baseline and target","A next version tied to a result"],
    reflectionPrompt: {
      en: "Which measure shows a user benefit, and which only shows more activity?",
      bg: "Кое измерване показва полза за потребителя и кое само по-голяма активност?",
    },
    improvementPrompt: {
      en: "If there is not enough evidence, what will you measure the same way once more?",
      bg: "Ако данните не стигат за извод, какво ще измериш по същия начин още веднъж?",
    },
  },
];

/**
 * Batch 3 — Digital Marketing (Marketing theme).
 * V1A seeds first two modules. Drafts only (`needs_review`).
 */
export const MARKETING_MODULES: PracticeFirstModule[] = [
  {
    id: 'mkt-01-brand-foundations-2026',
    themeId: 'marketing',
    title_en: 'Brand foundations 2026',
    title_bg: 'Основи на бранда 2026',
    status: 'needs_review',
    theoryBlock_en:
      "A logo makes you recognisable. A brand is what people expect from you and why they trust you. For a small repair shop, “a clear price before work starts” is a promise; a price board and an actual written quote are evidence. Start with why you exist, how you work and what you sell. Then check whether your tone and visual identity support the same promise.",
    theoryBlock_bg:
      "Логото ти помага да бъдеш разпознат. Брандът е това, което хората очакват от теб и за което имат причина да ти вярват. За малък сервиз „ясна цена преди ремонта“ е обещание; снимка на табела с цени и реална оферта са доказателства. Започни с причината да съществуваш, начина, по който работиш, и това, което продаваш. После виж дали тонът и визията подкрепят същото обещание.",
    practiceRatio: R,
    keyConcepts: ['Brand promise', 'Why/How/What', 'Tone of voice', 'Positioning', 'AI-assisted content'],
    dictionaryConcepts: [
      'Brand',
      'Brand Promise',
      'Brand Identity',
      'Tone of Voice',
      'Slogan',
      'Key Message',
      'Target Audience',
      'Positioning',
      'AI-assisted Content',
      'Human Oversight',
    ],
    practiceTasks: [
      {
        id: 'mkt-01-t1',
        title_en: 'Brand DNA Card',
        title_bg: 'Карта на бранда (Brand DNA)',
        kind: 'decision',
        brief_en:
          "Make a one-page brand card without AI. Include its name, why it exists, how it works, what it offers, to whom, what it promises and how it sounds. Write three key messages, one slogan and three words you do not want it to sound like.",
        brief_bg:
          "Направи едностранична карта на бранда без AI. Включи име, защо съществува, как работи, какво и на кого предлага, какво обещава и как звучи. Запиши три ключови послания, един слоган и три думи, с които не искаш да звучи.",
        cefe: {
          action_en:
            'Fill in a Brand DNA Card for one chosen brand. All fields must be written by you (AI is not used here). Keep it on one page.',
          action_bg:
            'Попълни Карта на бранда за един избран бранд. Всички полета се пишат от теб (без AI на тази стъпка). Помести се на една страница.',
          visibleResult_en:
            'A completed one-page Brand DNA Card with all fields filled in: name, Why/How/What, audience, promise, tone, 3 key messages, slogan, 3 forbidden tones.',
          visibleResult_bg:
            'Готова едностранична Карта на бранда с всички попълнени полета: име, Защо/Как/Какво, аудитория, обещание, тон, 3 ключови послания, слоган, 3 забранени тона.',
          processingQuestions_en: [
            'Which field is clear and which sounds generic?',
            'Would your audience understand the promise in 5 seconds?',
            'Which key message could confuse a first-time viewer?',
          ],
          processingQuestions_bg: [
            'Кое поле е ясно и кое звучи общо?',
            'Аудиторията би ли разбрала обещанието за 5 секунди?',
            'Кое ключово послание може да обърка човек, който вижда бранда за първи път?',
          ],
          generalizing_en:
            'A brand gives people a reason to remember and trust the product. Vague promises produce vague trust.',
          generalizing_bg:
            'Брандът дава на хората причина да запомнят и да се доверят. Размитите обещания раждат размито доверие.',
          applying_en:
            'Rewrite one weak key message into a sharper one, using concrete words about who the audience is and what they get.',
          applying_bg:
            'Пренапиши едно слабо ключово послание в по-ясно — с конкретни думи за кого е аудиторията и какво получава.',
          teacherCheck_en:
            'Card fits on one page, all fields are filled, promise names a specific audience and a concrete benefit, 3 forbidden tones are listed.',
          teacherCheck_bg:
            'Картата е на една страница, всички полета са попълнени, обещанието посочва конкретна аудитория и конкретна полза, изброени са 3 забранени тона.',
          evidence_en: 'One-page Brand DNA Card.',
          evidence_bg: 'Едностранична Карта на бранда.',
        },
      },
      {
        id: 'mkt-01-t2',
        title_en: 'AI-assisted brand draft — before / after',
        title_bg: 'Чернова на бранд с AI — преди / след',
        kind: 'iteration',
        brief_en:
          "Ask AI for three name or slogan options without providing personal data. Put the drafts next to your own edits. Explain why the most generic suggestion is unhelpful and which one you might use after revising it.",
        brief_bg:
          "Поискай от AI три варианта за име или слоган, без да даваш лични данни. Запиши предложенията до собствените си редакции. Обясни защо най-общото предложение не помага и кое би използвал след промяна.",
        cefe: {
          action_en:
            'Generate 3 AI options for the brand name or slogan. In a two-column sheet write "AI draft" on the left and your "Human-edited version" on the right for each option.',
          action_bg:
            'Генерирай с AI 3 варианта за име или слоган на бранда. Направи таблица с 2 колони: „AI чернова“ вляво и „Редакция от мен“ вдясно за всеки от вариантите.',
          visibleResult_en:
            'A before/after sheet with 3 AI drafts, 3 edited versions, 1 short note per option on what changed and why.',
          visibleResult_bg:
            'Лист „преди / след“ с 3 AI чернови, 3 редактирани версии и по 1 кратка бележка какво е променено и защо.',
          processingQuestions_en: [
            'Which AI suggestion sounded empty or exaggerated?',
            'Which suggestion was most useful and why?',
            'What did you keep as your own responsibility, not the tool’s?',
          ],
          processingQuestions_bg: [
            'Кое AI предложение звучеше празно или преувеличено?',
            'Кое беше най-полезно и защо?',
            'Кое остана твоя отговорност, а не на инструмента?',
          ],
          generalizing_en:
            'AI can support variation and speed, but brand judgment — who we are, what we promise, how we sound — belongs to the marketer.',
          generalizing_bg:
            'AI подпомага вариацията и скоростта, но преценката за бранда — кои сме, какво обещаваме, как звучим — остава при маркетолога.',
          applying_en:
            'Choose one final version of the name or slogan and write 2 sentences explaining why it fits the audience in the Brand DNA Card.',
          applying_bg:
            'Избери една финална версия на името или слогана и напиши 2 изречения защо пасва на аудиторията от Картата на бранда.',
          teacherCheck_en:
            'Sheet shows 3 clearly separated AI drafts and human-edited versions, one reasoned final choice, and no invented facts.',
          teacherCheck_bg:
            'Листът показва 3 ясно разделени AI чернови и редактирани версии, един аргументиран финален избор и няма измислени факти.',
          evidence_en: 'Before/after sheet + final choice note.',
          evidence_bg: 'Лист „преди / след“ и бележка за финалния избор.',
        },
      },
    ],
    kikiQuestions: [
      { en: 'What is your brand promising, in one sentence?', bg: 'Какво обещава брандът ти в едно изречение?' },
      { en: 'Would your audience understand it in 5 seconds?', bg: 'Аудиторията ти би ли го разбрала за 5 секунди?' },
      { en: 'Which part still sounds too generic?', bg: 'Коя част още звучи прекалено общо?' },
      { en: 'What did you change from the AI draft, and why?', bg: 'Какво промени спрямо AI черновата и защо?' },
      { en: 'What here should not be delegated to AI?', bg: 'Кое тук не бива да се делегира на AI?' },
    ],
    evidenceOfSkill: ["Карта на бранда","Запис на решенията преди и след AI редакция"],
    evidenceOfSkill_en: ["A brand card","A record of decisions before and after using AI"],
    reflectionPrompt: {
      en: "Which piece of evidence gives someone reason to believe your promise?",
      bg: "Кое доказателство от твоите материали дава причина човек да повярва на обещанието?",
    },
    improvementPrompt: {
      en: "How will you keep the same promise when you change format or channel?",
      bg: "Как ще запазиш обещанието, ако смениш формата или канала?",
    },
  },

  {
    id: 'mkt-02-content-strategy-and-creation',
    themeId: 'marketing',
    title_en: 'Content strategy and creation',
    title_bg: 'Стратегия и създаване на съдържание',
    status: 'needs_review',
    theoryBlock_en:
      "Before making a post, decide what it should do for the reader. One post can explain how to choose a size, another can show how quality was checked, and a third can help people order. These are different jobs; not every post needs all of them. Group your ideas by theme. In each format make the answer, the evidence and a useful next action easy to find.",
    theoryBlock_bg:
      "Преди да пускаш публикации, реши какво трябва да свърши всяка за читателя. Една публикация може да обясни как се избира размер, друга да покаже как е проверено качеството, трета да помогне за поръчка. Това са различни цели и няма смисъл да ги смесваш във всяка публикация. Групирай конкретните идеи по теми. Във всеки формат изведи отговора, доказателството и смисленото следващо действие.",
    practiceRatio: R,
    keyConcepts: ['Content goal', 'Hook / Value / Proof / CTA', 'Content pillars', 'Platform fit', 'AI-visible content'],
    dictionaryConcepts: [
      'Marketing Content',
      'Content Strategy',
      'Content Pillar',
      'Hook',
      'Call to Action',
      'Proof',
      'Carousel',
      'Short-form Video',
      'Educational Post',
      'Platform Fit',
      'Content Calendar',
    ],
    practiceTasks: [
      {
        id: 'mkt-02-t1',
        title_en: 'Content pillars for a student brand',
        title_bg: 'Content pillars за ученически бранд',
        kind: 'analysis',
        brief_en:
          "For your brand, propose four content themes: education, trust, product or service, and community or story. Write three ideas for each and state which question or need each answers.",
        brief_bg:
          "За избрания бранд предложи четири теми: обучение, доверие, продукт или услуга и общност или история. За всяка запиши три идеи и посочи на какъв въпрос или нужда отговаря всяка.",
        cefe: {
          action_en:
            'Build a simple 4-column table. In each column: pillar name, its goal, audience it serves, and 3 concrete content ideas that could actually be produced by one person.',
          action_bg:
            'Направи проста таблица с 4 колони. Във всяка: име на pillar, целта му, аудиторията, за която е, и 3 конкретни идеи за съдържание, които реалистично може да направи един човек.',
          visibleResult_en:
            'A one-page content pillar map: 4 pillars × 3 ideas, each idea named clearly enough that another student could recognise it.',
          visibleResult_bg:
            'Едностранична карта на pillars: 4 pillars × 3 идеи, всяка идея описана достатъчно ясно, че друг ученик да я разпознае.',
          processingQuestions_en: [
            'Which pillar is strongest and why?',
            'Which pillar is vague and needs a sharper goal?',
            'Which pillar actually builds trust vs. only entertains?',
          ],
          processingQuestions_bg: [
            'Кой pillar е най-силен и защо?',
            'Кой pillar е размит и има нужда от по-ясна цел?',
            'Кой pillar реално гради доверие, а не само забавлява?',
          ],
          generalizing_en:
            'Content strategy is not random posting. It organises messages around a small number of goals, so the audience recognises a pattern.',
          generalizing_bg:
            'Стратегията на съдържание не е случайно пускане на постове. Тя подрежда посланията около малък брой цели, за да разпознае аудиторията модел.',
          applying_en:
            'Improve one weak pillar: rewrite its goal and add one stronger, more specific content idea in its place.',
          applying_bg:
            'Подобри един слаб pillar: пренапиши целта му и добави една по-силна и по-конкретна идея за съдържание.',
          teacherCheck_en:
            'Map has 4 pillars, each with a stated goal, audience and 3 concrete ideas; at least one pillar has been rewritten in the applying step.',
          teacherCheck_bg:
            'Картата има 4 pillars, всеки с посочена цел, аудитория и 3 конкретни идеи; поне един pillar е пренаписан в стъпката „приложи“.',
          evidence_en: 'Content pillar map (one page).',
          evidence_bg: 'Едностранична карта на content pillars.',
        },
      },
      {
        id: 'mkt-02-t2',
        title_en: 'One message, three formats',
        title_bg: 'Едно послание, три формата',
        kind: 'iteration',
        brief_en:
          "Adapt one message into an Instagram carousel outline, a short TikTok video and a LinkedIn post. For each draft state how it opens, what the person learns, what proof they see and what they can do next.",
        brief_bg:
          "Адаптирай едно послание като план за Instagram карусел, кратко видео за TikTok и публикация за LinkedIn. За всяка чернова запиши как започва, какво научава човекът, какво доказателство вижда и какво може да направи после.",
        cefe: {
          action_en:
            'For each of the 3 formats, write: a 1-sentence hook, 2–3 lines of value, 1 line of proof (evidence, example, source or reasoning), and a specific CTA. No public posting is required.',
          action_bg:
            'За всеки от 3-те формата напиши: 1 изречение hook, 2–3 реда стойност, 1 ред proof (доказателство, пример, източник или логика) и конкретен call to action. Не се изисква публикуване.',
          visibleResult_en:
            'Three side-by-side drafts (carousel, short-video, educational post) with hook / value / proof / CTA visible for each.',
          visibleResult_bg:
            'Три чернови една до друга (carousel, short-video, образователен пост), с ясни hook / value / proof / CTA за всяка.',
          processingQuestions_en: [
            'What changed between formats — tone, length, hook?',
            'What stayed the same — the core message and the promise?',
            'Which claim in your drafts still needs real proof?',
          ],
          processingQuestions_bg: [
            'Какво се промени между форматите — тон, дължина, hook?',
            'Какво остана същото — основното послание и обещанието?',
            'Кое твърдение в черновите ти още се нуждае от реален proof?',
          ],
          generalizing_en:
            'Good marketing adapts format and tone without losing the core message. Platform fit is a translation task, not a rewrite of the promise.',
          generalizing_bg:
            'Добрият маркетинг адаптира формата и тона, без да губи основното послание. Platform fit е задача по превод, не пренаписване на обещанието.',
          applying_en:
            'Choose the strongest of the 3 drafts and revise it once, tightening hook and CTA. Explain in 1–2 sentences why this platform fits the message.',
          applying_bg:
            'Избери най-силната от 3-те чернови и я редактирай веднъж, като изостриш hook и CTA. Обясни в 1–2 изречения защо тази платформа пасва на посланието.',
          teacherCheck_en:
            'Three drafts exist; each shows hook, value, proof and CTA; the chosen draft has a revised, tighter version and a short platform-fit note.',
          teacherCheck_bg:
            'Има 3 чернови; всяка показва hook, value, proof и CTA; избраната чернова има преработена, по-стегната версия и кратка бележка за platform fit.',
          evidence_en: 'Three format drafts + revised strongest draft + platform-fit note.',
          evidence_bg: 'Три чернови по формати + подобрената най-силна + бележка за platform fit.',
        },
      },
    ],
    kikiQuestions: [
      { en: 'What is the goal of this content?', bg: 'Каква е целта на това съдържание?' },
      { en: 'Who is it for, exactly?', bg: 'За кого точно е?' },
      { en: 'What should the audience understand or do after seeing it?', bg: 'Какво трябва аудиторията да разбере или да направи, след като го види?' },
      { en: 'Which claim in your draft needs real proof?', bg: 'Кое твърдение в черновата ти има нужда от реален proof?' },
      { en: 'What would you improve after honest feedback?', bg: 'Какво би подобрил(а) след честен feedback?' },
    ],
    evidenceOfSkill: ["Идеи, групирани по теми","Едно послание в три приложими формата"],
    evidenceOfSkill_en: ["Ideas grouped into content themes","One message in three usable formats"],
    reflectionPrompt: {
      en: "Which draft best answers an actual audience question?",
      bg: "Коя от черновите най-добре отговаря на реален въпрос на аудиторията?",
    },
    improvementPrompt: {
      en: "Remove one element that attracts attention but does not help the reader.",
      bg: "Махни един елемент, който привлича погледа, но не помага на читателя.",
    },
  },

  {
    id: 'mkt-03-channels-and-platform-logic',
    themeId: 'marketing',
    title_en: 'Channels and platform logic',
    title_bg: 'Канали и логика на платформите',
    status: 'needs_review',
    theoryBlock_en:
      "A channel is not a list of apps. It is a way for a particular person to receive a message when they have a reason to pay attention. For a local service, reaching nearby people may matter more than broad reach. For a professional question, people may expect detail and examples. Keep the promise but adapt the opening, format and proof. Check the platform’s current official guidance rather than assuming a format always works.",
    theoryBlock_bg:
      "Каналът не е списък с приложения. Той е начин конкретният човек да получи посланието ти в момент, в който има причина да го чуе. За местна услуга достъпът до хората наоколо може да е по-важен от голям обхват. За професионален въпрос аудиторията може да очаква подробности и примери. Запази обещанието, но адаптирай началото, формата и доказателството. Проверявай текущите правила в официалния източник, вместо да приемаш, че даден формат винаги работи.",
    practiceRatio: R,
    keyConcepts: ['Organic vs paid', 'Platform fit', 'Channel choice', 'Message adaptation', 'KPI per channel'],
    dictionaryConcepts: [
      'Marketing Channel',
      'Organic Channel',
      'Paid Channel',
      'Platform Fit',
      'Instagram Marketing',
      'TikTok Marketing',
      'LinkedIn Marketing',
      'Facebook Marketing',
      'Meta Ads',
      'Channel Strategy',
      'Audience Segment',
      'Campaign Objective',
      'Engagement',
      'Reach',
    ],
    practiceTasks: [
      {
        id: 'mkt-03-t1',
        title_en: 'Channel fit decision',
        title_bg: 'Решение за channel fit',
        kind: 'decision',
        brief_en:
          "Choose three channels from Instagram, TikTok, LinkedIn and Facebook. For each connect the audience, format, adapted message, evidence and metric. Name one action you would avoid there and explain why.",
        brief_bg:
          "Избери три канала от Instagram, TikTok, LinkedIn и Facebook. За всеки свържи аудитория, формат, адаптирано послание, доказателство и показател. Посочи по едно действие, което няма смисъл там, и защо.",
        cefe: {
          action_en:
            'Fill in a channel-fit table with 3 channels. Columns: channel, audience segment, objective, format, adapted message, proof / KPI, one thing you will not do there.',
          action_bg:
            'Попълни таблица за channel fit с 3 канала. Колони: канал, аудитория, цел, формат, адаптирано послание, proof / KPI, едно нещо, което няма да правиш там.',
          visibleResult_en:
            'A completed channel-fit table with 3 channels, one row per channel, every column filled.',
          visibleResult_bg:
            'Готова таблица за channel fit с 3 канала, по един ред на канал и всяка колона попълнена.',
          processingQuestions_en: [
            'Which channel is strongest for this brand and why?',
            'Which channel is popular but weak for this brand?',
            'Where did the message need the biggest adaptation?',
            'Which choice is based on evidence, and which is still assumption?',
          ],
          processingQuestions_bg: [
            'Кой канал е най-силен за този бранд и защо?',
            'Кой канал е популярен, но слаб за този бранд?',
            'Къде посланието имаше нужда от най-голяма адаптация?',
            'Кой избор е на база доказателство и кой все още е допускане?',
          ],
          generalizing_en:
            'A channel is a strategic choice, not a place to copy-paste content. The right channel is where audience, message, format and evidence line up.',
          generalizing_bg:
            'Каналът е стратегически избор, а не място за copy-paste на съдържание. Правилният канал е там, където аудитория, послание, формат и доказателства си пасват.',
          applying_en:
            'Remove one weak channel or rewrite the reason for choosing it. Add one stronger alternative or a better justification.',
          applying_bg:
            'Махни един слаб канал или пренапиши причината за избора му. Добави един по-силен алтернативен канал или по-добра обосновка.',
          teacherCheck_en:
            'Table has 3 channels; each row has audience, objective, format, adapted message, proof / KPI and a "do not do" note. At least one channel choice is challenged or improved.',
          teacherCheck_bg:
            'Таблицата има 3 канала; всеки ред включва аудитория, цел, формат, адаптирано послание, proof / KPI и бележка „няма да правя“. Поне един избор е преосмислен или подобрен.',
          evidence_en: 'Channel-fit decision table.',
          evidence_bg: 'Таблица за channel fit.',
        },
      },
      {
        id: 'mkt-03-t2',
        title_en: 'One core message, four platform adaptations',
        title_bg: 'Едно основно послание, четири адаптации по платформи',
        kind: 'iteration',
        brief_en:
          "Make four short versions of one message for Instagram, TikTok, LinkedIn and Facebook. For each describe format, opening, tone, proof, next action and risk. Keep them as drafts.",
        brief_bg:
          "Направи четири кратки версии на едно послание за Instagram, TikTok, LinkedIn и Facebook. За всяка опиши формата, началото, тона, доказателството, следващото действие и риск. Остави ги като чернови.",
        cefe: {
          action_en:
            'Write four platform-specific mini drafts side by side. For each: platform, format, hook, tone, proof, CTA and one risk or mistake to avoid.',
          action_bg:
            'Напиши четири мини чернови по платформи една до друга. За всяка: платформа, формат, hook, тон, proof, call to action и един риск или грешка, която да избегнеш.',
          visibleResult_en:
            'Four mini drafts (Instagram, TikTok, LinkedIn, Facebook / Meta), each with all fields visible.',
          visibleResult_bg:
            'Четири мини чернови (Instagram, TikTok, LinkedIn, Facebook / Meta), всяка с всички полета.',
          processingQuestions_en: [
            'What stayed consistent across all four platforms?',
            'What changed because of platform behaviour, not personal taste?',
            'Which draft sounds forced or fake?',
            'Which draft has the weakest proof?',
          ],
          processingQuestions_bg: [
            'Какво остана еднакво във всичките четири платформи?',
            'Какво се промени заради поведението на платформата, а не заради личен вкус?',
            'Коя чернова звучи изкуствено или фалшиво?',
            'Коя чернова има най-слаб proof?',
          ],
          generalizing_en:
            'Platform adaptation keeps the core promise stable while changing format, tone and evidence. Consistency is not sameness.',
          generalizing_bg:
            'Адаптацията по платформи запазва основното обещание, но променя формат, тон и доказателства. Последователността не означава еднаквост.',
          applying_en:
            'Choose the weakest platform draft and revise it once. Make the hook clearer and the proof stronger.',
          applying_bg:
            'Избери най-слабата чернова и я редактирай веднъж. Направи hook-а по-ясен и proof-а по-силен.',
          teacherCheck_en:
            'Four drafts exist, one per platform; each has hook, tone, proof, CTA and risk / mistake. One draft is revised after critique.',
          teacherCheck_bg:
            'Има четири чернови — по една на платформа; всяка с hook, тон, proof, CTA и риск / грешка. Една чернова е преработена след критика.',
          evidence_en: 'Four platform-adapted drafts and one revised draft.',
          evidence_bg: 'Четири адаптирани чернови и една преработена чернова.',
        },
      },
    ],
    kikiQuestions: [
      { en: 'Why this channel, not just why this platform is popular?', bg: 'Защо точно този канал, а не просто защото платформата е популярна?' },
      { en: 'Where is your audience actually likely to pay attention?', bg: 'Къде наистина е вероятно аудиторията ти да обърне внимание?' },
      { en: 'What changes when the same message moves from Instagram to LinkedIn?', bg: 'Какво се променя, когато същото послание мине от Instagram към LinkedIn?' },
      { en: 'Which KPI would show that this channel is working?', bg: 'Кой KPI би показал, че този канал работи?' },
      { en: 'What is the biggest mistake your brand could make on this platform?', bg: 'Коя е най-голямата грешка, която брандът ти може да направи на тази платформа?' },
    ],
    evidenceOfSkill: ["Аргумент за избор на канали","Чернови, съобразени с различен контекст"],
    evidenceOfSkill_en: ["A rationale for channel choices","Drafts suited to different contexts"],
    reflectionPrompt: {
      en: "Which channel would you drop first if your available time were cut in half?",
      bg: "Кой канал би отпаднал първи, ако времето ти намалее наполовина?",
    },
    improvementPrompt: {
      en: "What will you compare to decide whether keeping the channel is worthwhile?",
      bg: "Какво ще сравниш, за да решиш дали си струва да запазиш избрания канал?",
    },
  },

  {
    id: 'mkt-04-marketing-planning',
    themeId: 'marketing',
    title_en: 'Marketing planning',
    title_bg: 'Маркетингово планиране',
    status: 'needs_review',
    theoryBlock_en:
      "“Publish twice” is a task. “Get five suitable enquiries in two weeks” is an objective. Describe whom you serve, what they use now and why they might choose you. Then decide how to reach them, what to say, what you can actually deliver and how you will know whether you are moving towards the goal. If you have no audience evidence yet, say so in the plan.",
    theoryBlock_bg:
      "„Да публикуваме два пъти“ е задача. „Да получим пет подходящи запитвания за две седмици“ е цел. Опиши хората, за които работиш, какво ползват днес и защо биха те избрали. После реши къде да ги срещнеш, какво да им кажеш, какво можеш да изпълниш и как ще разбереш дали се приближаваш до целта. Ако още нямаш доказателство за аудиторията, отбележи го в плана.",
    practiceRatio: R,
    keyConcepts: ['Goal vs task', 'Segment and persona', 'Positioning', 'Resources and timeline', 'KPIs vs vanity metrics'],
    dictionaryConcepts: [
      'Marketing Plan',
      'Marketing Goal',
      'Segmentation',
      'Targeting',
      'Positioning',
      'Persona',
      'Customer Journey',
      'Resource Planning',
      'Timeline',
      'KPI',
      'Vanity Metric',
      'Marketing Risk',
      'Marketing Budget',
    ],
    practiceTasks: [
      {
        id: 'mkt-04-t1',
        title_en: 'Audience segment and customer problem',
        title_bg: 'Аудиторен сегмент и проблем на клиента',
        kind: 'analysis',
        brief_en:
          "Choose one primary customer group. Describe what they need, how they handle it today, where they look for information and what holds them back. Separate one piece of evidence from one assumption.",
        brief_bg:
          "Избери една основна група клиенти. Опиши какво им трябва, как го решават днес, къде търсят информация и какво ги спира. Отдели едно доказателство от едно допускане.",
        cefe: {
          action_en:
            'Fill in a one-page audience segment sheet with two visible columns for each field: what you actually know (evidence) and what you assume (assumption).',
          action_bg:
            'Попълни едностраничен лист за аудиторен сегмент с две видими колони за всяко поле: какво реално знаеш (доказателство) и какво предполагаш (допускане).',
          visibleResult_en:
            'A one-page audience segment sheet with problem, motivation, hesitation, search behaviour, trust sources, evidence and assumptions.',
          visibleResult_bg:
            'Едностраничен лист за аудиторен сегмент с проблем, мотивация, колебание, поведение при търсене, източници на доверие, доказателства и допускания.',
          processingQuestions_en: [
            'Which part is based on evidence?',
            'Which part is only your guess?',
            'What would you need to ask or research?',
            'Where could this audience be misunderstood?',
          ],
          processingQuestions_bg: [
            'Коя част е на база доказателство?',
            'Коя част е само твое предположение?',
            'Какво трябва да попиташ или да проучиш?',
            'Къде тази аудитория може да бъде разбрана погрешно?',
          ],
          generalizing_en:
            'A target audience is not "everyone who might like this." It is a specific group with a problem, context, motivation and hesitation.',
          generalizing_bg:
            'Целевата аудитория не е „всеки, на когото може да му хареса“. Тя е конкретна група с проблем, контекст, мотивация и колебание.',
          applying_en:
            'Rewrite the audience segment more narrowly and add one question you need to answer before planning the campaign.',
          applying_bg:
            'Пренапиши аудиторния сегмент по-тясно и добави един въпрос, на който трябва да отговориш, преди да планираш кампанията.',
          teacherCheck_en:
            'Audience segment is specific, not "everyone." It includes problem, motivation, hesitation, search / trust behaviour, evidence and assumptions.',
          teacherCheck_bg:
            'Аудиторният сегмент е конкретен, а не „всички“. Включва проблем, мотивация, колебание, поведение при търсене / доверие, доказателства и допускания.',
          evidence_en: 'Audience segment sheet.',
          evidence_bg: 'Лист за аудиторен сегмент.',
        },
      },
      {
        id: 'mkt-04-t2',
        title_en: 'One-page marketing plan',
        title_bg: 'Едностраничен маркетингов план',
        kind: 'decision',
        brief_en:
          "On one page connect an objective and deadline, audience, positioning, three channels, three content ideas and three measures. Add resources, one risk and one first improvement. Keep it feasible without an ad budget.",
        brief_bg:
          "На една страница свържи цел и срок, аудитория, позициониране, три канала, три идеи за съдържание и три показателя. Добави ресурси, един риск и първо подобрение. Направи го изпълнимо без рекламен бюджет.",
        cefe: {
          action_en:
            'Write a one-page marketing plan with all required sections visible on a single page. No ad spend, no personal customer data.',
          action_bg:
            'Напиши едностраничен маркетингов план с всички задължителни секции, видими на една страница. Без бюджет за реклама, без лични клиентски данни.',
          visibleResult_en:
            'A one-page marketing plan showing goal, audience, positioning, 3 channels, 3 content ideas, timeline, resources, 3 KPIs, risk and improvement step.',
          visibleResult_bg:
            'Едностраничен маркетингов план с цел, аудитория, позициониране, 3 канала, 3 идеи за съдържание, времева рамка, ресурси, 3 KPI, риск и стъпка за подобрение.',
          processingQuestions_en: [
            'Is the goal measurable, or just a wish?',
            'Do the channels match the audience?',
            'Are the resources realistic for one student and a limited timeframe?',
            'Which KPI is useful and which is a vanity metric?',
            'What could fail first?',
          ],
          processingQuestions_bg: [
            'Целта измерима ли е, или е само пожелание?',
            'Каналите пасват ли на аудиторията?',
            'Ресурсите реалистични ли са за един ученик и ограничено време?',
            'Кой KPI е полезен и кой е vanity metric?',
            'Кое би се провалило първо?',
          ],
          generalizing_en:
            'A marketing plan connects choices. It is useful only when goal, audience, message, channels, resources and evidence line up.',
          generalizing_bg:
            'Маркетинговият план свързва избори. Полезен е само когато цел, аудитория, послание, канали, ресурси и доказателства си пасват.',
          applying_en:
            'Revise one part of the plan after critique — goal, audience, channel, KPI or timeline — and note in one sentence why you changed it.',
          applying_bg:
            'Редактирай една част от плана след критика — цел, аудитория, канал, KPI или времева рамка — и запиши в едно изречение защо си го променил(а).',
          teacherCheck_en:
            'Plan fits on one page and includes goal, audience, positioning, channels, content ideas, timeline, resources, KPIs, risk and improvement step. At least one part is revised.',
          teacherCheck_bg:
            'Планът се събира на една страница и включва цел, аудитория, позициониране, канали, идеи за съдържание, времева рамка, ресурси, KPI, риск и стъпка за подобрение. Поне една част е преработена.',
          evidence_en: 'One-page marketing plan and revised decision note.',
          evidence_bg: 'Едностраничен маркетингов план и бележка за преработеното решение.',
        },
      },
    ],
    kikiQuestions: [
      { en: 'Is your goal measurable or just a nice sentence?', bg: 'Целта ти измерима ли е, или е просто хубаво изречение?' },
      { en: 'Who exactly are you trying to reach?', bg: 'До кого точно се опитваш да достигнеш?' },
      { en: 'What problem does this audience actually care about?', bg: 'Кой проблем наистина вълнува тази аудитория?' },
      { en: 'Which part of your plan is based on assumption?', bg: 'Коя част от плана ти е на база допускане?' },
      { en: 'Which KPI would help you make a better decision?', bg: 'Кой KPI би ти помогнал да вземеш по-добро решение?' },
      { en: 'What will you improve after the first version?', bg: 'Какво ще подобриш след първата версия?' },
    ],
    evidenceOfSkill: ["Аудитория с наблюдения и допускания","План с измерима цел и ресурс"],
    evidenceOfSkill_en: ["An audience description with evidence and assumptions","A plan with a measurable goal and resources"],
    reflectionPrompt: {
      en: "Which line in your plan is an action written down as an objective?",
      bg: "Кой ред в плана ти е действие, но е записан като цел?",
    },
    improvementPrompt: {
      en: "If the first signal does not appear, what decision will you revisit before adding budget?",
      bg: "Ако първият сигнал не се появи, кое решение ще прегледаш, преди да добавиш бюджет?",
    },
  },

  {
    id: 'mkt-05-campaigns-codes-and-kpi',
    themeId: 'marketing',
    title_en: 'Campaigns, codes and KPI',
    title_bg: 'Кампании, кодове и KPI',
    status: 'needs_review',
    theoryBlock_en:
      "A campaign has an objective, a time frame and an action you expect from customers. Ten thousand impressions need not mean ten thousand people, and a click is not an order. A promo code gives a benefit, a referral code records who referred the customer, and UTM tags show where a visit came from. None proves the campaign caused the sale. Pick a KPI for the outcome and avoid vanity metrics. Say what decision follows from each. The exercise requires no money or personal data.",
    theoryBlock_bg:
      "Кампанията има цел, срок и действие, което очакваш от клиента. Десет хиляди показвания не доказват десет хиляди души, а кликването не е поръчка. Промокодът дава полза, кодът за препоръка отбелязва кой е насочил клиента, а параметрите UTM показват откъде идва посещението. Нито едно от тях не доказва само по себе си, че кампанията е причинила продажбата. Избери показател за внимание, действие и резултат. Запиши какво решение следва от всеки. За упражнението не са нужни пари или лични данни.",
    practiceRatio: R,
    keyConcepts: ['Campaign objective', 'Campaign / promo / referral codes', 'UTM and tracking links', 'KPI vs vanity metric', 'Evidence-based optimisation'],
    dictionaryConcepts: [
      'Marketing Campaign',
      'Campaign Objective',
      'Promo Code',
      'Referral Code',
      'Campaign Code',
      'UTM',
      'Tracking Link',
      'CTR',
      'CPA',
      'CAC',
      'Conversion Rate',
      'CLV',
      'ROI',
      'Lead',
      'Remarketing',
      'Optimization',
      'Vanity Metric',
    ],
    practiceTasks: [
      {
        id: 'mkt-05-t1',
        title_en: 'Campaign code simulation',
        title_bg: 'Симулация на кампаниен код',
        kind: 'decision',
        brief_en:
          "Describe a simulated campaign: name, objective, audience, message and two channels. Add a sample code, where it appears, what action it records and what could distort the result. Do not run the campaign or collect personal data.",
        brief_bg:
          "Опиши симулирана кампания: име, цел, аудитория, послание и два канала. Добави примерен код, къде се появява, какво действие отбелязва и какво би объркало резултата. Не пускай кампания и не събирай лични данни.",
        cefe: {
          action_en:
            'Create a campaign code card for your student brand and show where the code would be used in a simulated campaign. Use only fictional or classroom data.',
          action_bg:
            'Направи карта с кампаниен код за ученическия бранд и покажи къде би се използвал кодът в симулирана кампания. Използвай само измислени или класни данни.',
          visibleResult_en:
            'A campaign code card with campaign name, objective, audience, message, channels, code, what it measures, success signal and one named limitation.',
          visibleResult_bg:
            'Карта с кампаниен код: име на кампанията, цел, аудитория, послание, канали, код, какво измерва, сигнал за успех и едно посочено ограничение.',
          processingQuestions_en: [
            'What does the code actually measure?',
            'What does the code not measure?',
            'Could someone use the code without being a real customer?',
            'What would make the result misleading?',
            'Is the code connected to the campaign objective?',
          ],
          processingQuestions_bg: [
            'Какво реално измерва кодът?',
            'Какво кодът не измерва?',
            'Може ли някой да използва кода, без да е реален клиент?',
            'Какво би направило резултата подвеждащ?',
            'Кодът свързан ли е с целта на кампанията?',
          ],
          generalizing_en:
            'A campaign code is useful only when it connects a visible action to a decision. Codes do not prove everything; they give one piece of evidence.',
          generalizing_bg:
            'Кампанийният код е полезен само когато свързва видимо действие с решение. Кодовете не доказват всичко; те дават едно парче доказателство.',
          applying_en:
            'Improve the code logic by adding one limitation (who or when it should not count) and one stronger measurement rule.',
          applying_bg:
            'Подобри логиката на кода, като добавиш едно ограничение (кой или кога да не се брои) и едно по-силно правило за измерване.',
          teacherCheck_en:
            'Card includes objective, audience, channels, code, measurement logic, success signal and one limitation. All data is fictional or simulated.',
          teacherCheck_bg:
            'Картата включва цел, аудитория, канали, код, логика на измерване, сигнал за успех и едно ограничение. Всички данни са измислени или симулирани.',
          evidence_en: 'Campaign code card.',
          evidence_bg: 'Карта с кампаниен код.',
        },
      },
      {
        id: 'mkt-05-t2',
        title_en: 'KPI decision board',
        title_bg: 'KPI дъска за решения',
        kind: 'analysis',
        brief_en:
          "Choose one attention measure, one action measure and one outcome measure. Add an impressive number you would not use as primary evidence. For each useful measure, state what you would do if it were high or low.",
          brief_bg:
          "Избери показател за внимание, един за действие и един за резултат. Добави впечатляващо число, което няма да използваш като основно доказателство. За всеки полезен показател запиши какво би направил при висок и при нисък резултат.",
        cefe: {
          action_en:
            'Build a KPI decision board as a table with columns: metric, type, why it matters, what high means, what low means, decision that follows.',
          action_bg:
            'Направи KPI дъска като таблица с колони: метрика, тип, защо е важна, какво означава високо, какво означава ниско, решение, което следва.',
          visibleResult_en:
            'A KPI table with 3 useful metrics and 1 named vanity metric, each with interpretation and a decision rule.',
          visibleResult_bg:
            'KPI таблица с 3 полезни метрики и 1 посочена vanity metric, всяка с тълкуване и правило за решение.',
          processingQuestions_en: [
            'Which metric helps you decide what to change?',
            'Which metric only looks impressive?',
            'Which metric is closest to business value?',
            'Which metric could be misleading without context?',
          ],
          processingQuestions_bg: [
            'Коя метрика ти помага да решиш какво да промениш?',
            'Коя метрика само изглежда впечатляващо?',
            'Коя метрика е най-близо до бизнес стойност?',
            'Коя метрика може да е подвеждаща без контекст?',
          ],
          generalizing_en:
            'KPIs are not decoration. A useful KPI helps you decide whether to continue, change, stop or investigate.',
          generalizing_bg:
            'KPI не са украса. Полезният KPI ти помага да решиш дали да продължиш, да промениш, да спреш или да проучиш.',
          applying_en:
            'Replace one weak metric with a stronger one and explain why the new metric supports a better decision.',
          applying_bg:
            'Замени една слаба метрика с по-силна и обясни защо новата метрика подкрепя по-добро решение.',
          teacherCheck_en:
            'Board includes attention / action / result metrics, one named vanity metric, interpretation of high / low and a decision rule for each metric.',
          teacherCheck_bg:
            'Дъската включва метрики за внимание / действие / резултат, една посочена vanity metric, тълкуване на високо / ниско и правило за решение за всяка метрика.',
          evidence_en: 'KPI decision board.',
          evidence_bg: 'KPI дъска за решения.',
        },
      },
    ],
    kikiQuestions: [
      { en: 'What is the campaign trying to achieve?', bg: 'Какво се опитва да постигне кампанията?' },
      { en: 'What does your campaign code actually measure?', bg: 'Какво реално измерва кампанийният ти код?' },
      { en: 'What could make the code result misleading?', bg: 'Какво би направило резултата от кода подвеждащ?' },
      { en: 'Which KPI would help you make a decision?', bg: 'Кой KPI би ти помогнал да вземеш решение?' },
      { en: 'Which metric looks good but does not prove real value?', bg: 'Коя метрика изглежда добре, но не доказва реална стойност?' },
      { en: 'What would you change if the KPI is weak?', bg: 'Какво би променил(а), ако KPI е слаб?' },
    ],
    evidenceOfSkill: ["Симулация на кампания с код","Показатели и решения при различен резултат"],
    evidenceOfSkill_en: ["A simulated campaign with a code","Measures and decisions for different results"],
    reflectionPrompt: {
      en: "Which measure looks good without telling you whether the campaign meets its objective?",
      bg: "Кой показател изглежда добре, но не казва дали кампанията постига целта?",
    },
    improvementPrompt: {
      en: "If there are visits but no outcome, what will you check before dropping the campaign?",
      bg: "Ако има посещения, но няма резултат, какво ще провериш преди да спреш кампанията?",
    },
  },

  {
    id: 'mkt-06-seo-search-and-aio-visibility',
    themeId: 'marketing',
    title_en: 'SEO, search and AIO visibility',
    title_bg: 'SEO, търсене и AIO видимост',
    status: 'needs_review',
    theoryBlock_en:
      "“Bicycle servicing” might mean a repair tip, a comparison of shops or an appointment nearby. SEO starts with search intent, not repetition of a keyword. The first job in AI search optimisation (AIO) is the same: give a useful answer. Write a direct answer, add a verifiable example and make essential information available as text. You cannot promise a ranking or a citation in an AI answer. You can check whether readers find what they need and can see the source and date.",
    theoryBlock_bg:
      "„Поддръжка на велосипед“ може да означава съвет за ремонт, сравнение на сервизи или търсене на час наблизо. SEO започва с намерението зад въпроса, не с повторение на думата. При AIO, оптимизацията за търсене с AI, първата задача е същата: дай полезен отговор. Напиши директен отговор, добави проверим пример и направи основната информация достъпна и като текст. Не можеш да обещаеш класиране или цитиране в AI отговор. Можеш да провериш дали човек намира нужния отговор и дали източникът и датата му са ясни.",
    practiceRatio: R,
    keyConcepts: ['Keyword vs search intent', 'Platform-aware search behaviour', 'AIO fundamentals, not hacks', 'Structured, cite-worthy writing', 'Proof and current sources'],
    dictionaryConcepts: [
      'SEO',
      'Keyword',
      'Search Intent',
      'Search Query',
      'AIO',
      'AEO',
      'GEO',
      'AI Visibility',
      'AI Overview',
      'AI Mode',
      'Zero-click Search',
      'Structured Content',
      'Internal Linking',
      'Schema Markup',
      'Crawlability',
      'Indexability',
      'Helpful Content',
      'Cite-worthy Content',
      'Source Credibility',
    ],
    practiceTasks: [
      {
        id: 'mkt-06-t1',
        title_en: 'Keyword and search intent map',
        title_bg: 'Карта на ключови думи и search intent',
        kind: 'analysis',
        brief_en:
          "Map one main query and five related queries, plus five audience questions. For each question state what the person wants to do, where they would look and what kind of content would help.",
        brief_bg:
          "Направи карта с една основна и пет свързани заявки, плюс пет въпроса на аудиторията. За всеки въпрос посочи какво човекът се опитва да направи, къде би търсил и какво съдържание би му помогнало.",
        cefe: {
          action_en:
            'Build a table with columns: keyword, user question, search intent, likely search place and best content format. Connect each keyword to a real question and a reason someone would search.',
          action_bg:
            'Направи таблица с колони: ключова дума, въпрос на потребителя, search intent, вероятно място за търсене и най-подходящ формат на съдържание. Свържи всяка ключова дума с реален въпрос и причина, поради която някой би търсил.',
          visibleResult_en:
            'A keyword and intent map with main keyword, related keywords, audience questions, intent labels, likely search place and content format.',
          visibleResult_bg:
            'Карта на ключови думи и intent с основна ключова дума, свързани ключови думи, въпроси от аудиторията, етикети за intent, вероятно място за търсене и формат на съдържание.',
          processingQuestions_en: [
            'Which keyword is too broad?',
            'Which question shows real intent?',
            'Which platform changes how the answer should be written?',
            'Which search phrase would need proof or a source?',
          ],
          processingQuestions_bg: [
            'Коя ключова дума е прекалено обща?',
            'Кой въпрос показва реален intent?',
            'Коя платформа променя как трябва да е написан отговорът?',
            'Коя фраза за търсене би поискала доказателство или източник?',
          ],
          generalizing_en:
            'Keywords are not magic words. They are clues about what people are trying to understand, compare or do.',
          generalizing_bg:
            'Ключовите думи не са магически думи. Те са сигнали за това какво хората се опитват да разберат, сравнят или направят.',
          applying_en:
            'Rewrite one broad keyword into a more specific question and choose a better content format for it.',
          applying_bg:
            'Пренапиши една обща ключова дума в по-конкретен въпрос и избери по-подходящ формат за съдържание.',
          teacherCheck_en:
            'Map has main keyword, related keywords, audience questions, intent labels, likely search place and content format. At least one broad keyword is improved.',
          teacherCheck_bg:
            'Картата има основна ключова дума, свързани ключови думи, въпроси от аудиторията, етикети за intent, вероятно място за търсене и формат на съдържание. Поне една обща ключова дума е подобрена.',
          evidence_en: 'Keyword and search intent map.',
          evidence_bg: 'Карта на ключови думи и search intent.',
        },
      },
      {
        id: 'mkt-06-t2',
        title_en: 'AIO / AI-visible content rewrite',
        title_bg: 'AIO / AI-видимо пренаписване на съдържание',
        kind: 'iteration',
        brief_en:
          "Take a vague claim such as “We help young people succeed”. Add a precise title, an answer in the first two sentences, an example and a verifiable source. Give the relevant date. Remove unsubstantiated claims; clear writing does not guarantee an AI citation.",
        brief_bg:
          "Вземи общо твърдение като „Помагаме на младите хора да успяват“. Добави точно заглавие, отговор в първите две изречения, пример и проверим източник. Отбележи датата, ако има значение. Махни неподкрепените твърдения; яснотата не гарантира, че AI ще цитира текста.",
        cefe: {
          action_en:
            'Produce a before / after rewrite. Keep the weak version visible for comparison and place the improved version next to it.',
          action_bg:
            'Направи пренаписване „преди / след“. Остави слабата версия видима за сравнение и постави подобрената версия до нея.',
          visibleResult_en:
            'Before / after content rewrite with title, direct answer, structured explanation, evidence and clearer language.',
          visibleResult_bg:
            'Пренаписване „преди / след“ със заглавие, директен отговор, структурирано обяснение, доказателство и по-ясен език.',
          processingQuestions_en: [
            'What became clearer?',
            'Which claim still needs evidence?',
            'What did you remove because it was hype?',
            'Would a reader understand the value without seeing an image?',
            'Would AI or search systems have enough text to understand the topic?',
          ],
          processingQuestions_bg: [
            'Кое стана по-ясно?',
            'Кое твърдение все още има нужда от доказателство?',
            'Какво премахна, защото беше празно обещание?',
            'Читателят би ли разбрал стойността, без да види изображение?',
            'AI и търсещите системи биха ли имали достатъчно текст, за да разберат темата?',
          ],
          generalizing_en:
            'AI visibility starts with clarity, structure and trust. If a human cannot understand or verify the content, AI visibility should not be the goal.',
          generalizing_bg:
            'AI видимостта започва с яснота, структура и доверие. Ако човек не може да разбере или провери съдържанието, AI видимостта не бива да е целта.',
          applying_en:
            'Improve the rewritten version one more time by adding a stronger proof point or removing one unsupported claim.',
          applying_bg:
            'Подобри пренаписаната версия още веднъж, като добавиш по-силно доказателство или премахнеш едно необосновано твърдение.',
          teacherCheck_en:
            'Before / after rewrite is present. Final version has title, direct answer, structured explanation, proof or source note for factual claims and no empty hype.',
          teacherCheck_bg:
            'Пренаписването „преди / след“ е налице. Финалната версия има заглавие, директен отговор, структурирано обяснение, бележка за източник или доказателство при фактологичните твърдения и без празни обещания.',
          evidence_en: 'AIO / AI-visible content rewrite.',
          evidence_bg: 'AIO / AI-видимо пренаписване на съдържание.',
        },
      },
    ],
    kikiQuestions: [
      { en: 'What is the audience really searching for?', bg: 'Какво реално търси аудиторията?' },
      { en: 'Is this keyword a word, or a real question?', bg: 'Тази ключова дума е просто дума или реален въпрос?' },
      { en: 'What would make this content trustworthy?', bg: 'Какво би направило това съдържание достойно за доверие?' },
      { en: 'Which claim needs proof?', bg: 'Кое твърдение има нужда от доказателство?' },
      { en: 'What did you write as readable text instead of hiding inside an image?', bg: 'Какво написа като четим текст, вместо да го скриеш в изображение?' },
      { en: 'Are you trying to help the reader or trick the algorithm?', bg: 'Опитваш ли се да помогнеш на читателя или да излъжеш алгоритъма?' },
    ],
    evidenceOfSkill: ["Карта на намеренията при търсене","Редактиран текст с проверим пример"],
    evidenceOfSkill_en: ["A search-intent map","Revised content with a verifiable example"],
    reflectionPrompt: {
      en: "Can the same text answer both someone learning and someone ready to book?",
      bg: "Може ли един и същ текст да отговори на човек, който се учи, и на човек, който иска да запази час?",
    },
    improvementPrompt: {
      en: "Which claim will you verify or remove before using the text?",
      bg: "Кое твърдение ще провериш или махнеш, преди да използваш текста?",
    },
  },
  {
    id: 'mkt-07-case-lab-2026',
    themeId: 'marketing',
    title_en: 'Case Lab 2026',
    title_bg: 'Case Lab 2026',
    status: 'needs_review',
    theoryBlock_en:
      "When a company says “the campaign increased sales”, first check what it published: an outcome, a comparison or just its own assessment. Check the date, audience and period, and notice what you do not know about price and budget. Separate the principle you can test from the detail that merely looks impressive. You can adapt an idea without copying another campaign’s format or publishing anything.",
    theoryBlock_bg:
      "Когато фирма обяви „кампанията повиши продажбите“, първо виж какво публикува: резултат, сравнение или само собствена оценка. Провери датата, аудиторията, периода и какво не знаеш за цената и бюджета. После отдели принципа, който можеш да тестваш, от елемента, който просто изглежда впечатляващо. Можеш да адаптираш идеята, без да копираш чуждия формат или да публикуваш нищо.",
    practiceRatio: R,
    keyConcepts: ['Fact vs claim vs interpretation', 'Platform-aware analysis', 'Current source check', 'KPI and risk reasoning', 'Safe case adaptation'],
    dictionaryConcepts: [
      'Case Analysis',
      'Campaign Analysis',
      'Platform Claim',
      'Current Source Check',
      'Creative Analysis',
      'Source Evidence',
      'Case Redesign',
      'Campaign Risk',
      'AI Content Optimization',
      'Search Visibility Audit',
    ],
    practiceTasks: [
      {
        id: 'mkt-07-t1',
        title_en: 'Current Case Analysis',
        title_bg: 'Анализ на актуален кейс',
        kind: 'analysis',
        brief_en:
          "Choose a public, supplied or simulated example: Lovable’s positioning, LinkedIn’s AI content guidance, a TikTok Creative Center example, a simulated Meta campaign objective or a Google search visibility check. Record date, source, product, audience, message, objective, channel, format and intended action. Separate the evidence, the platform’s claim and your assumption. Add a KPI, risk assessment and one change. Do not use a personal account.",
        brief_bg:
          "Избери публичен, предоставен или симулиран пример: позициониране на Lovable, насоки на LinkedIn за AI и съдържание, материал от TikTok Creative Center, симулирана цел в Meta или проверка на видимостта в Google. Запиши дата, източник, продукт, аудитория, послание, цел, канал, формат и желано действие. Отдели доказателството от твърдението на платформата и собственото допускане. Добави KPI, оценка на риска и една промяна. Не ползвай личен акаунт.",
        cefe: {
          action_en:
            'Fill in the Current Case Analysis table for one chosen case direction. Separate what is fact, what is platform claim, what is your interpretation and what is assumption.',
          action_bg:
            'Попълни таблицата „Анализ на актуален кейс“ за избраната посока. Раздели кое е факт, кое е твърдение на платформата, кое е твоя интерпретация и кое е допускане.',
          visibleResult_en:
            'A completed Current Case Analysis table with product, audience, message, channel, format, objective, action, evidence, claim, assumption, KPI, risk and improvement.',
          visibleResult_bg:
            'Попълнена таблица с продукт, аудитория, послание, канал, формат, цел, действие, доказателство, твърдение, допускане, KPI, риск и подобрение.',
          processingQuestions_en: [
            'Which part is fact and which part is platform claim?',
            'Which part is your interpretation?',
            'What evidence is missing?',
            'Which KPI would actually support a decision?',
            'What should not be copied blindly?',
          ],
          processingQuestions_bg: [
            'Кое е факт и кое е твърдение на платформата?',
            'Кое е твоя интерпретация?',
            'Какви доказателства липсват?',
            'Кой KPI наистина би подкрепил решение?',
            'Какво не бива да се копира сляпо?',
          ],
          generalizing_en:
            'Case analysis is disciplined questioning. A strong marketer learns from examples without treating them as universal formulas.',
          generalizing_bg:
            'Анализът на кейс е дисциплинирано задаване на въпроси. Силният маркетолог се учи от примери, без да ги приема като универсални формули.',
          applying_en:
            'Rewrite one improvement recommendation so it is specific, evidence-based and safe for a student brand.',
          applying_bg:
            'Пренапиши една препоръка за подобрение така, че да е конкретна, базирана на доказателства и безопасна за ученически бранд.',
          teacherCheck_en:
            'The table separates fact, claim, interpretation and assumption. It names one useful KPI, one risk and one specific improvement. No public posting, personal account, ad spend or real customer data is required.',
          teacherCheck_bg:
            'Таблицата разделя факт, твърдение, интерпретация и допускане. Посочен е един полезен KPI, един риск и едно конкретно подобрение. Не се изисква публикуване, личен акаунт, платена реклама или реални клиентски данни.',
          evidence_en: 'Current Case Analysis table.',
          evidence_bg: 'Таблица „Анализ на актуален кейс“.',
        },
      },
      {
        id: 'mkt-07-t2',
        title_en: 'Case Redesign Challenge',
        title_bg: 'Предизвикателство за редизайн на кейс',
        kind: 'iteration',
        brief_en:
          "Adapt one part of the example for a small brand. Change its audience, message, channel and format as needed. Name the evidence, next action, KPI and risk. Do not copy the campaign, publish it or use real customer data or budget.",
        brief_bg:
          "Адаптирай една част от примера за малък бранд. Промени аудиторията, посланието, канала и формата, ако се налага. Посочи доказателство, следващо действие, KPI и риск. Не копирай кампанията, не публикувай и не използвай реални клиентски данни или бюджет.",
        cefe: {
          action_en:
            'Produce a one-page Case Redesign Card with original insight, adapted audience, message, channel, format, proof, CTA, KPI and risk.',
          action_bg:
            'Направи едностранична карта за редизайн с оригиналната идея, адаптирана аудитория, послание, канал, формат, доказателство, CTA, KPI и риск.',
          visibleResult_en:
            'A one-page Case Redesign Card visibly different from the original case.',
          visibleResult_bg:
            'Едностранична карта за редизайн, видимо различна от оригиналния кейс.',
          processingQuestions_en: [
            'What did you keep from the case logic?',
            'What did you change because the context is different?',
            'What would be unsafe or unrealistic to copy?',
            'Which assumption in your redesign still needs testing?',
          ],
          processingQuestions_bg: [
            'Какво запази от логиката на кейса?',
            'Какво промени, защото контекстът е различен?',
            'Какво би било небезопасно или нереалистично да се копира?',
            'Кое допускане в редизайна ти все още иска проверка?',
          ],
          generalizing_en:
            'A case becomes useful when its logic is translated to a new context. Copying the surface usually fails.',
          generalizing_bg:
            'Кейсът става полезен, когато логиката му се преведе в нов контекст. Копирането на повърхността обикновено не работи.',
          applying_en:
            'Improve the redesign by removing one unrealistic element and adding one stronger proof point.',
          applying_bg:
            'Подобри редизайна, като премахнеш един нереалистичен елемент и добавиш едно по-силно доказателство.',
          teacherCheck_en:
            'The redesign is visibly different from the original case, fits a student / fictional brand, includes KPI and risk, and avoids real posting, real ads and personal data.',
          teacherCheck_bg:
            'Редизайнът е видимо различен от оригинала, подхожда за ученически / измислен бранд, включва KPI и риск и избягва реално публикуване, реални реклами и лични данни.',
          evidence_en: 'Case Redesign Card.',
          evidence_bg: 'Карта за редизайн на кейс.',
        },
      },
    ],
    kikiQuestions: [
      { en: 'What exactly are you learning from this case?', bg: 'Какво точно научаваш от този кейс?' },
      { en: 'Which part is fact and which part is a brand or platform claim?', bg: 'Кое е факт и кое е твърдение на бранда или платформата?' },
      { en: 'What evidence is missing?', bg: 'Какви доказателства липсват?' },
      { en: 'What would be risky to copy?', bg: 'Какво би било рисковано да се копира?' },
      { en: 'Which KPI would help you decide whether the idea works?', bg: 'Кой KPI би ти помогнал да решиш дали идеята работи?' },
      { en: 'How would you adapt this for a smaller student brand?', bg: 'Как би адаптирал(а) това за по-малък ученически бранд?' },
    ],
    evidenceOfSkill: ["Анализ, който различава доказателство от твърдение","Адаптация с посочен риск"],
    evidenceOfSkill_en: ["Analysis distinguishing evidence from claims","An adaptation with an identified risk"],
    reflectionPrompt: {
      en: "What conclusion can you support with primary or independent evidence?",
      bg: "Кой извод можеш да защитиш с независими или първични данни?",
    },
    improvementPrompt: {
      en: "What would you change in your adaptation if your customers behaved differently?",
      bg: "Какво би променил в адаптацията, ако твоите клиенти действат по различен начин?",
    },
  },
  {
    id: 'mkt-08-final-project-digital-marketing-plan-2026',
    themeId: 'marketing',
    title_en: 'Final Project: Digital Marketing Plan 2026',
    title_bg: 'Финален проект: Дигитален маркетинг план 2026',
    status: 'needs_review',
    theoryBlock_en:
      "The final plan should show how your decisions fit together. If you promise convenience, the channels, sample content and measures should help you test that claim. Separate what you know, what you assume and what you will check. If you used AI, note what it suggested, what you verified and which decision you own. After feedback, change something specific rather than just polishing the layout.",
    theoryBlock_bg:
      "Финалният план трябва да показва как решенията се държат едно за друго. Ако обещаваш удобство, избраните канали, примерното съдържание и начинът за измерване трябва да помагат да провериш именно това. Раздели какво знаеш, какво допускаш и какво ще провериш. Ако си използвал AI, запиши кое е предложение на инструмента, какво си проверил и за кое решение носиш отговорност. След обратна връзка промени нещо конкретно, не само оформлението.",
    practiceRatio: R,
    keyConcepts: ['Integrated marketing plan', 'Evidence and assumptions', 'KPI logic', 'Responsible AI use', 'Self-assessment and revision'],
    dictionaryConcepts: [
      'Digital Marketing Plan',
      'Marketing Portfolio',
      'AI-use Log',
      'Self-Assessment',
      'Feedback-based Revision',
      'Presentation Evidence',
      'Risk and Constraint',
      'Strategy Fit',
      'Final Project',
    ],
    practiceTasks: [
      {
        id: 'mkt-08-t1',
        title_en: 'Build the Digital Marketing Plan 2026',
        title_bg: 'Изгради Дигитален маркетинг план 2026',
        kind: 'iteration',
        brief_en:
          "Combine Modules 1–7: brand promise, audience, positioning, four content pillars, three justified channels, campaign objective and message, a sample code, three KPIs, an SEO search map, three drafts, a risk and an improvement. Simulation only: no public posting, no personal accounts, no paid ads, no real customer data and no real tracking pixels.",
        brief_bg:
          "Обедини работата от модули 1–7: бранд и обещание, аудитория и позициониране, четири теми, три канала с аргумент, цел и послание на кампанията, пробен код, три KPI, карта за търсене, три чернови, риск и следващо подобрение. Всичко остава симулация: без публикуване, лични профили, бюджет, клиентски данни или проследяващи кодове.",
        cefe: {
          action_en:
            'Assemble the full plan. Rewrite weak parts instead of copy-pasting old drafts.',
          action_bg:
            'Сглоби целия план. Пренапиши слабите части, вместо да копираш стари чернови.',
          visibleResult_en:
            'A complete Digital Marketing Plan 2026 with all required sections.',
          visibleResult_bg:
            'Пълен Дигитален маркетинг план 2026 с всички задължителни секции.',
          processingQuestions_en: [
            'Which section is strongest?',
            'Which section is still based on assumption?',
            'Which KPI best supports a decision?',
            'Which claim needs better proof?',
            'Which part would fail first in real use?',
          ],
          processingQuestions_bg: [
            'Коя секция е най-силна?',
            'Коя секция все още е базирана на допускане?',
            'Кой KPI най-добре подкрепя решение?',
            'Кое твърдение има нужда от по-добро доказателство?',
            'Коя част би се пропукала първа в реална употреба?',
          ],
          generalizing_en:
            'A marketing plan is valuable when its parts fit together. Brand, audience, message, channel, campaign, KPI and search visibility must support the same strategy.',
          generalizing_bg:
            'Маркетинговият план е ценен, когато частите му си пасват. Бранд, аудитория, послание, канал, кампания, KPI и видимост в търсенето трябва да подкрепят една и съща стратегия.',
          applying_en:
            'Revise one weak section after feedback and explain what changed and why.',
          applying_bg:
            'Ревизирай една слаба секция след обратна връзка и обясни какво и защо си променил(а).',
          teacherCheck_en:
            'The plan includes all required sections, uses safe simulated data, identifies assumptions, includes KPIs and has at least one revised section after critique.',
          teacherCheck_bg:
            'Планът включва всички задължителни секции, използва безопасни симулирани данни, посочва допускания, включва KPI и има поне една ревизирана секция след критика.',
          evidence_en: 'Complete Digital Marketing Plan 2026.',
          evidence_bg: 'Пълен Дигитален маркетинг план 2026.',
        },
      },
      {
        id: 'mkt-08-t2',
        title_en: 'AI-use log, reflection and presentation',
        title_bg: 'AI-use лог, рефлексия и презентация',
        kind: 'reflection',
        brief_en:
          "Prepare a three-to-five-minute presentation. Explain the brand, audience, message, channels, campaign, measures, search and one risk. Show what you changed after feedback. If you used AI, note what it suggested, what you verified, what you rejected and what information should not be shared. Present to a partner or record a private rehearsal.",
          brief_bg:
          "Подготви представяне от три до пет минути. Обясни бранда, аудиторията, посланието, каналите, кампанията, показателите, търсенето и един риск. Покажи какво промени след обратна връзка. Ако си използвал AI, запиши какво предложи, какво провери, какво отхвърли и кои данни не бива да споделяш. Представи на партньор или запиши лична репетиция.",
        cefe: {
          action_en:
            'Deliver the 3–5 minute presentation with the AI-use log attached, then note one improvement made after feedback.',
          action_bg:
            'Изнеси 3–5 минутната презентация с прикачен AI-use лог и запиши едно подобрение след обратна връзка.',
          visibleResult_en:
            'Presentation outline, AI-use log and one feedback-based revision.',
          visibleResult_bg:
            'План на презентацията, AI-use лог и една ревизия след обратна връзка.',
          processingQuestions_en: [
            'Which part of your plan did the listener understand quickly?',
            'Which part caused confusion?',
            'Where did AI help and where did it weaken the work?',
            'Which claim did you have to verify?',
            'What would you improve before version 2?',
          ],
          processingQuestions_bg: [
            'Коя част от плана слушателят разбра бързо?',
            'Коя част създаде объркване?',
            'Къде AI помогна и къде отслаби работата?',
            'Кое твърдение трябваше да провериш?',
            'Какво би подобрил(а) преди версия 2?',
          ],
          generalizing_en:
            'Responsible digital marketing combines creation, evidence, explanation and revision. AI can speed up drafts, but judgment and accountability stay human.',
          generalizing_bg:
            'Отговорният дигитален маркетинг съчетава създаване, доказателства, обяснение и ревизия. AI може да ускори черновите, но преценката и отговорността остават човешки.',
          applying_en:
            'Revise one slide, one message or one KPI after feedback.',
          applying_bg:
            'Ревизирай един слайд, едно послание или един KPI след обратна връзка.',
          teacherCheck_en:
            'Presentation is 3–5 minutes, includes the required elements, AI-use log is completed honestly, and one improvement is made after feedback.',
          teacherCheck_bg:
            'Презентацията е 3–5 минути, включва задължителните елементи, AI-use логът е попълнен честно и е направено едно подобрение след обратна връзка.',
          evidence_en: 'Presentation outline + AI-use log + feedback-based revision.',
          evidence_bg: 'План на презентация + AI-use лог + ревизия след обратна връзка.',
        },
      },
    ],
    kikiQuestions: [
      { en: 'Does your plan connect brand, audience, channel and KPI clearly?', bg: 'Планът ти свързва ли ясно бранд, аудитория, канал и KPI?' },
      { en: 'Which part is evidence and which part is still assumption?', bg: 'Кое е доказателство и кое все още е допускане?' },
      { en: 'What did AI help with, and what did you change yourself?', bg: 'С какво помогна AI и какво промени сам(а)?' },
      { en: 'Which claim needs a source?', bg: 'Кое твърдение има нужда от източник?' },
      { en: 'What would you improve after feedback?', bg: 'Какво би подобрил(а) след обратна връзка?' },
      { en: 'Could someone understand your strategy in 3 minutes?', bg: 'Някой би ли разбрал стратегията ти за 3 минути?' },
    ],
    evidenceOfSkill: ["Завършен план с обоснован избор","Промяна след обратна връзка"],
    evidenceOfSkill_en: ["A completed plan with reasoned choices","A change made in response to feedback"],
    reflectionPrompt: {
      en: "Which decision can you defend well, and which has the least evidence?",
      bg: "Кое решение можеш да защитиш убедително и кое е най-слабо проверено?",
    },
    improvementPrompt: {
      en: "Which one decision will you change after feedback, and why?",
      bg: "Кое едно решение променяш след обратната връзка и защо?",
    },
  },
];

export const PRACTICE_FIRST_MODULES: PracticeFirstModule[] = [
  ...ENTREPRENEURSHIP_MODULES,
  ...INNOVATION_MODULES,
  ...MARKETING_MODULES,
];

