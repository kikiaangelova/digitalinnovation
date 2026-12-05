export interface LearnSection {
  titleEn: string;
  titleBg: string;
  bodyEn: string; // Markdown
  bodyBg: string; // Markdown
}

export interface StageLearnData {
  stageId: number;
  titleEn: string;
  titleBg: string;
  subtitleEn: string;
  subtitleBg: string;
  readMinutes: number;
  sections: LearnSection[];
}

/** Student-facing theory. All figures below are illustrative, not research results. */
const section = (titleBg: string, titleEn: string, bodyBg: string, bodyEn: string): LearnSection =>
  ({ titleBg, titleEn, bodyBg, bodyEn });

export const STAGE_LEARN_CONTENT: StageLearnData[] = [
  {
    stageId: 1,
    titleBg: 'Основи на дигиталните иновации',
    titleEn: 'Digital Innovation Basics',
    subtitleBg: 'Разграничи новата технология от промяната, която има стойност.',
    subtitleEn: 'Tell new technology apart from a change that creates value.',
    readMinutes: 5,
    sections: [
      section('Какво всъщност се променя?', 'What actually changes?',
        'Представи си, че един клуб качва хартиения си график като PDF. Сега графикът е достъпен онлайн, но при размяна на часове хората още звънят на треньора. Ако могат сами да проверят свободен час, да го заявят и да получат потвърждение, вече се променя начинът, по който се ползва услугата. Приложението не е аргумент. По-малко пропуснати тренировки може да е.',
        'Imagine a club puts its paper timetable online as a PDF. People can read it online, but still have to call their coach to swap a session. If they can see available slots, request one and get confirmation, the service itself works differently. Launching an app is not evidence of value. Fewer missed sessions might be.'),
      section('Идея, изобретение, иновация', 'Idea, invention and innovation',
        'Идеята е предложение какво може да се направи. Изобретението е ново техническо решение. Иновацията е ново или значително подобрено решение, което вече се използва. Не всичко ново за екипа е иновация. Сравнявай с това, което хората правят сега, и обясни коя промяна е съществена. Тя може да е в услугата, в процеса или в начина, по който бизнесът печели.',
        'An idea is a suggestion about what could be done. An invention is a new technical solution. An innovation is a new or substantially improved solution that is put into use. Not every change that is new to your team is an innovation. Compare it with what people do today and explain what changes materially. It could be the service, the process or how the business makes money.'),
      section('Започни от наблюдение', 'Start with an observation',
        'Запиши кой среща трудност, кога и как я решава днес. После отдели факта от предположението. „Треньорът получи 18 съобщения за смяна на час тази седмица“ е наблюдение. „Всички предпочитат приложение“ е допускане. Преди да избираш технология, провери дали тези съобщения създават реален проблем и за кого.',
        'Record who runs into difficulty, when it happens and how they deal with it today. Then separate facts from assumptions. “The coach received 18 requests to reschedule this week” is an observation. “Everyone would prefer an app” is an assumption. Before choosing technology, find out whether those messages create a real problem, and for whom.'),
      section('Пример: свободните часове', 'Example: available slots',
        'В измислен клуб половината от 18 съобщения са само въпроси за свободни часове. Екипът първо пробва общ календар с актуални часове и записва колко въпроса остават. Ако въпросите намалеят, но не и пропуснатите тренировки, календарът е решил едно затруднение, не всички. Следващото решение зависи от това кой проблем е по-важен.',
        'At a hypothetical club, half the 18 messages are just questions about availability. The team tries an up-to-date shared calendar and counts how many queries still come in. If fewer people ask but missed sessions stay the same, the calendar solved one problem, not both. The next decision depends on which problem matters more.'),
      section('Провери разбирането си', 'Check your understanding',
        'Назови една промяна в услуга, която познаваш. Кое точно е различно за ползвателя? С какво ще сравниш резултата? Ако единственото доказателство е „вече е онлайн“, още не знаеш дали има стойност.',
        'Name one change to a service you know. What is different for the user? What will you compare the result against? If your only evidence is “it’s online now”, you do not yet know whether it creates value.'),
    ],
  },
  {
    stageId: 2,
    titleBg: 'Анализ на индустрията и конкуренцията',
    titleEn: 'Industry & Competitor Analysis',
    subtitleBg: 'Виж какво клиентът избира днес и защо би го сменил.',
    subtitleEn: 'Find out what customers choose today and why they might switch.',
    readMinutes: 5,
    sections: [
      section('С какво се сравняваш?', 'What are people comparing you with?',
        'Ако предлагаш резервации за тренировки, клиентът не сравнява само два сайта. Сравнява и с това да пише на треньора, да звънне или да си остане със стария час. Пропуснеш ли тези варианти, можеш да направиш отличен продукт за сравнение, което никой не прави.',
        'If you offer training bookings, the customer does not just compare two websites. They can message the coach, call, or stick with their usual slot. Miss those alternatives and you may polish a product for a comparison nobody makes.'),
      section('Конкурент, заместител и бариера', 'Competitors, substitutes and barriers',
        'Прекият конкурент предлага сходна услуга на същата група. Заместителят върши същата работа по друг начин. Бариерата за смяна е всичко, което клиентът губи или трябва да пренареди: време, доверие, навик, история на резервациите. Мрежов ефект има, когато участието на други хора променя полезността за теб. Самият брой регистрации не доказва такъв ефект.',
        'A direct competitor offers a similar service to the same group. A substitute gets the same job done another way. A switching barrier is what customers have to give up or rearrange: time, trust, habits or booking history. A network effect exists when other people’s participation changes the value you get. A large sign-up count alone does not establish one.'),
      section('Сравни една и съща задача', 'Compare the same job',
        'Избери една група и типична задача, например „искам да преместя утрешната тренировка“. Запиши как я решава с пряк конкурент, със заместител и без промяна. Ползвай критерии от разговори или наблюдение: време, цена, надеждно потвърждение. Отбележи кое знаеш от първа ръка и кое е мнение. После избери едно различие, което си струва да провериш.',
        'Pick one group and a typical job, such as “I need to move tomorrow’s session.” Record how they handle it with a direct competitor, with a substitute and by doing nothing. Compare criteria drawn from interviews or observation: time, price, reliable confirmation. Mark which claims you have checked yourself and which are opinions. Pick one difference to test.'),
      section('Пример: две минути не решават всичко', 'Example: two minutes is not the whole story',
        'В измислен тест календарът показва 4 свободни часа за две минути. В чата отговорът идва след 30 минути, но треньорът предлага час при подходящата група. Ако родителят цени именно тази сигурност, по-бързият календар не е автоматично по-добър. Провери дали календарът може да показва и за коя група е свободният час.',
        'In a hypothetical test, the calendar shows four open slots in two minutes. A chat reply takes 30 minutes, but the coach offers a place in the right group. If that certainty is what the parent values, the faster calendar is not necessarily better. Test whether the calendar can also show which group each slot is for.'),
      section('Провери разбирането си', 'Check your understanding',
        'Назови най-силната алтернатива на твоята идея и нещо, което тя прави по-добре от теб. Какво трябва да видиш от реален клиент, за да повярваш, че би я сменил?',
        'Name the strongest alternative to your idea and one thing it does better than you. What would you need to see a real customer do before believing they would switch?'),
    ],
  },
  {
    stageId: 3,
    titleBg: 'Стартъп идея и стойностно предложение',
    titleEn: 'Startup Idea & Value Proposition',
    subtitleBg: 'Провери проблема с хората, които го имат, преди да предлагаш решение.',
    subtitleEn: 'Check the problem with the people who face it before proposing a solution.',
    readMinutes: 6,
    sections: [
      section('Не питай „Харесва ли ти идеята?“', 'Don’t ask “Do you like the idea?”',
        'Много хора ще кажат „да“, защото не искат да те разочароват. По-полезно е да попиташ „Разкажи ми за последния път, когато трябваше да смениш тренировка. Какво направи? Колко време отне?“. Интересуват те конкретните действия. Ако досега човекът не е търсил решение, разбери защо.',
        'People often say yes because they do not want to disappoint you. Ask instead: “Tell me about the last time you needed to reschedule. What did you do? How long did it take?” You are looking for actual behaviour. If they have never tried to solve the problem, find out why.'),
      section('За кого и каква промяна?', 'Who benefits, and what gets better?',
        'Клиентският сегмент е група хора със сходна нужда в сходна ситуация. Ползвателят и платецът може да са различни: родителят си урежда час, а клубът плаща за услугата. Стойностното предложение казва какво ще може човекът да направи по-добре от днес. „Има календар и известия“ описва функции. „Знам дали има място в групата, преди да тръгна“ описва полза.',
        'A customer segment is a group with a similar need in a similar situation. The user and buyer may differ: a parent books a slot, while the club pays for the service. A value proposition says what someone can do better than today. “It has a calendar and alerts” lists features. “I know if there is a place in the group before I leave” describes a benefit.'),
      section('Попълни канавата с това, което знаеш', 'Use evidence in the Value Proposition Canvas',
        'В канавата на стойностното предложение започни от клиента: какво се опитва да свърши, какво го затруднява и какъв резултат търси. После свържи всяко избрано затруднение с конкретна част от предложението. Отбележи кое знаеш от наблюдение и кое остава за проверка. Няма нужда всички полета да изглеждат завършени.',
        'Start the Value Proposition Canvas with the customer: what are they trying to get done, what makes it difficult and what outcome do they want? Then connect each difficulty you choose to address to part of the offer. Mark what you have observed and what you still need to test. The canvas does not have to look finished.'),
      section('Пример: проблемът се оказва друг', 'Example: the problem turns out to be different',
        'При шест измислени интервюта един родител се оплаква от чакането. Четирима описват, че не знаят към коя група да се насочат. Това не доказва пазар, но дава повод да промениш следващия тест: покажи налични места по групи, вместо да разработваш още известия.',
        'In six hypothetical interviews, one parent complains about waiting. Four describe not knowing which group to choose. That does not prove a market. It does give you a reason to change your next test: show places by group instead of developing more notifications.'),
      section('Провери разбирането си', 'Check your understanding',
        'Опиши една група, една ситуация и едно действие, което хората вече предприемат. Напиши предложението си в едно изречение. Подчертай частта, за която нямаш доказателство. Тя е кандидат за следващата проверка.',
        'Describe one group, one situation and one action people already take. Write your offer in one sentence. Underline the part you cannot back up yet. That is a candidate for your next test.'),
    ],
  },
  {
    stageId: 4,
    titleBg: 'Продуктов дизайн (MVP)',
    titleEn: 'Product Design (MVP)',
    subtitleBg: 'Направи първа работеща версия, когато знаеш какво искаш да провериш.',
    subtitleEn: 'Make a first working version when you know what you need to test.',
    readMinutes: 6,
    sections: [
      section('Първо въпросът, после версията', 'Question first, version second',
        'Ако още не знаеш дали проблемът е реален, не започвай с цял продукт. Интервю или наблюдение може да е достатъчно, за да решиш има ли смисъл да продължиш. MVP има смисъл, когато въпросът е дали човек ще използва предложението ти в реална ситуация, а не само дали разбира екрана.',
        'If you do not know whether the problem is real, do not start with a whole product. An interview or observation may be enough to decide whether to go further. An MVP makes sense when you need to learn whether someone will use your offer in a real situation, not just whether they understand a screen.'),
      section('Прототипът и MVP не са едно и също', 'A prototype and an MVP do different jobs',
        'Прототипът показва как може да работи предложението, без непременно да предоставя услугата. Минималният жизнеспособен продукт (MVP) е първа работеща версия, която предоставя основната полза на избрана група. Част от работата може да е ръчна. „Минимален“ не означава, че може да подвежда хората или да не пази информацията, която са ти поверили.',
        'A prototype shows how the offer might work without necessarily delivering the service. A minimum viable product (MVP) is a first working version that delivers the main benefit to a chosen group. Some work can be done manually. “Minimum” does not mean you can mislead people or mishandle the information they entrust to you.'),
      section('Напиши правилото, преди да тестваш', 'Write the decision rule before the test',
        'Запиши допускането, действието, което ще измериш, срока и прага за решение. Пример: „За една седмица поне 5 от 10 поканени родители ще потвърдят смяна на час през нас, без да пишат отделно на треньор“. В бизнес канавата отбележи за кого е проверката, кой изпълнява услугата и какво струва. След теста запиши какво ще запазиш или промениш.',
        'Write down the assumption, the action you will count, the time frame and the decision threshold. Example: “Within one week, at least five of ten invited parents will confirm a rescheduled slot with us without having to message the coach.” Use the Business Model Canvas to note who the test is for, who delivers the service and what it costs. Afterward, record what you will keep or change.'),
      section('Пример: една група, една седмица', 'Example: one group, one week',
        'Измислен клуб предлага реални свободни часове в обикновен календар и потвърждава заявките ръчно. Четирима от десет поканени потвърждават, а двама започват и спират, защото не виждат условията при отказ. Прагът не е достигнат. Следващият тест показва условията по-рано, без екипът да поръчва автоматизация.',
        'A hypothetical club lists real slots in a simple calendar and confirms requests manually. Four of ten invitees confirm; two start and stop because they cannot see the cancellation terms. The threshold is not met. The next test shows the terms earlier rather than commissioning automation.'),
      section('Провери разбирането си', 'Check your understanding',
        'Ако можеш да тестваш едно допускане тази седмица, кое ще избереш? Какво ще предоставиш на хората, какво ще измериш и какво число би те накарало да промениш посоката?',
        'If you can test one assumption this week, which will you choose? What will you deliver, what will you measure and what result would make you change direction?'),
    ],
  },
  {
    stageId: 5,
    titleBg: 'Бизнес модел и маркетинг стратегия',
    titleEn: 'Business Model & Marketing Strategy',
    subtitleBg: 'Свържи стойност, разходи, канали и това, което клиентът действително прави.',
    subtitleEn: 'Connect value, costs, channels and what customers actually do.',
    readMinutes: 6,
    sections: [
      section('Бизнес моделът се вижда в една сделка', 'See the business model in one transaction',
        'Канавата на бизнес модела показва на теб, екипа и потенциален партньор какво предлагаш, за кого е, как стигаш до него и какво е нужно, за да работи предложението. Ако продаваш на клуб, не записвай само „спорт“. Посочи кой взема решение, как ще види ползата, кой ще поддържа услугата и кой поема разхода.',
        'The Business Model Canvas shows you, your team and a potential partner what you offer, who it is for, how you reach them and what it takes to deliver it. If you sell to clubs, do not just write “sports”. Identify who decides, how they will see the value, who supports the service and who pays.'),
      section('Девет полета, свързани помежду си', 'Nine connected blocks',
        'Започни с клиентски сегменти, стойностно предложение, канали и отношения с клиентите. После запиши ключовите ресурси, дейности и партньори. Накрая сметни приходните потоци и разходите. Ако обслужването изисква много ръчна работа, това променя разхода, а може и цената. Маркетинговата канава помага да превърнеш част от този модел в проверка: група, послание, канал и измеримо действие.',
        'Start with customer segments, value propositions, channels and customer relationships. Then list key resources, activities and partners. Finally, work through revenue streams and costs. Heavy manual support changes costs and may change the price. Use the Digital Marketing Canvas to turn part of the model into a test: an audience, a message, a channel and a measurable action.'),
      section('Мери следващото важно действие', 'Measure the next meaningful action',
        'Ако 60 души започват поръчка и 12 плащат, конверсията от начало на поръчката до плащане е 20%. Това не ти казва защо 48 не са платили. Може да виждат цената твърде късно, да не намират подходящ час или да имат проблем при плащане. Първо провери стъпката, на която се отказват. Не сменяй рекламата само заради този процент.',
        'If 60 people start checkout and 12 pay, conversion from checkout start to payment is 20%. That does not explain why 48 did not pay. They might see the final price too late, find no suitable slot or have trouble paying. Look at where people leave before changing the ad on the strength of that percentage.'),
      section('Пример: приходът не е печалба', 'Example: revenue isn’t profit',
        'В учебен пример клуб плаща 30 единици месечно за услугата. Обслужването на един клуб струва 18, така че остават 12 за покриване на постоянните разходи. Ако привличането струва 36, трябват три платени месеца, за да се покрие само този разход при същите условия. Нужни са данни колко клуба остават, преди да увеличиш бюджета.',
        'In this example, a club pays 30 per month and costs 18 to serve, leaving 12 towards fixed costs. If acquiring a club costs 36, it takes three paid months to recover that acquisition cost at the same margin. You still need evidence of how many clubs stay before increasing the budget.'),
      section('Провери разбирането си', 'Check your understanding',
        'Запиши едно изречение за ползата, един канал и едно действие, което ще измериш. После провери сметката за един клиент. Кое число е измерено и кое все още е надежда?',
        'Write one sentence about the benefit, one channel and one action you will measure. Then check the numbers for one customer. Which number have you measured, and which are you still hoping for?'),
    ],
  },
  {
    stageId: 6,
    titleBg: 'Стартъп представяне',
    titleEn: 'Startup Pitch',
    subtitleBg: 'Покажи какво си проверил, какво още не знаеш и какво решение искаш.',
    subtitleEn: 'Show what you’ve checked, what you still don’t know and what you want the audience to decide.',
    readMinutes: 5,
    sections: [
      section('Не представяш само идея', 'You are presenting more than an idea',
        'Покажи как си стигнал до сегашното решение. Какво мислеше в началото? Какво видя при проверката? Какво промени? Възможно е добрият резултат да е решение да спреш дадена посока. Ако го обясниш с доказателства, това е по-смислено от убедително обещание за нещо, което не си проверил.',
        'Show how you reached your current decision. What did you think at first? What did you see in the test? What changed? Deciding to stop pursuing a direction can be a good result. Explaining that with evidence is more useful than making a persuasive promise about something you have not checked.'),
      section('Доказателство, ограничение и искане', 'Evidence, limits and a clear ask',
        'Когато покажеш число, кажи от кога е, от кого е и колко души или опита обхваща. „Четирима от десет поканени в един клуб“ не значи „40% от родителите“. Ограничението не обезсилва проверката. То показва докъде можеш да стигнеш с извода. Искането към аудиторията също трябва да има граница: например достъп до втори пилот, не „подкрепете ни“.',
        'When you show a number, say when it was collected, from whom and how many people or attempts it covers. “Four of ten invitees at one club” does not mean “40% of parents”. The limitation is not a reason to ignore the test. It tells you how far the conclusion goes. Give the audience a specific ask too: access to a second pilot, for example, rather than “support us”.'),
      section('Подреди представянето', 'Put the presentation in order',
        'Започни с човека и ситуацията, после посочи какво прави днес. Покажи своето предложение и една проверка с резултат. Обясни кой плаща и как ще предоставяш услугата. Накрая назови най-важното неизвестно и поискай конкретна следваща стъпка. Ако сте екип, всеки да може да обясни собствения си принос, не само слайда си.',
        'Start with a person and a situation, then say what they do today. Show your offer and one test result. Explain who pays and how you deliver. Finish with the biggest unanswered question and a concrete next step. If you are a team, every member should be able to explain their own contribution, not just their slide.'),
      section('Пример: какво казваш на втори клуб', 'Example: what to tell a second club',
        '„В първия ни тест 4 от 10 поканени родители смениха реално тренировка. Прагът беше 5. Двама се отказаха, преди да разберат какво става при отмяна. Искаме да проверим дали ясните условия помагат и в друга група. Може ли да пробваме за седмица с една ваша група?“ Това е извод от малък тест, не обещание за целия пазар.',
        '“In our first test, four out of ten invitees rescheduled a real session. Our threshold was five. Two left before they could see what happens if they cancel. We want to see whether clearer terms help in another group. Could we run a one-week pilot with one of your groups?” This is a conclusion from a small test, not a promise about an entire market.'),
      section('Провери разбирането си', 'Check your understanding',
        'Подготви представяне до 90 секунди. Нека друг човек ти каже какъв проблем си проверил, кое доказателство си показал и какво искаш да се случи след разговора. Ако не може, поправи точно тази част.',
        'Prepare a pitch of up to 90 seconds. Ask someone to tell you what problem you tested, what evidence you presented and what you want to happen after the conversation. If they cannot, revise that part.'),
    ],
  },
];
