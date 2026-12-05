import type { SubModule } from './curriculum-2026-content';
import type { MicroLesson, MicroLessonDecisionOption } from './curriculum-2026-microlessons';

type Pair = { en: string; bg: string };
type Revision = Record<'title' | 'summary' | 'theory' | 'framework' | 'example' | 'decisionPrompt'
  | 'strongLabel' | 'strongConsequence' | 'weakLabel' | 'weakConsequence' | 'reflection' | 'apply', Pair>;

// Cases and figures are fictional, provided as practice rather than evidence about real businesses.
const revised: Record<string, Revision> = {
  "marketing-positioning": {
    "title": {
      "bg": "Позициониране",
      "en": "Positioning"
    },
    "summary": {
      "bg": "Защо клиентът да избере теб, а не това, което вече ползва?",
      "en": "Why should someone choose you over what they already use?"
    },
    "theory": {
      "bg": "Позиционирането е избор на клиент, алтернатива и причина да смени решението си. То не е слоган. „За всички“ не ти казва какво да предложиш, а няколко разговора с конкретни клиенти ще ти покажат дали ползата изобщо има значение.",
      "en": "Positioning is a choice about the customer, the alternative and the reason to switch. It is not a tagline. “For everyone” tells you little about what to offer; a few conversations with specific customers can show whether the benefit matters at all."
    },
    "framework": {
      "bg": "Кого питаш? Какво прави сега? Коя полза можеш да покажеш?",
      "en": "Who are you asking? What do they do now? Which benefit can you demonstrate?"
    },
    "example": {
      "bg": "Ученически екип предлага предварително поръчване на обяд. От шестима ученици четирима казват, че опашката ги кара да пропуснат междучасието; двама искат повече избор.",
      "en": "A student team proposes pre-ordering lunch. Four of six students say the queue eats into their break; two want more options."
    },
    "decisionPrompt": {
      "bg": "Кое предложение ще провериш първо?",
      "en": "Which proposition would you test first?"
    },
    "strongLabel": {
      "bg": "„Вземи си обяда за две минути“, ако екипът може да го покаже.",
      "en": "“Pick up lunch in two minutes,” if the team can demonstrate it."
    },
    "strongConsequence": {
      "bg": "Проверяваш полза, която вече си чул. Четири интервюта не доказват целия пазар.",
      "en": "You are testing a benefit people have already mentioned. Four interviews do not establish demand across the whole market."
    },
    "weakLabel": {
      "bg": "„Най-добрият обяд за всички.“",
      "en": "“The best lunch for everyone.”"
    },
    "weakConsequence": {
      "bg": "Звучи уверено, но не казва за кого е или какво решава.",
      "en": "It sounds confident but says nothing about who it helps or what it fixes."
    },
    "reflection": {
      "bg": "Кое от казаното е факт и кое е допускане?",
      "en": "Which part is a fact and which is an assumption?"
    },
    "apply": {
      "bg": "Опиши в едно изречение клиента, сегашната му алтернатива и една проверима полза.",
      "en": "Write one sentence naming the customer, their current alternative and one benefit you can test."
    }
  },
  "marketing-seo": {
    "title": {
      "bg": "Основи на SEO",
      "en": "SEO fundamentals"
    },
    "summary": {
      "bg": "Направи конкретна страница за въпрос, който хората действително задават.",
      "en": "Make a specific page for a question people actually ask."
    },
    "theory": {
      "bg": "Оптимизацията за търсачки помага на хората и търсачките да намерят и разберат съдържанието ти. Намерението зад търсенето е по-полезно от списък с думи. Показванията показват видимост; кликванията и действията отговарят на други въпроси.",
      "en": "Search engine optimization helps people and search engines discover and understand your content. Search intent is more useful than a list of words. Impressions measure visibility; clicks and actions answer different questions."
    },
    "framework": {
      "bg": "Заявка → намерение → отговор на страницата → показвания и кликвания.",
      "en": "Query → intent → answer on the page → impressions and clicks."
    },
    "example": {
      "bg": "Организаторите на безплатна работилница чуват три пъти въпроса „Може ли да дойда без лаптоп?“. Началната страница казва само „Дигитално бъдеще за всички“.",
      "en": "Organizers of a free workshop hear “Can I come without a laptop?” three times. Their homepage only says “A digital future for everyone.”"
    },
    "decisionPrompt": {
      "bg": "Коя промяна непосредствено помага на търсещия?",
      "en": "Which change directly helps the person searching?"
    },
    "strongLabel": {
      "bg": "Добави ясна секция за нужното оборудване и какво предоставят организаторите.",
      "en": "Add a clear section about required equipment and what organizers provide."
    },
    "strongConsequence": {
      "bg": "Отговаряш на въпроса и даваш на посетителя основание да реши дали да се запише.",
      "en": "You answer the question and give the visitor a basis for deciding whether to register."
    },
    "weakLabel": {
      "bg": "Повтори „дигитална работилница“ десет пъти на началната страница.",
      "en": "Repeat “digital workshop” ten times on the homepage."
    },
    "weakConsequence": {
      "bg": "Честотата на думата не разрешава въпроса за лаптопа.",
      "en": "Repeating the phrase does not answer the laptop question."
    },
    "reflection": {
      "bg": "Кога много показвания и малко кликвания биха изисквали преглед на заглавието?",
      "en": "When would many impressions and few clicks prompt you to review the page title?"
    },
    "apply": {
      "bg": "Запиши три реални въпроса на аудиторията и избери коя страница трябва да отговори на всеки.",
      "en": "Record three real audience questions and choose which page should answer each one."
    }
  },
  "marketing-content": {
    "title": {
      "bg": "Маркетинг чрез съдържание",
      "en": "Content marketing"
    },
    "summary": {
      "bg": "Всяко съдържание има задача; форматът идва след нея.",
      "en": "Every piece of content has a job; the format comes later."
    },
    "theory": {
      "bg": "Видео може да привлича внимание, сравнителна таблица да помага при избор, а инструкция да намалява грешки след покупка. Не оценявай и трите по една и съща мярка. Преди да правиш нов материал, виж какво хората вече се опитват да свършат.",
      "en": "A video can draw attention, a comparison table can help someone choose, and instructions can prevent mistakes after purchase. Do not judge all three by the same metric. Before making something new, look at what people are trying to get done."
    },
    "framework": {
      "bg": "Задача на клиента → полезен формат → следващо действие → подходящ показател.",
      "en": "Customer task → useful format → next action → relevant measure."
    },
    "example": {
      "bg": "Малка фирма предлага доставка до офиси. Последните пет запитвания са за минимална поръчка и цена на доставка; рекламното видео не ги споменава.",
      "en": "A small business delivers to offices. Its last five inquiries ask about the minimum order and delivery fee; its promo video mentions neither."
    },
    "decisionPrompt": {
      "bg": "Какво ще направиш преди нов рекламен клип?",
      "en": "What would you make before filming another promotional clip?"
    },
    "strongLabel": {
      "bg": "Публикувай примерна поръчка с обща цена и условия.",
      "en": "Publish a sample order with the total price and terms."
    },
    "strongConsequence": {
      "bg": "Клиентът получава отговор точно на въпроса, който блокира поръчката му.",
      "en": "The customer gets the answer that was holding up their order."
    },
    "weakLabel": {
      "bg": "Пусни още едно видео с продуктите, без условия.",
      "en": "Release another product video without the terms."
    },
    "weakConsequence": {
      "bg": "Може да разшириш обхвата, но оставяш същата пречка пред поръчката.",
      "en": "It may reach more people, but it leaves the same barrier in place."
    },
    "reflection": {
      "bg": "Ако материалът е за сравнение на оферти, какво участие е по-смислено от гледанията?",
      "en": "If the content helps customers compare offers, what action matters more than views?"
    },
    "apply": {
      "bg": "Избери три свои материала и за всеки запиши въпрос, следващо действие и мярка.",
      "en": "Pick three pieces of content and record a question, a next action and a measure for each."
    }
  },
  "marketing-paid": {
    "title": {
      "bg": "Платена реклама: кога си струва?",
      "en": "Paid advertising: when is it worth it?"
    },
    "summary": {
      "bg": "Различавай оборот от печалба, преди да увеличиш бюджета.",
      "en": "Separate revenue from profit before you raise the budget."
    },
    "theory": {
      "bg": "ROAS е приходът, приписан на рекламата, разделен на рекламния разход. Не включва автоматично себестойност, доставка и връщания. Данните от рекламна платформа не показват сами колко продажби нямаше да се случат без рекламата.",
      "en": "ROAS is the revenue attributed to ads divided by ad spend. It does not automatically account for product costs, shipping or returns. Platform attribution does not, by itself, show how many sales would not have happened without the ads."
    },
    "framework": {
      "bg": "Провери разхода, приписания оборот и какво остава след променливите разходи.",
      "en": "Check spend, attributed revenue and what remains after variable costs."
    },
    "example": {
      "bg": "Реклама за 80 евро отчита 240 евро оборот. От поръчките остават 72 евро след стока и доставка, преди реклама.",
      "en": "An €80 campaign reports €240 in revenue. The orders contribute €72 after product and shipping costs, before advertising."
    },
    "decisionPrompt": {
      "bg": "Удвояваш ли бюджета при ROAS 3?",
      "en": "Would you double the budget at a reported ROAS of 3?"
    },
    "strongLabel": {
      "bg": "Не. Провери сметката и защо поръчките са приписани на рекламата.",
      "en": "No. Check the economics and how the sales were attributed."
    },
    "strongConsequence": {
      "bg": "Преди други разходи показаният принос след рекламата е минус 8 евро.",
      "en": "With these assumptions, the orders contribute negative €8 after advertising and before other costs."
    },
    "weakLabel": {
      "bg": "Да. За всяко евро реклама има три евро печалба.",
      "en": "Yes. Every euro spent brings in three euros of profit."
    },
    "weakConsequence": {
      "bg": "Смесваш оборота с печалбата и може да увеличиш загубата.",
      "en": "You are confusing revenue with profit and may expand the loss."
    },
    "reflection": {
      "bg": "Кое едно число би поискал още, преди да решиш за бюджета?",
      "en": "What single additional number would you ask for before deciding on the budget?"
    },
    "apply": {
      "bg": "Изчисли ROAS и принос след реклама за една примерна кампания. Напиши какво не можеш да заключиш.",
      "en": "Calculate ROAS and contribution after ads for a sample campaign. Write down what you cannot conclude."
    }
  },
  "marketing-analytics": {
    "title": {
      "bg": "Маркетинг анализ: къде спира клиентът?",
      "en": "Marketing analytics: where do people drop off?"
    },
    "summary": {
      "bg": "Намери стъпката, на която хората се отказват, без да отгатваш причината.",
      "en": "Find the step where people drop out without guessing why."
    },
    "theory": {
      "bg": "Конверсията за конкретна стъпка е делът от хората, които продължават от нея. Винаги назовавай знаменателя. Спадът сочи място за проверка, но не казва сам по себе си дали проблемът е доставка, доверие или техническа грешка.",
      "en": "Step conversion is the share who continue from a specific step. Always name the denominator. A drop-off points to where to look, not whether the cause was shipping costs, trust or a technical fault."
    },
    "framework": {
      "bg": "Събитие → брой хора → знаменател → проверка на една хипотеза.",
      "en": "Event → number of people → denominator → one hypothesis to test."
    },
    "example": {
      "bg": "От 60 души, които започват поръчка, 12 плащат. Клиентите виждат цената за доставка в последната стъпка.",
      "en": "Of 60 people who start an order, 12 pay. Customers see the shipping fee at the last step."
    },
    "decisionPrompt": {
      "bg": "Как ще използваш числото 20%?",
      "en": "How would you use the 20% figure?"
    },
    "strongLabel": {
      "bg": "Назови стъпката и провери кога клиентите се отказват спрямо показването на таксата.",
      "en": "Name the step and check when customers leave relative to seeing the fee."
    },
    "strongConsequence": {
      "bg": "Имаш обяснение за проверка, не обещание, че намаляването на таксата ще реши проблема.",
      "en": "You have an explanation to investigate, not proof that lowering the fee will solve the problem."
    },
    "weakLabel": {
      "bg": "Приеми, че рекламата не работи, и спри бюджета.",
      "en": "Assume the ad does not work and stop spending."
    },
    "weakConsequence": {
      "bg": "Нямаш достатъчно информация за причината; тези хора вече са започнали поръчка.",
      "en": "You do not know the cause; these people already started an order."
    },
    "reflection": {
      "bg": "Как ще различиш грешка при плащане от отказ заради доставка?",
      "en": "How would you separate a payment error from a decision not to pay for shipping?"
    },
    "apply": {
      "bg": "За фуния по твой избор запиши два броя, изчисли дела и добави една проверка, вместо присъда.",
      "en": "For a funnel of your choice, record two counts, calculate the rate and add one check rather than a verdict."
    }
  },
  "ai-foundations": {
    "title": {
      "bg": "Кога изобщо ти трябва ИИ?",
      "en": "When do you need AI at all?"
    },
    "summary": {
      "bg": "Избирай според задачата, данните и цената на грешката.",
      "en": "Choose based on the task, the data and the cost of error."
    },
    "theory": {
      "bg": "За точна сметка често стига формула. За чернова или натрупани свободни отговори ИИ може да помогне, ако човек проверява резултата. При чувствителни решения начинаещият трябва да започне без лични данни и без автоматично действие.",
      "en": "A formula often suffices for exact arithmetic. AI may help with a draft or many open-ended responses if a person checks the output. For sensitive decisions, start without personal data or automated action."
    },
    "framework": {
      "bg": "Опиши входа, очаквания резултат, възможната грешка и човека, който я хваща.",
      "en": "Name the input, expected result, possible error and the person who catches it."
    },
    "example": {
      "bg": "Екип трябва да сметне сумата на 40 платени такси и да групира анонимни въпроси за събитие.",
      "en": "A team must add up 40 payments and group anonymous questions about an event."
    },
    "decisionPrompt": {
      "bg": "Къде има смисъл да пробваш ИИ?",
      "en": "Where is AI worth trying?"
    },
    "strongLabel": {
      "bg": "Сумирай с формула; пробвай групиране само на анонимните въпроси и го прегледай.",
      "en": "Use a formula for the total. Try clustering only anonymous questions and review the groups."
    },
    "strongConsequence": {
      "bg": "Избираш инструмент според задачата; точният сбор не зависи от текстова прогноза.",
      "en": "The tool fits the task; an exact total does not depend on generated text."
    },
    "weakLabel": {
      "bg": "Въведи целия списък с имена и суми, за да направи ИИ и двете.",
      "en": "Submit the entire list of names and payments and let AI do both."
    },
    "weakConsequence": {
      "bg": "Добавяш ненужни лични данни и още един начин точната сметка да се обърка.",
      "en": "You add unnecessary personal data and another way to get the total wrong."
    },
    "reflection": {
      "bg": "Какво правиш, ако една група промени смисъла на оригиналните въпроси?",
      "en": "What if a category distorts the meaning of the original questions?"
    },
    "apply": {
      "bg": "Запиши три задачи и избери за всяка: правило, помощ от ИИ с проверка или човек без ИИ.",
      "en": "List three tasks and choose a rule, reviewed assistance from AI or a person without AI."
    }
  },
  "ai-genai": {
    "title": {
      "bg": "Генеративен ИИ: чернова, не доказателство",
      "en": "Generative AI: a draft, not proof"
    },
    "summary": {
      "bg": "Убедителният текст може да съдържа измислени подробности.",
      "en": "Convincing writing can contain invented details."
    },
    "theory": {
      "bg": "Генеративният модел създава текст, изображения или други резултати според подадения контекст. Не проверява по подразбиране обещанията, датите и числата. При работа с факти отдели създаването на черновата от проверката и редакцията.",
      "en": "A generative model produces text, images or other outputs from the context provided. It does not automatically verify promises, dates or numbers. When facts matter, separate drafting from checking and editing."
    },
    "framework": {
      "bg": "Дай проверени факти, отбележи липсващото, провери всяко ново твърдение, редактирай сам.",
      "en": "Supply verified facts, flag what is missing, verify every added claim and edit the result yourself."
    },
    "example": {
      "bg": "От бележките за работилница ИИ пише покана. Добавя сертификат, въпреки че в бележките има само дата, час и място.",
      "en": "AI drafts an invitation from workshop notes. It adds a certificate although the notes only give a date, time and location."
    },
    "decisionPrompt": {
      "bg": "Какво правиш със сертификата?",
      "en": "What do you do about the certificate?"
    },
    "strongLabel": {
      "bg": "Махни го от поканата и потвърди с организатора, ако е важен.",
      "en": "Remove it from the invitation and confirm with the organizer if it matters."
    },
    "strongConsequence": {
      "bg": "Не превръщаш предположение в обещание към участниците.",
      "en": "You do not turn an assumption into a promise to participants."
    },
    "weakLabel": {
      "bg": "Остави го: звучи вероятно и хората ще се мотивират.",
      "en": "Keep it: it sounds plausible and may motivate people."
    },
    "weakConsequence": {
      "bg": "Създаваш очакване без никакво основание.",
      "en": "You create an expectation with no basis."
    },
    "reflection": {
      "bg": "Кое в един текст можеш да редактираш по усет и кое изисква източник?",
      "en": "What can you edit by judgment, and what needs evidence?"
    },
    "apply": {
      "bg": "Вземи кратка чернова и раздели добавеното от модела на полезна редакция, непроверен факт и липсваща информация.",
      "en": "Take a short draft and classify the model's additions as useful editing, an unverified claim or missing information."
    }
  },
  "ai-prompting": {
    "title": {
      "bg": "Как да зададеш задача на ИИ",
      "en": "How to brief an AI assistant"
    },
    "summary": {
      "bg": "Вместо „направи го професионално“, кажи за кого е и по какво ще познаеш, че е готово.",
      "en": "Instead of “make it professional,” say who it is for and how you will judge the result."
    },
    "theory": {
      "bg": "Инструкцията задава работа, не гарантира качество. За да можеш да сравниш две чернови, дай еднакъв вход, ясни ограничения и критерии за приемане. Поискай моделът да отделя липсващите данни, вместо да ги дописва.",
      "en": "An instruction defines a task; it does not guarantee quality. To compare drafts, use the same input, clear constraints and acceptance criteria. Tell the model to flag missing details rather than invent them."
    },
    "framework": {
      "bg": "Вход → задача → аудитория → формат → ограничения → проверка.",
      "en": "Input → task → audience → format → constraints → review."
    },
    "example": {
      "bg": "Трябва ти кратък отговор на клиент, който пита кога ще получи поръчката. Имаш номер на пратка, но нямаш потвърдена дата.",
      "en": "You need a short reply to a customer asking when an order will arrive. You have a tracking number but no confirmed date."
    },
    "decisionPrompt": {
      "bg": "Коя инструкция пази клиента от подвеждащо обещание?",
      "en": "Which instruction avoids making a misleading promise?"
    },
    "strongLabel": {
      "bg": "„Дай линк за проследяване; не обещавай дата; кажи какво ще проверим.“",
      "en": "“Provide the tracking link; do not promise a date; say what we will check.”"
    },
    "strongConsequence": {
      "bg": "Поставяш проверима граница и оставяш решение на човека с достъп до фактите.",
      "en": "You set a checkable boundary and leave the decision to the person with access to the facts."
    },
    "weakLabel": {
      "bg": "„Отговори уверено и обещай бърза доставка.“",
      "en": "“Sound confident and promise fast delivery.”"
    },
    "weakConsequence": {
      "bg": "Сменяш тона, без да решаваш липсата на информация.",
      "en": "You change the tone without solving the information gap."
    },
    "reflection": {
      "bg": "Как би проверил дали резултатът изпълнява ограниченията?",
      "en": "How would you check whether the result meets the constraints?"
    },
    "apply": {
      "bg": "Напиши две версии на инструкция за една задача. Сравни резултатите по три предварително определени критерия.",
      "en": "Write two instructions for the same task. Compare the outputs against three criteria you set in advance."
    }
  },
  "ai-ethics": {
    "title": {
      "bg": "ИИ и отговорност: кой взема решението?",
      "en": "AI and accountability: who makes the decision?"
    },
    "summary": {
      "bg": "Уточни какво знае системата, кого засяга и кой може да я спре.",
      "en": "Name what the system knows, whom it affects and who can stop it."
    },
    "theory": {
      "bg": "Употребата, не името на инструмента, определя последиците. Грешен отговор за работно време и грешно решение за допускане до обучение са различни рискове. За конкретни задължения проверявай приложимия официален текст, не преразказ от модел.",
      "en": "The use, not the name of the tool, determines the consequences. A wrong opening time and an incorrect decision about admission to a course carry different risks. Check official texts for actual obligations, not a model's summary."
    },
    "framework": {
      "bg": "Данни → засегнати хора → възможна вреда → човешка проверка → спиране и поправка.",
      "en": "Data → affected people → possible harm → human review → stop and correct."
    },
    "example": {
      "bg": "Организатори искат ИИ да подрежда кандидати и автоматично да отказва на тези под определен резултат. Не знаят как моделът оценява непълна кандидатура.",
      "en": "Organizers want AI to rank applicants and automatically reject people below a score. They do not know how it handles incomplete applications."
    },
    "decisionPrompt": {
      "bg": "Кой е разумният първи тест?",
      "en": "What would be a reasonable first test?"
    },
    "strongLabel": {
      "bg": "Изпробвай критерии с измислени кандидатури; остави реалните решения при хора.",
      "en": "Test explicit criteria on fictional applications; keep real decisions with people."
    },
    "strongConsequence": {
      "bg": "Можеш да откриеш грешки без автоматично да лишаваш някого от възможност.",
      "en": "You can expose errors without automatically excluding anyone."
    },
    "weakLabel": {
      "bg": "Автоматизирай отказите, щом средният резултат изглежда нормален.",
      "en": "Automate rejections once the average score looks normal."
    },
    "weakConsequence": {
      "bg": "Средният резултат не показва грешките при отделни хора или групи.",
      "en": "The average does not reveal errors affecting particular people or groups."
    },
    "reflection": {
      "bg": "Ако система се обърка, как засегнатият човек може да поиска преглед?",
      "en": "If a system makes a mistake, how can the affected person request a review?"
    },
    "apply": {
      "bg": "За една употреба напиши какво инструментът не може да прави и кой подписва крайното решение.",
      "en": "For one use case, name what the tool must not do and who owns the final decision."
    }
  },
  "ai-agents": {
    "title": {
      "bg": "ИИ агенти: кога да действат и кога да спрат?",
      "en": "AI agents: when should they act or stop?"
    },
    "summary": {
      "bg": "Автоматичното действие се проектира с ограничения, не само с добра инструкция.",
      "en": "Automated action needs safeguards, not just a good instruction."
    },
    "theory": {
      "bg": "Агентът може да избира стъпки, да чете данни и да използва инструменти. Не му давай права за действие, ако задачата изисква само подредба или чернова. Тествай липсващи данни, дубликати и неочаквани входове, преди да свържеш истински акаунт.",
      "en": "An agent may choose steps, read data and use tools. Do not grant the power to act when the job only needs sorting or drafting. Test missing values, duplicates and unexpected inputs before connecting a real account."
    },
    "framework": {
      "bg": "Ограничи права → тествай с примери → регистрирай действията → изисквай одобрение при важна стъпка.",
      "en": "Limit permissions → test with examples → log actions → require approval at important steps."
    },
    "example": {
      "bg": "Фирма иска да сортира сигнали за забавени доставки. Някои писма са дублирани; в едно липсва номер на поръчката.",
      "en": "A business wants to sort delayed-delivery reports. Some messages are duplicates; one has no order number."
    },
    "decisionPrompt": {
      "bg": "Какви права да има първата версия?",
      "en": "What permissions should the first version have?"
    },
    "strongLabel": {
      "bg": "Само да предлага група и чернова; човек проверява и изпраща.",
      "en": "Only suggest a group and draft; a person reviews and sends."
    },
    "strongConsequence": {
      "bg": "Непълен или дублиран сигнал не предизвиква автоматично действие по грешната поръчка.",
      "en": "An incomplete or duplicate report does not automatically trigger action on the wrong order."
    },
    "weakLabel": {
      "bg": "Дай право да изпраща съобщения и да променя статуса по всяка поръчка.",
      "en": "Let it send messages and change every order's status."
    },
    "weakConsequence": {
      "bg": "Грешната класификация се превръща в действие, което засяга клиент.",
      "en": "A classification error becomes an action that affects a customer."
    },
    "reflection": {
      "bg": "Коя грешка трябва да спре процеса вместо да се скрие в отчета?",
      "en": "Which error should stop the workflow rather than be hidden in its report?"
    },
    "apply": {
      "bg": "Начертай три стъпки за една автоматизация и посочи къде човек трябва да реши.",
      "en": "Sketch three steps for an automation and mark where a person must decide."
    }
  },
  "finance-unit-economics-basics": {
    "title": {
      "bg": "Какво остава от една поръчка?",
      "en": "What does one order contribute?"
    },
    "summary": {
      "bg": "Първо сметни приноса от една продажба, после целия бизнес.",
      "en": "Calculate the contribution from one sale before scaling up to the whole business."
    },
    "theory": {
      "bg": "Икономиката на единица започва с избора на единица: поръчка, клиент или абонамент. От нетния приход изваждаш променливите разходи за същата единица. Остатъкът е принос към постоянните разходи, не чиста печалба.",
      "en": "Unit economics starts by choosing a unit: an order, customer or subscription. Subtract the variable costs for that same unit from net revenue. The result contributes to fixed costs; it is not net profit."
    },
    "framework": {
      "bg": "Единица → нетен приход → променливи разходи → принос.",
      "en": "Unit → net revenue → variable costs → contribution."
    },
    "example": {
      "bg": "Комплект струва 18 евро. Материалите са 6, опаковката 1, плащането 1 и доставката 4 евро. Наемът е 120 евро месечно.",
      "en": "A kit sells for €18. Materials cost €6, packaging €1, payment fees €1 and delivery €4. Rent is €120 a month."
    },
    "decisionPrompt": {
      "bg": "Какво знаем за една поръчка?",
      "en": "What do we know about one order?"
    },
    "strongLabel": {
      "bg": "Остават 6 евро за покриване на постоянни разходи.",
      "en": "The order contributes €6 toward fixed costs."
    },
    "strongConsequence": {
      "bg": "При тези условия 20 поръчки покриват само наема; за печалбата трябват и другите разходи.",
      "en": "At this rate 20 orders cover rent alone; profit depends on the other costs too."
    },
    "weakLabel": {
      "bg": "Печалбата е 12 евро, защото изваждаме само материалите.",
      "en": "Profit is €12 because only materials count."
    },
    "weakConsequence": {
      "bg": "Пропускаш три променливи разхода и надценяваш приноса.",
      "en": "You miss three variable costs and overestimate the contribution."
    },
    "reflection": {
      "bg": "Кой разход често ще пропуснеш, ако продуктът се връща?",
      "en": "Which cost might you miss when a product is returned?"
    },
    "apply": {
      "bg": "Изчисли приноса на една примерна поръчка и отбележи какво не влиза в сметката.",
      "en": "Calculate one sample order's contribution and note what the calculation excludes."
    }
  },
  "finance-ltv-cac": {
    "title": {
      "bg": "Колко струва клиентът и кога си връщаш разхода?",
      "en": "What does a customer cost, and when do you earn it back?"
    },
    "summary": {
      "bg": "CAC, LTV и срокът за възвръщане отговарят на различни въпроси.",
      "en": "CAC, LTV and payback answer different questions."
    },
    "theory": {
      "bg": "CAC е разходът за привличане на един нов клиент. LTV оценява стойността му за целия период, като трябва да уточниш дали смяташ по приход или принос. Срокът за възвръщане показва кога натрупаният принос покрива CAC; полезен е дори когато бъдещото задържане още е неизвестно.",
      "en": "CAC measures what it costs to gain one new customer. LTV estimates lifetime value; state whether you mean revenue or contribution. Payback is when cumulative contribution covers CAC and is useful even when future retention is unknown."
    },
    "framework": {
      "bg": "Група нови клиенти → общ разход → принос през времето → чувствителност към отпадане.",
      "en": "Acquisition cohort → total cost → contribution over time → sensitivity to churn."
    },
    "example": {
      "bg": "Кампания от 600 евро привлича 20 платили. Месечният принос е 10 евро на клиент, но още нямаш данни за задържането.",
      "en": "A €600 campaign brings in 20 paying customers. Monthly contribution is €10 per customer, but retention is not yet known."
    },
    "decisionPrompt": {
      "bg": "Кое заключение е защитимо?",
      "en": "Which conclusion can you defend?"
    },
    "strongLabel": {
      "bg": "CAC е 30 евро; възвръщането е около три месеца само ако приносът се задържи.",
      "en": "CAC is €30; payback is about three months only if the contribution holds."
    },
    "strongConsequence": {
      "bg": "Даваш число с изрично допускане, което можеш да провериш по групи клиенти.",
      "en": "You give an estimate with an explicit assumption you can check by cohort."
    },
    "weakLabel": {
      "bg": "LTV е 120 евро, защото всички ще плащат една година.",
      "en": "LTV is €120 because everyone will keep paying for a year."
    },
    "weakConsequence": {
      "bg": "Обявяваш неизвестното задържане за установен факт.",
      "en": "You treat unknown retention as an established fact."
    },
    "reflection": {
      "bg": "Какво става със срока, ако половината клиенти се откажат след първия месец?",
      "en": "What happens to payback if half the customers leave after month one?"
    },
    "apply": {
      "bg": "Посочи група, цена за привличане и две допускания, от които зависи сметката.",
      "en": "Name the cohort, acquisition cost and two assumptions that affect the calculation."
    }
  },
  "finance-burn-runway": {
    "title": {
      "bg": "За колко месеца стигат парите?",
      "en": "How many months will the cash last?"
    },
    "summary": {
      "bg": "Следи парите, с които действително разполагаш, не само отчетения оборот.",
      "en": "Track available cash, not just recorded sales."
    },
    "theory": {
      "bg": "Нетният паричен отлив е платеното минус полученото за периода. При устойчив среден отлив паричният резерв, разделен на отлива, дава ориентир за оставащите месеци. Закъснели плащания и еднократни разходи могат да направят средното подвеждащо.",
      "en": "Net cash burn is cash paid out minus cash received over a period. If burn is stable, cash on hand divided by burn estimates the runway. Late payments and one-off spending can make the average misleading."
    },
    "framework": {
      "bg": "Начална наличност → реални постъпления → реални плащания → остатък при два сценария.",
      "en": "Opening balance → cash collected → cash paid out → closing cash in two scenarios."
    },
    "example": {
      "bg": "Наличните пари са 12 000 евро. Плащаш по 5 000 месечно и получаваш 3 000. Основен клиент предупреждава за забавяне.",
      "en": "You have €12,000. You pay €5,000 per month and collect €3,000. A major customer warns payment may be late."
    },
    "decisionPrompt": {
      "bg": "Какво ще запишеш като резерв?",
      "en": "What runway would you report?"
    },
    "strongLabel": {
      "bg": "При обичайния отлив са около 6 месеца; изчисли отделно месеца със забавеното плащане.",
      "en": "At the usual burn it is about six months; model the month with the late payment separately."
    },
    "strongConsequence": {
      "bg": "Различаваш ориентир от обещание, че парите винаги стигат.",
      "en": "You distinguish an estimate from a guarantee that the cash will last."
    },
    "weakLabel": {
      "bg": "Шест месеца със сигурност, защото фактурите вече са издадени.",
      "en": "Six months for sure, since the invoices have already been issued."
    },
    "weakConsequence": {
      "bg": "Издадена фактура не е постъпление по сметката.",
      "en": "An issued invoice is not cash in the bank."
    },
    "reflection": {
      "bg": "Кое плащане би променило първо плана ти, ако закъснее?",
      "en": "Which late payment would first force you to change the plan?"
    },
    "apply": {
      "bg": "Направи таблица за три месеца с нормален и забавен приход. Посочи месец с най-малко налични пари.",
      "en": "Build a three-month cash table with normal and late receipts. Identify the month with the lowest balance."
    }
  },
  "finance-pricing-power": {
    "title": {
      "bg": "Ще останат ли клиентите, ако вдигнеш цената?",
      "en": "Will customers stay if you raise the price?"
    },
    "summary": {
      "bg": "Контекстът и алтернативите обясняват готовността за плащане.",
      "en": "Context and alternatives explain willingness to pay."
    },
    "theory": {
      "bg": "Ценова сила означава способност да промениш цената, без загубата на продажби да обезсмисли промяната. Зависи от стойността за определени клиенти и разхода им да преминат към алтернатива. Сравнявай принос, не само брой поръчки.",
      "en": "Pricing power means being able to change price without losing enough sales to undo the benefit. It depends on value to a customer segment and what switching costs them. Compare contribution, not just order counts."
    },
    "framework": {
      "bg": "Опиши сегмента, алтернативата, цената, приноса и поведението, което ще измериш.",
      "en": "Define the segment, alternative, price, contribution and behavior you will measure."
    },
    "example": {
      "bg": "Офис клиенти плащат 10 евро за доставка. Част от тях ценят гарантиран час, защото иначе трябва да оставят човек да чака.",
      "en": "Office customers pay €10 for delivery. Some value a guaranteed slot because otherwise someone must wait around."
    },
    "decisionPrompt": {
      "bg": "Кое проверява готовност за плащане за тази полза?",
      "en": "What would test willingness to pay for that benefit?"
    },
    "strongLabel": {
      "bg": "Предложи ясно разграничена услуга с гарантиран час и проследи реалния избор.",
      "en": "Offer a clearly separate guaranteed-slot service and track actual choices."
    },
    "strongConsequence": {
      "bg": "Виждаш дали клиентът избира да плати, без да объркваш цената с нова услуга.",
      "en": "You observe whether the customer pays for a specific added benefit."
    },
    "weakLabel": {
      "bg": "Вдигни цената за всички и приеми, че анкета е достатъчна.",
      "en": "Raise everyone's price and assume a survey is enough."
    },
    "weakConsequence": {
      "bg": "Намерението не е покупка; рискуваш да засегнеш и хората, които не ценят промяната.",
      "en": "Intent is not a purchase, and the change may affect customers who do not value the new offer."
    },
    "reflection": {
      "bg": "Какво ще решиш, ако продажбите паднат, но приносът се увеличи?",
      "en": "What would you decide if order count fell but contribution rose?"
    },
    "apply": {
      "bg": "Сравни две цени в учебен сценарий и опиши както прихода, така и приноса.",
      "en": "Compare two prices in a practice scenario and report both revenue and contribution."
    }
  },
  "finance-fundraising": {
    "title": {
      "bg": "Кога ти трябва външен капитал?",
      "en": "When do you need outside funding?"
    },
    "summary": {
      "bg": "Започни от етапа, който парите трябва да ти помогнат да достигнеш.",
      "en": "Start from the milestone the money should help you reach."
    },
    "theory": {
      "bg": "Инвестицията купува време и възможност, но може да означава дял и нови отговорности. Не е мерило за търсене. Сравни я с приходи от клиенти, по-малък тест или отлагане и формулирай какво ще научиш с допълнителните пари.",
      "en": "Investment buys time and options, but may come with ownership dilution and obligations. It is not proof of demand. Compare it with customer revenue, a smaller test or waiting, and name what the money will help you learn."
    },
    "framework": {
      "bg": "Етап → бюджет → доказателство → следващо решение → алтернатива.",
      "en": "Milestone → budget → evidence → next decision → alternative."
    },
    "example": {
      "bg": "Двама клиенти са готови за платен пилот. Екипът обмисля да търси инвестиция, преди да провери дали могат да изпълнят услугата.",
      "en": "Two customers are willing to try a paid pilot. The team considers raising investment before testing whether it can deliver."
    },
    "decisionPrompt": {
      "bg": "При ограничен риск каква е следващата проверка?",
      "en": "If the risk is manageable, what would you test next?"
    },
    "strongLabel": {
      "bg": "Проведи двата пилота с ясен разход и критерий за приемане.",
      "en": "Run the two pilots with a clear cost and acceptance criterion."
    },
    "strongConsequence": {
      "bg": "Придобиваш данни за изпълнението и готовността за плащане преди преговори за дял.",
      "en": "You gather evidence about delivery and willingness to pay before negotiating equity."
    },
    "weakLabel": {
      "bg": "Първо набери максималната сума, за да изглежда проектът сериозен.",
      "en": "Raise as much as possible first so the project looks serious."
    },
    "weakConsequence": {
      "bg": "Сумата не решава дали услугата работи и при каква себестойност.",
      "en": "The amount does not show whether delivery works or what it costs."
    },
    "reflection": {
      "bg": "Кое доказателство би те накарало да търсиш капитал, вместо да повториш пилота?",
      "en": "What evidence would make you raise money rather than repeat the pilot?"
    },
    "apply": {
      "bg": "Назови един следващ етап, разхода за него и най-малкия тест, който оправдава разхода.",
      "en": "Name the next milestone, its cost and the smallest test that would justify it."
    }
  },
  "digital-marketing-funnel": {
    "title": {
      "bg": "Дигитална маркетингова фуния",
      "en": "Digital marketing funnel"
    },
    "summary": {
      "bg": "Измервай последователните действия, не просто видимостта.",
      "en": "Measure actions along the path, not just visibility."
    },
    "theory": {
      "bg": "Фунията събира стъпките от първа среща до конкретна цел. Тя е скица за анализ, не правило, че всеки клиент следва една пътека. Сравнявай едни и същи групи и периоди.",
      "en": "A funnel maps the steps from first contact to a defined goal. It is an analysis tool, not a rule that every customer follows one path. Compare consistent groups and time periods."
    },
    "framework": {
      "bg": "Определи целта, дефинирай събитията и отбележи пропуснатите данни.",
      "en": "Set the goal, define events and mark missing data."
    },
    "example": {
      "bg": "От 200 посетители 40 отварят форма, 12 я изпращат. Потвърдени плащания не се мерят.",
      "en": "Of 200 visitors, 40 open a form and 12 submit it. Confirmed payments are not tracked."
    },
    "decisionPrompt": {
      "bg": "Какво знаем със сигурност?",
      "en": "What do we know for sure?"
    },
    "strongLabel": {
      "bg": "Отворилите формата са я изпратили в 30% от случаите.",
      "en": "Thirty percent of the people who opened the form submitted it."
    },
    "strongConsequence": {
      "bg": "Назоваваш стъпката, без да обявяваш изпратена форма за продажба.",
      "en": "You name the step without treating form submissions as sales."
    },
    "weakLabel": {
      "bg": "Имаме 6% конверсия до покупка.",
      "en": "We have a 6% purchase conversion rate."
    },
    "weakConsequence": {
      "bg": "12 от 200 са изпратени форми, не потвърдени плащания.",
      "en": "Twelve out of 200 counts form submissions, not confirmed payments."
    },
    "reflection": {
      "bg": "Какво събитие ти липсва, за да измериш истинската цел?",
      "en": "Which event is missing if you want to measure the actual goal?"
    },
    "apply": {
      "bg": "Начертай три последователни действия за своя идея и назови ясно какво броиш на всяка стъпка.",
      "en": "Map three actions for your own idea and name exactly what you count at each step."
    }
  },
  "digital-marketing-channels": {
    "title": {
      "bg": "Как избираш канал?",
      "en": "How do you choose a channel?"
    },
    "summary": {
      "bg": "Започни от мястото, където хората вземат решение.",
      "en": "Start where people make their decision."
    },
    "theory": {
      "bg": "Каналът има смисъл, когато достига конкретната аудитория в подходящ момент, с формат, който можеш да поддържаш. Харесванията не са достатъчни, ако целта е запитване. Не сравнявай несъпоставими действия като гледане и покупка.",
      "en": "A channel makes sense when it reaches the audience at the right moment in a format you can sustain. Likes are not enough if the aim is inquiries. Do not equate different actions like watching and buying."
    },
    "framework": {
      "bg": "Аудитория → поведение → канал → цел → тест с ограничен ресурс.",
      "en": "Audience → behavior → channel → goal → resource-limited test."
    },
    "example": {
      "bg": "Предлагаш доставка на обяд за малки офиси. От петима офис мениджъри четирима казват, че питат колеги за препоръки. Имаш два часа седмично.",
      "en": "You offer lunch delivery to small offices. Four of five office managers say they ask peers for recommendations. You have two hours a week."
    },
    "decisionPrompt": {
      "bg": "Кой първи тест най-добре проверява наученото?",
      "en": "Which first test makes the best use of what you heard?"
    },
    "strongLabel": {
      "bg": "Пробвай препоръки от познати офиси и преброй насрочените разговори.",
      "en": "Test referrals from offices you know and count booked conversations."
    },
    "strongConsequence": {
      "bg": "Проверяваш малък, изпълним канал с мярка за бизнес интерес.",
      "en": "You test a manageable channel with a measure of business interest."
    },
    "weakLabel": {
      "bg": "Отвори пет профила и сравнявай харесванията.",
      "en": "Open five accounts and compare likes."
    },
    "weakConsequence": {
      "bg": "Не проверяваш как тази група решава; разпиляваш ограниченото време.",
      "en": "You do not test how this audience decides, and you spread the limited time thin."
    },
    "reflection": {
      "bg": "Къде тази аудитория търси исторически доказателства или препоръка?",
      "en": "Where does this audience look for examples or referrals?"
    },
    "apply": {
      "bg": "Опиши един канал, една цел и праг, при който ще промениш опита.",
      "en": "Name one channel, one goal and a threshold that tells you to change the test."
    }
  },
  "management-1on1": {
    "title": {
      "bg": "Среща насаме: за какво служи?",
      "en": "What is a one-to-one for?"
    },
    "summary": {
      "bg": "Редовният разговор открива пречки, които общият отчет пропуска.",
      "en": "A regular conversation can uncover obstacles a group report misses."
    },
    "theory": {
      "bg": "Срещата насаме е за въпроси, подкрепа и обратна връзка, а не само за отчет на задачи. Можеш да излезеш с едно действие и срок, без да записваш лични подробности.",
      "en": "A one-to-one is for questions, support and feedback, not just a task report. You can leave with one action and date without documenting private details."
    },
    "framework": {
      "bg": "Как върви работата? Кое пречи? Кой ще направи какво и до кога?",
      "en": "How is the work going? What is in the way? Who will do what by when?"
    },
    "example": {
      "bg": "Член на екипа предава навреме, но в общите срещи вече не задава въпроси. Не знаеш защо.",
      "en": "A team member delivers on time but no longer asks questions in group meetings. You do not know why."
    },
    "decisionPrompt": {
      "bg": "Как започваш разговора?",
      "en": "How do you open the conversation?"
    },
    "strongLabel": {
      "bg": "Назови наблюдението и попитай какво би помогнало при следващата задача.",
      "en": "Describe what you observed and ask what would help with the next task."
    },
    "strongConsequence": {
      "bg": "Оставяш място човекът да обясни, вместо да тълкуваш намеренията му.",
      "en": "You give them room to explain instead of guessing at their intentions."
    },
    "weakLabel": {
      "bg": "Кажи на целия екип, че той е изгубил мотивация.",
      "en": "Tell the team that the person has lost motivation."
    },
    "weakConsequence": {
      "bg": "Представяш допускане за факт и затрудняваш честния разговор.",
      "en": "You present a guess as a fact and make an honest conversation harder."
    },
    "reflection": {
      "bg": "Коя договорка може да се проследи без лични подробности?",
      "en": "What agreement can be followed up without recording private details?"
    },
    "apply": {
      "bg": "Подготви два отворени въпроса и едно поле за следващо действие.",
      "en": "Prepare two open questions and one place to record the next action."
    }
  },
  "management-delegation": {
    "title": {
      "bg": "Делегиране с ясен резултат",
      "en": "Delegating with a clear outcome"
    },
    "summary": {
      "bg": "Дай право на избор в договорени граници.",
      "en": "Let people make choices inside agreed boundaries."
    },
    "theory": {
      "bg": "Делегирането прехвърля работа и част от решенията, но не отменя отговорността на ръководителя. Назови как изглежда готовото, какво може човекът да реши сам и кога да вдигне ръка.",
      "en": "Delegation hands over work and some decisions; it does not remove the manager's accountability. Explain what done looks like, which decisions are theirs and when to ask for help."
    },
    "framework": {
      "bg": "Резултат → граници → средства → кратка проверка → обратна връзка.",
      "en": "Outcome → boundaries → resources → short checkpoint → feedback."
    },
    "example": {
      "bg": "Нова колежка поема формата за събитие. Срокът е петък, но не е ясно дали може да премахва въпроси.",
      "en": "A new colleague takes over the event form. It is due Friday, but she does not know if she can remove questions."
    },
    "decisionPrompt": {
      "bg": "Как ще делегираш, без да диктуваш всеки ред?",
      "en": "How will you delegate without dictating every line?"
    },
    "strongLabel": {
      "bg": "Уточни задължителните полета, остави останалите на нейна преценка и прегледайте пробна версия в сряда.",
      "en": "Agree on required fields, leave the rest to her and review a sample on Wednesday."
    },
    "strongConsequence": {
      "bg": "Тя упражнява преценка, а рискът се хваща преди срока.",
      "en": "She exercises judgment and the team catches problems before the deadline."
    },
    "weakLabel": {
      "bg": "Кажи „оправи формата“ и я провери за първи път в петък.",
      "en": "Say “fix the form” and check it for the first time on Friday."
    },
    "weakConsequence": {
      "bg": "Думата „оправи“ скрива разминаване в очакванията до края.",
      "en": "“Fix” hides differing expectations until the end."
    },
    "reflection": {
      "bg": "Кое решение оставяш на човека и кое запазваш за себе си?",
      "en": "Which decision do you hand over, and which one do you keep?"
    },
    "apply": {
      "bg": "Напиши възлагане с едно изречение за резултата и едно за границите.",
      "en": "Write a handover with one sentence on the outcome and one on the boundaries."
    }
  },
  "pm-scope-triangle": {
    "title": {
      "bg": "Обхват, срок и бюджет",
      "en": "Scope, time and budget"
    },
    "summary": {
      "bg": "Когато промениш едно условие, покажи какво се измества.",
      "en": "When one constraint changes, show what has to move."
    },
    "theory": {
      "bg": "Обхватът са договорените резултати; срокът и бюджетът ограничават начина да стигнеш до тях. По-голям обхват при същите ресурси може да повиши риска за качеството. Не компенсирай с мълчаливо обещание.",
      "en": "Scope is what you agree to deliver. Time and budget constrain how you get there. More scope with the same resources may put quality at risk. Do not absorb the change through a silent promise."
    },
    "framework": {
      "bg": "Запиши промяната, измери ефекта, предложи реални варианти, договори решение.",
      "en": "Record the change, estimate its effect, offer real options and agree on a decision."
    },
    "example": {
      "bg": "За петък трябва да има форма и потвърждение. В сряда се появява искане за табло с отчети; няма допълнителен човек.",
      "en": "A form and confirmation are due Friday. On Wednesday someone requests a dashboard, with no extra staff."
    },
    "decisionPrompt": {
      "bg": "Кой отговор помага на екипа да вземе решение?",
      "en": "Which response helps the team make a decision?"
    },
    "strongLabel": {
      "bg": "Покажи две възможности: форма в петък и табло следващата седмица или нов срок и за двете.",
      "en": "Offer two options: form on Friday and dashboard next week, or a new date for both."
    },
    "strongConsequence": {
      "bg": "Даваш избор с последици, вместо да скриеш цената на промяната.",
      "en": "You offer a choice with consequences rather than hide the cost of the change."
    },
    "weakLabel": {
      "bg": "Обещай всичко в петък и решавай в последния момент.",
      "en": "Promise everything by Friday and decide at the last minute."
    },
    "weakConsequence": {
      "bg": "Екипът не знае кое да пази, ако времето свърши.",
      "en": "The team does not know what to protect if time runs out."
    },
    "reflection": {
      "bg": "Кое е неизменното условие и кой може да промени останалите?",
      "en": "Which constraint is fixed and who can change the others?"
    },
    "apply": {
      "bg": "Запиши три условия за свой проект и какво би намалил, ако срокът стане наполовина.",
      "en": "List three constraints for your project and what you would trim if time were cut in half."
    }
  },
  "pm-agile-vs-waterfall": {
    "title": {
      "bg": "Кога да работиш на етапи и кога на кратки цикли?",
      "en": "When to use sequential phases or short cycles?"
    },
    "summary": {
      "bg": "Избери подход според зависимостите и неизвестното.",
      "en": "Choose the approach based on dependencies and uncertainty."
    },
    "theory": {
      "bg": "Последователните етапи помагат, когато следваща дейност не може да започне без приета предходна. Кратките цикли помагат, когато можеш да тестваш рано и да смениш посоката. Един проект може да използва и двете.",
      "en": "Sequential phases help when the next activity needs an approved predecessor. Short cycles help when you can test early and adapt. A project can use both."
    },
    "framework": {
      "bg": "Назови твърдите зависимости, неизвестните решения и най-ранния безопасен тест.",
      "en": "Name hard dependencies, uncertain decisions and the earliest safe test."
    },
    "example": {
      "bg": "Локацията на събитие има фиксиран краен срок за договор. Отделно не знаеш дали хората ще разберат новата регистрация.",
      "en": "An event venue has a fixed contracting deadline. Separately, you do not know whether people will understand the new registration flow."
    },
    "decisionPrompt": {
      "bg": "Как ще организираш двете части?",
      "en": "How will you run the two parts?"
    },
    "strongLabel": {
      "bg": "Планирай договора по срокове, а формата пробвай с няколко души преди окончателния вариант.",
      "en": "Plan the contract against its deadlines, and test the form with a few people before finalizing it."
    },
    "strongConsequence": {
      "bg": "Спазваш зависимостта и получаваш ранна обратна връзка за неизвестното.",
      "en": "You respect the dependency and get early feedback where it is useful."
    },
    "weakLabel": {
      "bg": "Отложи договора и проверката на формата до края, за да са „заедно“.",
      "en": "Leave both the venue and the form test until the end so they stay “together.”"
    },
    "weakConsequence": {
      "bg": "Рискуваш срока на договора и не научаваш нищо навреме за формата.",
      "en": "You put the contract date at risk and learn nothing about the form in time."
    },
    "reflection": {
      "bg": "Кое допускане е най-евтино да провериш тази седмица?",
      "en": "Which assumption is cheapest to test this week?"
    },
    "apply": {
      "bg": "Раздели свой проект на една твърда зависимост и една задача, която може да се подобрява на цикли.",
      "en": "Split your project into a hard dependency and one task you can improve in cycles."
    }
  },
  "prompting-anatomy": {
    "title": {
      "bg": "Дай работна задача, не пожелание",
      "en": "Write a brief, not a wish"
    },
    "summary": {
      "bg": "Инструкцията трябва да може да се провери ред по ред.",
      "en": "You should be able to check the brief line by line."
    },
    "theory": {
      "bg": "Уточни какво има, какво искаш, читателя и границите. Един показателен пример често помага повече от пет прилагателни. Винаги оставяй начин моделът да посочи какво липсва.",
      "en": "Specify what you have, what you need, the reader and the boundaries. One relevant example often helps more than five adjectives. Always give the model a way to flag what is missing."
    },
    "framework": {
      "bg": "Факти → аудитория → резултат → пример → правило за неизвестното.",
      "en": "Facts → audience → output → example → rule for unknowns."
    },
    "example": {
      "bg": "Ученически екип има идея и шест наблюдения. Иска текст за представяне пред жури, без да обявява проучването за доказан пазар.",
      "en": "A student team has an idea and six observations. It needs a pitch for judges without claiming the market is proven."
    },
    "decisionPrompt": {
      "bg": "Коя инструкция е по-ясна?",
      "en": "Which brief is clearer?"
    },
    "strongLabel": {
      "bg": "„Направи 90 секунди; раздели фактите от допусканията; не добавяй числа.“",
      "en": "“Write for 90 seconds; separate facts from assumptions; do not add figures.”"
    },
    "strongConsequence": {
      "bg": "Уточняваш срок за изказа и проверима граница за твърденията.",
      "en": "You set a speaking length and a checkable limit on claims."
    },
    "weakLabel": {
      "bg": "„Направи текста въздействащ и убедителен.“",
      "en": "“Make it impactful and persuasive.”"
    },
    "weakConsequence": {
      "bg": "Без граници текстът може да звучи добре и да обещае твърде много.",
      "en": "Without boundaries, the result may sound good and claim too much."
    },
    "reflection": {
      "bg": "Кое едно изречение от твой пример показва желания тон?",
      "en": "Which sentence from your own example shows the tone you want?"
    },
    "apply": {
      "bg": "Препиши своя задача така, че друг човек да може да провери резултата без теб.",
      "en": "Rewrite a brief so another person could check the result without you."
    }
  },
  "prompting-chains": {
    "title": {
      "bg": "Раздели сложната задача на проверими стъпки",
      "en": "Break a complex prompt into checkable steps"
    },
    "summary": {
      "bg": "Не оставяй ранна грешка да стигне до крайния текст.",
      "en": "Do not let an early error reach the final text."
    },
    "theory": {
      "bg": "При по-сложна работа раздели извличането на факти, извода и редакцията. Дългият разговор сам по себе си не прави отговора по-точен. След всяка стъпка провери какво следва да се пренесе към следващата.",
      "en": "For more complex work, separate evidence extraction, interpretation and editing. A longer chat is not automatically more accurate. After each step, review what should carry forward."
    },
    "framework": {
      "bg": "Таблица от факти → човешка проверка → аргумент → финална редакция.",
      "en": "Evidence table → human check → argument → final edit."
    },
    "example": {
      "bg": "Три оферти използват различни единици. В една цена не е ясно дали е за месец или за цялото събитие.",
      "en": "Three quotes use different units. One does not say whether its price is monthly or for the whole event."
    },
    "decisionPrompt": {
      "bg": "Как използваш ИИ за сравнение?",
      "en": "How would you use AI to compare them?"
    },
    "strongLabel": {
      "bg": "Първо извади цените и единиците; маркирай неясното; сравнявай след потвърждение.",
      "en": "Extract prices and units first, flag unknowns and compare only after confirmation."
    },
    "strongConsequence": {
      "bg": "Не позволяваш удобното допускане да стане основа за бюджет.",
      "en": "A convenient guess does not become the basis for the budget."
    },
    "weakLabel": {
      "bg": "Поискай веднага да избере „най-евтината оферта“.",
      "en": "Ask it to pick “the cheapest quote” immediately."
    },
    "weakConsequence": {
      "bg": "Може да подреди коректно числата и да сравни грешни неща.",
      "en": "It can sort the numbers correctly while comparing the wrong things."
    },
    "reflection": {
      "bg": "Какво трябва да спре процеса преди извод?",
      "en": "What should stop the workflow before a conclusion?"
    },
    "apply": {
      "bg": "Раздели едно свое задание на три стъпки; добави критерий за преминаване след всяка.",
      "en": "Split one of your tasks into three steps and set a condition for moving past each one."
    }
  },
  "skills-ai-taste": {
    "title": {
      "bg": "Редакторска преценка при работа с ИИ",
      "en": "Editorial judgment when using AI"
    },
    "summary": {
      "bg": "Запази това, което помага на читателя да действа.",
      "en": "Keep what helps the reader act."
    },
    "theory": {
      "bg": "Гладкото изречение не е задължително полезно. Редакторският избор зависи от точността, гласа и задачата на читателя. Изхвърли обещания и украса, които добавят шум без нова информация.",
      "en": "A smooth sentence is not necessarily useful. Editorial judgment depends on accuracy, voice and what the reader needs to do. Cut promises and flourish that add noise without information."
    },
    "framework": {
      "bg": "Кой чете? Какво трябва да разбере? Какво трябва да може да направи?",
      "en": "Who is reading? What must they understand? What should they be able to do?"
    },
    "example": {
      "bg": "Поканата казва „преживяване, което ще промени бъдещето“, но пропуска час и дали трябва регистрация.",
      "en": "An invitation promises “an experience that will change the future” but omits the time and whether registration is required."
    },
    "decisionPrompt": {
      "bg": "Коя редакция е най-полезна?",
      "en": "Which edit is most useful?"
    },
    "strongLabel": {
      "bg": "Махни обещанието, добави потвърдения час и ясна стъпка за регистрация.",
      "en": "Remove the promise and add the confirmed time and a clear registration step."
    },
    "strongConsequence": {
      "bg": "Читателят разбира какво да направи, без да му продаваш несигурно обещание.",
      "en": "The reader can act without being sold an unsupported promise."
    },
    "weakLabel": {
      "bg": "Запази текста и добави още прилагателни.",
      "en": "Keep the copy and add more adjectives."
    },
    "weakConsequence": {
      "bg": "Тонът става по-силен, но задачата на читателя остава нерешена.",
      "en": "The language gets louder, but the reader's problem remains."
    },
    "reflection": {
      "bg": "Коя дума или изречение в черновата не добавя нищо?",
      "en": "Which word or sentence adds nothing to the draft?"
    },
    "apply": {
      "bg": "Съкрати своя чернова с една трета, като запазиш ключовите факти и следващото действие.",
      "en": "Cut a draft by a third while retaining every key fact and the next step."
    }
  },
  "skills-ai-verify": {
    "title": {
      "bg": "Провери твърдението, преди да го използваш",
      "en": "Verify a claim before you use it"
    },
    "summary": {
      "bg": "Проверявай първо твърденията, от които зависи решението.",
      "en": "Check the claims that drive the decision first."
    },
    "theory": {
      "bg": "Разграничавай официални данни, фирмени твърдения, анализи и собствени наблюдения. Една връзка не е доказателство, ако не съдържа посоченото число или сравнява друг период. Ако не можеш да провериш твърдение, маркирай го или го махни.",
      "en": "Separate official data, company claims, analysis and your own observations. A link is not evidence if the figure is missing or the period differs. If you cannot verify a claim, label it or remove it."
    },
    "framework": {
      "bg": "Твърдение → най-пряк източник → дата, единица и обхват → решение.",
      "en": "Claim → closest source → date, unit and scope → decision."
    },
    "example": {
      "bg": "ИИ предлага „80% от магазините приемат новия метод“. Посочената таблица е за 40 магазина в една анкета, не за всички.",
      "en": "AI suggests that “80% of shops accept the new method.” The table covers 40 shops in one survey, not the entire market."
    },
    "decisionPrompt": {
      "bg": "Как го вписваш в доклада?",
      "en": "How would you report it?"
    },
    "strongLabel": {
      "bg": "Назови анкетата, броя и годината, ако са проверени, и не обобщавай за всички.",
      "en": "Name the survey, sample and year if verified; do not generalize to all shops."
    },
    "strongConsequence": {
      "bg": "Превръщаш полезния резултат в ограничено и точно твърдение.",
      "en": "You retain the useful evidence with its proper limits."
    },
    "weakLabel": {
      "bg": "Остави „80% от магазините“, защото процентът е в таблицата.",
      "en": "Keep “80% of shops” because the percentage appears in the table."
    },
    "weakConsequence": {
      "bg": "Числото може да е вярно, но изречението представя грешна съвкупност.",
      "en": "The number may be right but the wording identifies the wrong population."
    },
    "reflection": {
      "bg": "Кое твърдение би променило решението ти, ако се окаже грешно?",
      "en": "Which claim would change your decision if it turned out to be wrong?"
    },
    "apply": {
      "bg": "Провери едно число от чернова и запиши какво точно измерва, кога и за кого.",
      "en": "Verify one number from a draft and record what it measures, when and for whom."
    }
  },
  "innovation-types": {
    "title": {
      "bg": "Три въпроса, преди да наречеш нещо иновация",
      "en": "Three questions before calling something an innovation"
    },
    "summary": {
      "bg": "Виж какво се променя, колко и за кого.",
      "en": "Ask what changes, by how much and for whom."
    },
    "theory": {
      "bg": "Иновацията е приложена промяна, която създава стойност, не само добра идея. Обектът може да е продукт, процес, организация, маркетинг или бизнес модел. Степента на новост и конкурентният път са отделни оси: радикална технология не е непременно подривна за пазара.",
      "en": "Innovation is a change put into use that creates value, not just a promising idea. It can affect a product, process, organization, marketing or business model. Novelty and competitive trajectory are separate dimensions: radical technology is not necessarily disruptive."
    },
    "framework": {
      "bg": "Опиши обекта, степента и пазарната траектория отделно. За всяка посочи доказателство.",
      "en": "Describe the object, degree and market trajectory separately. Name evidence for each."
    },
    "example": {
      "bg": "Работилница въвежда онлайн записване и намалява времето за обработка от 12 на 5 минути. Клиентите са същите.",
      "en": "A workshop introduces online booking and cuts processing time from 12 to 5 minutes. It serves the same customers."
    },
    "decisionPrompt": {
      "bg": "Какво показват данните?",
      "en": "What do the data show?"
    },
    "strongLabel": {
      "bg": "Има приложено подобрение на процеса. Няма доказателство, че се измества пазар.",
      "en": "A process improvement is in use. There is no evidence that it is displacing a market."
    },
    "strongConsequence": {
      "bg": "Изводът е свързан с измереното, без да се преувеличава.",
      "en": "The conclusion stays tied to what was measured."
    },
    "weakLabel": {
      "bg": "Иновацията е подривна, защото формата е дигитална.",
      "en": "It is disruptive because the form is digital."
    },
    "weakConsequence": {
      "bg": "Технологията сама по себе си не показва промяна в пазара.",
      "en": "The technology alone does not demonstrate a market shift."
    },
    "reflection": {
      "bg": "Как би доказал, че решение достига хора, които преди изобщо не са имали достъп?",
      "en": "How would you show that a solution reaches people who previously had no access?"
    },
    "apply": {
      "bg": "Класифицирай своя идея по трите оси и назови по една липсваща проверка.",
      "en": "Classify your idea along the three dimensions and name one missing check in each."
    }
  },
  "innovation-digital-transformation": {
    "title": {
      "bg": "Дигитална трансформация, не просто нов софтуер",
      "en": "Digital transformation, not just new software"
    },
    "summary": {
      "bg": "Провери дали са се променили процесът и решенията.",
      "en": "Check whether the process and decisions changed."
    },
    "theory": {
      "bg": "Дигитализирането на формуляр може да замени хартията. Трансформацията променя как хората работят, използват данни и носят отговорност. Гледай резултат като по-кратко чакане или по-малко повторно въвеждане, не броя нови инструменти.",
      "en": "Digitizing a form can replace paper. Transformation changes how people work, use data and take responsibility. Look for an outcome like shorter waiting or less re-entry, not the number of new tools."
    },
    "framework": {
      "bg": "Начертай сегашния процес, намери излишната стъпка, тествай промяна и сравни резултат.",
      "en": "Map the current process, find a redundant step, test a change and compare outcomes."
    },
    "example": {
      "bg": "Екип приема заявки онлайн, но ежедневно ги преписва в таблица и проверява статус по телефона.",
      "en": "A team accepts requests online, copies them into a spreadsheet every day and checks status by phone."
    },
    "decisionPrompt": {
      "bg": "Кое подобрение ще провериш първо?",
      "en": "What would you test first?"
    },
    "strongLabel": {
      "bg": "Един общ запис със статус; измери повторното въвеждане и времето до решение.",
      "en": "Use one shared record with status; measure re-entry and time to decision."
    },
    "strongConsequence": {
      "bg": "Проверяваш промяна в работния процес, не просто нов екран.",
      "en": "You are testing a workflow change, not just a new screen."
    },
    "weakLabel": {
      "bg": "Смени цветовете на формата и отчети трансформацията завършена.",
      "en": "Refresh the form's colors and report the transformation as complete."
    },
    "weakConsequence": {
      "bg": "Не отстраняваш двойната работа и нямаш измерен резултат.",
      "en": "You keep the duplicate work and have no measured outcome."
    },
    "reflection": {
      "bg": "Кой трябва да може да вижда статуса и кой може да го променя?",
      "en": "Who needs to see the status, and who should be able to change it?"
    },
    "apply": {
      "bg": "Избери повтарящ се процес и измери една загуба на време преди да предлагаш инструмент.",
      "en": "Pick a repeated workflow and measure one source of lost time before proposing a tool."
    }
  },
  "blackswan-why-plans-break": {
    "title": {
      "bg": "Видим риск или изненада?",
      "en": "A visible risk or a surprise?"
    },
    "summary": {
      "bg": "Не обещавай да предвидиш всичко; реши как ще реагираш.",
      "en": "Do not promise to predict everything; decide how you will respond."
    },
    "theory": {
      "bg": "Сивият носорог е сериозен риск, който виждаш, но подценяваш. Черният лебед е рядко, трудно предвидимо събитие с голям ефект, а не всеки проблем, който не си предвидил. Ранният сигнал и резервният процес са по-полезни от точната прогноза, която нямаш.",
      "en": "A gray rhino is a serious risk you can see but underestimate. A black swan is a rare, hard-to-predict event with major effects, not every problem you forgot to plan for. An early warning and a fallback are more useful than a precise forecast you do not have."
    },
    "framework": {
      "bg": "Представи си, че планът е пропаднал. Назови видимия сигнал, прага за действие и резервния процес.",
      "en": "Imagine the plan failed. Name the visible warning, the threshold for acting and the fallback."
    },
    "example": {
      "bg": "Доброволци разчитат на един QR код за вход в залата. В два пробни часа мрежата прекъсва за по десет минути.",
      "en": "Volunteers rely on one QR code for venue check-in. The network drops for ten minutes in each of two trials."
    },
    "decisionPrompt": {
      "bg": "Кое решение отговаря на наблюдението?",
      "en": "Which decision follows from the observation?"
    },
    "strongLabel": {
      "bg": "Въведи резервен вход при прекъсване и определи кой го задейства.",
      "en": "Set up a fallback for an outage and name who activates it."
    },
    "strongConsequence": {
      "bg": "Вече имаш сигнал за риск и можеш да подготвиш обратима реакция.",
      "en": "You already have a warning and can prepare a reversible response."
    },
    "weakLabel": {
      "bg": "Остави всичко; наречи евентуалния срив черен лебед.",
      "en": "Do nothing; call a future failure a black swan."
    },
    "weakConsequence": {
      "bg": "Рискът вече се е проявил на репетиция. Името не намалява опашката.",
      "en": "The problem already appeared in rehearsal. A label will not shorten the queue."
    },
    "reflection": {
      "bg": "Какво правиш, ако сигналът се окаже грешен или имаш непълни данни?",
      "en": "What will you do if the warning is false or the data are incomplete?"
    },
    "apply": {
      "bg": "За едно важно решение запиши сигнал, праг, отговорник и резервен ход.",
      "en": "For one important decision, record a warning, threshold, owner and fallback."
    }
  },
  "blackswan-antifragile": {
    "title": {
      "bg": "Устойчивост и учене от малки сътресения",
      "en": "Resilience and learning from small shocks"
    },
    "summary": {
      "bg": "Да се възстановиш не е същото като да се подобриш.",
      "en": "Recovering is not the same as improving."
    },
    "theory": {
      "bg": "Устойчивият процес запазва или възстановява основната услуга. Ако използваш обратната връзка от малки, контролирани сътресения, можеш да подобриш следващата версия. Това не е причина да излагаш хора на голям риск заради учене.",
      "en": "A resilient process maintains or restores the core service. Feedback from small, controlled disruptions can improve the next version. That is not a reason to expose people to serious harm in order to learn."
    },
    "framework": {
      "bg": "Ограничи мащаба, запиши наблюдението и тествай конкретна промяна след него.",
      "en": "Limit the scale, record what happened and test a specific change afterward."
    },
    "example": {
      "bg": "При тренировка с осем доброволци обратната връзка е, че при смяна на човек никой не знае къде са инструкциите.",
      "en": "In a rehearsal with eight volunteers, people report that no one knows where to find instructions during a handover."
    },
    "decisionPrompt": {
      "bg": "Как ще използваш сътресението за подобрение?",
      "en": "How can you use the disruption to improve the process?"
    },
    "strongLabel": {
      "bg": "Направи кратка карта за предаване на смяната и я провери на следващата тренировка.",
      "en": "Create a brief handover card and test it at the next rehearsal."
    },
    "strongConsequence": {
      "bg": "Превръщаш наблюдение в промяна с повторна проверка и малък риск.",
      "en": "You turn an observation into a change with a follow-up test and limited risk."
    },
    "weakLabel": {
      "bg": "Тествай хаос с всички участници на самото събитие.",
      "en": "Test confusion on all attendees during the actual event."
    },
    "weakConsequence": {
      "bg": "Оскъпяваш грешката, която можеш да провериш предварително в малък мащаб.",
      "en": "You raise the cost of a failure you could test earlier on a small scale."
    },
    "reflection": {
      "bg": "Как ще различиш по-добър процес от един успешен опит по случайност?",
      "en": "How will you distinguish an improved process from a single lucky trial?"
    },
    "apply": {
      "bg": "Избери малък, обратим тест и опиши как резултатът ще промени следващата версия.",
      "en": "Pick a small, reversible test and say how the outcome would change the next version."
    }
  }
};

export function withPathwayRevision(module: SubModule): SubModule {
  const x = revised[module.id];
  if (!x) return module;
  return { ...module,
    titleEn: x.title.en, titleBg: x.title.bg, summaryEn: x.summary.en, summaryBg: x.summary.bg,
    theoryEn: x.theory.en, theoryBg: x.theory.bg, frameworkEn: x.framework.en, frameworkBg: x.framework.bg,
    exampleEn: 'Practice scenario: ' + x.example.en, exampleBg: 'Учебен казус: ' + x.example.bg,
    reflectionEn: x.reflection.en, reflectionBg: x.reflection.bg,
  };
}

export const REVISED_MICROLESSONS: MicroLesson[] = Object.entries(revised).map(([id, x], index) => {
  const strong: MicroLessonDecisionOption = { labelEn: x.strongLabel.en, labelBg: x.strongLabel.bg,
    consequenceEn: x.strongConsequence.en, consequenceBg: x.strongConsequence.bg, verdict: 'strong' };
  const weak: MicroLessonDecisionOption = { labelEn: x.weakLabel.en, labelBg: x.weakLabel.bg,
    consequenceEn: x.weakConsequence.en, consequenceBg: x.weakConsequence.bg, verdict: 'weak' };
  return {
    subModuleId: id, storyEn: 'Practice scenario: ' + x.example.en, storyBg: 'Учебен казус: ' + x.example.bg,
    decisionPromptEn: x.decisionPrompt.en, decisionPromptBg: x.decisionPrompt.bg,
    options: index % 2 === 0 ? [strong, weak] : [weak, strong],
    reflectionEn: x.reflection.en, reflectionBg: x.reflection.bg,
    applyEn: x.apply.en, applyBg: x.apply.bg,
  };
});
