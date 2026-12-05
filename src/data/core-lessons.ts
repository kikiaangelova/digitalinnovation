/** Author-edited bilingual learner copy. Examples below are hypothetical. */
type Copy = { bg: string; en: string };
type Lesson = { hook: Copy; theory: Copy; analysis: Copy; application: Copy };
export const CORE_LESSON_REWRITES: Record<string, Lesson> = {
  'network-effects': {
    hook: { bg: 'Едно приложение има 10 000 регистрации. Друго ти намира свободен час в квартала за две минути. Кое от двете числа ти помага да вземеш решение?', en: 'One app has 10,000 registrations. Another finds you an available slot nearby in two minutes. Which number helps you make a decision?' },
    theory: {
      bg: `Мрежов ефект има, когато участието на други хора променя ползата за потребителя. Не бъркай броя регистрации с тази полза. Ако контактите ти не използват даден чат, милион потребители няма да ти помогнат да се свържеш с тях.

**Първо виж кой на кого е полезен.** При чат ползата идва от хора като теб, които можеш да намериш там. В платформа за резервации повече свободни часове дават избор на клиентите, а повече резервации дават причина на специалистите да предлагат часове. Има и обратен ефект: ако клиентите се увеличат, но часовете не стигат, услугата може да стане по-лоша.

**Пример за проверка.** В два квартала има по 100 регистрации. В единия 18 от 20 заявки получават подходящ час, а в другия 6 от 20. Това е разлика в успеваемостта на заявките, не доказателство за причината. Провери дали се различават броят свободни часове, цените и часовете, в които хората търсят.`,
      en: `A network effect exists when other people's participation changes the value a user gets. Sign-ups are not that value. If your contacts do not use a messaging app, a million users will not help you reach them.

**Ask who makes the service more useful to whom.** A messaging app is more useful when you can reach other people like you. On a booking platform, more available appointments give customers choices, and more bookings give providers a reason to list slots. The effect can also run the other way: if demand grows but appointments do not, the service can get worse.

**Try a check.** Two neighbourhoods each have 100 sign-ups. In one, 18 out of 20 requests find a suitable slot; in the other, 6 out of 20 do. That is a difference in matching success, not proof of what caused it. Check availability, prices and the times people actually search.`,
    },
    analysis: { bg: 'Двата квартала имат еднакъв брой регистрации. Какво измерване би ти помогнало да различиш недостига на часове от лошото търсене в приложението?', en: 'Both neighbourhoods have the same number of sign-ups. What would help you distinguish a shortage of slots from a poor search experience?' },
    application: { bg: 'Ако идеята ти свързва две групи, назови ги и запиши какво взаимодействие трябва да се получи. Ако не ги свързва, обясни защо ползата за клиента не зависи от броя потребители.', en: 'If your idea connects two groups, name them and describe the interaction that needs to happen. If it does not, explain why customer value is independent of user count.' },
  },
  'platform-business-models': {
    hook: { bg: 'Сайт продава пакети за фотосесии. При единия вариант сам организира снимките, при другия клиентът избира независим фотограф. Сайтът изглежда еднакво. Бизнесът не е един и същ.', en: 'A website sells photo sessions. In one version it runs the shoots; in the other, customers choose independent photographers. The website looks the same. The business does not work the same way.' },
    theory: {
      bg: `Платформата организира взаимодействие между различни групи. Ако купуваш услуга от фирмата, тя е доставчик. Ако фирмата ти помага да намериш независим доставчик, да резервираш и да платиш, тя организира сделката. Един бизнес може да съчетава и двата модела.

**Започни с една сделка.** При фотосесията клиентът търси свободен час, цена и примери. Фотографът иска условия за плащане и правила при отказ. Стойността на платформата не е само списъкът с профили, а възможността двамата да стигнат до уговорка, на която имат доверие.

**Откъде идват парите?** При 120 лв. за фотосесия и 10% комисиона платформата има 12 лв. приход, не 120 лв. От тези 12 лв. може да плаща за обработка на плащане, обслужване или спорове. Комисионата е един вариант; абонаментът и таксата за обява са други.`,
      en: `A platform organises an interaction between different groups. When you buy a service from a company, it supplies the service. When the company helps you find an independent provider, book and pay, it arranges the transaction. One business can combine both models.

**Start with one transaction.** A photo-session customer needs a slot, a price and sample work. A photographer needs payment terms and a cancellation policy. The platform's value is not just a list of profiles; it is helping both parties reach an agreement they can trust.

**Where does the money come from?** On a €120 booking with a 10% commission, the platform earns €12 in revenue, not €120. Payment processing, support and disputes may come out of those €12. Commission is one option; subscriptions and listing fees are others.`,
    },
    analysis: { bg: 'Фотографите са на платформата, но клиентите не резервират. Кое ще провериш първо: наличните часове, доверието или цената? Посочи наблюдение, което може да промени решението ти.', en: 'Photographers have signed up, but customers are not booking. Would you check availability, trust or price first? Name one observation that could change your decision.' },
    application: { bg: 'Начертай една сделка за своята идея. Кой предоставя услугата, кой плаща, кой отговаря при проблем и какъв приход остава на бизнеса?', en: 'Map one transaction for your idea. Who provides the service, who pays, who handles problems and how much revenue does the business retain?' },
  },
  'customer-acquisition-cost': {
    hook: { bg: 'Похарчи 300 лв. и получи 50 заявки, но само 10 души платиха. Клиентът струва 30 лв., не 6 лв.', en: 'You spent €300 and got 50 enquiries, but only 10 people paid. A customer costs €30, not €6.' },
    theory: {
      bg: `**Разходът за привличане на клиент (CAC)** отговаря на въпроса колко струва да спечелиш един нов клиент. Разделяш разходите за привличане на броя нови клиенти, които отнасяш към същите разходи. Сравнявай едни и същи периоди или групи; ако хората купуват по-късно, проследи ги, вместо да сравняваш несвързани месеци.

В примера 300 ÷ 50 = 6 лв. на заявка, а 300 ÷ 10 = 30 лв. на клиент от тази реклама. Това не е пълният CAC, ако отделно плащаш за създаване на рекламата, инструменти или работа по продажбата. Когато сравняваш канали, запиши какво включваш.

**Провери дали можеш да си го позволиш.** Ако продажбата носи 60 лв. приход, а изпълнението ѝ струва 38 лв., остават 22 лв. преди привличането. При 30 лв. CAC първата покупка не покрива този разход. Повторни покупки могат да променят картината, но първо трябва да видиш дали се случват.`,
      en: `**Customer acquisition cost (CAC)** tells you what it costs to gain one new customer. Divide acquisition costs by the number of new customers attributable to those costs. Compare like-for-like periods or cohorts. If people buy later, track that lag rather than comparing unrelated months.

Here, €300 ÷ 50 = €6 per enquiry, while €300 ÷ 10 = €30 per customer from the ad. That is not fully loaded CAC if you separately pay for creative, tools or sales work. Write down what you count when comparing channels.

**Check whether you can afford it.** If the sale brings in €60 and costs €38 to fulfil, €22 remains before acquisition. At €30 CAC, the first purchase does not cover acquisition. Repeat purchases could change that, but only if they actually happen.`,
    },
    analysis: { bg: 'Два канала носят по 10 клиента. Единият струва 300 лв., другият 240 лв., но за него е нужен допълнителен труд. Как ще направиш честно сравнение?', en: 'Two channels bring in 10 customers each. One costs €300; the other costs €240 but requires extra staff time. How would you make a fair comparison?' },
    application: { bg: 'Избери канал за тест. Запиши какво броиш за нов клиент, кои разходи ще включиш и колко можеш да платиш за клиент, без да разчиташ на непотвърдени повторни покупки.', en: 'Choose a channel to test. Record what counts as a new customer, which costs you will include and what you can afford without relying on unverified repeat purchases.' },
  },
  'product-market-fit': {
    hook: { bg: 'След демонстрацията всички казаха „бих го ползвал“. След две седмици се върнаха трима. Кое от това е обещание и кое е поведение?', en: 'After a demo everyone says, “I’d use it.” Two weeks later, three people return. Which is a promise and which is behaviour?' },
    theory: {
      bg: `**Съответствие между продукт и пазар (PMF)** означава, че продуктът решава достатъчно важен проблем за определена група, която действително го избира. Няма универсално число, което го доказва. Виж дали хората стигат до ползата, връщат се, плащат или препоръчват продукта по начин, логичен за случая.

За услуга, която се ползва всяка седмица, повторното ползване е смислен сигнал. За еднократна услуга гледай довършена покупка, препоръки и желанието да платят, вместо да очакваш връщане всяка седмица.

**Гледай коя група се връща и за какво.** От 20 поканени осем пробват инструмента. След седмица петима го ползват отново: четирима имат един и същи повтарящ се проблем. Това е следа за проучване, не доказателство, че целият пазар иска продукта. Провери какво правят без теб и дали биха платили.`,
      en: `**Product-market fit (PMF)** means a product solves an important enough problem for a group that actually chooses it. No single number proves it. Look at whether people reach the value, return, pay or recommend it in a way that makes sense for the service.

Repeat use is a reasonable signal for a weekly service. For a one-off service, completed purchases, willingness to pay and referrals may tell you more than weekly return visits.

**Ask who comes back and what for.** Of 20 invitees, eight try the tool. Five use it again a week later, and four have the same recurring problem. That is a promising lead, not proof that the whole market wants the product. Find out what they do without you and whether they would pay.`,
    },
    analysis: { bg: 'Как ще различиш интерес към демонстрацията от нужда, която хората имат и следващия месец? Дай един сигнал и едно ограничение на този сигнал.', en: 'How would you distinguish interest in the demo from a need people still have next month? Name one signal and one limitation of that signal.' },
    application: { bg: 'Избери една група за твоята идея. Опиши какво прави сега, кое действие би показало реален интерес и в какъв срок ще го наблюдаваш.', en: 'Choose one group for your idea. Describe what they do today, what action would show real interest, and when you will look for it.' },
  },
  'digital-ecosystems': {
    hook: { bg: 'Клиентът резервира онлайн, плаща през външна услуга и получава потвърждение. Ако плащането мине, но резервацията не се запише, проблемът не е само в едно приложение.', en: 'A customer books online, pays through another service and gets a confirmation. If the payment goes through but the booking is missing, the problem does not sit inside just one app.' },
    theory: {
      bg: `Дигитална екосистема е мрежа от участници, услуги и правила, които заедно правят възможна една полза за клиента. Платформата може да свързва участниците, но екосистемата включва и партньорите, свързаните услуги и зависимостите между тях.

**Проследи едно действие.** За резервацията ти трябват актуален календар, начин на плащане и потвърждение от доставчика. Дори клиентът да вижда един екран, някой управлява всяка от тези стъпки. Определи кой може да поправи грешката и как клиентът разбира, че заявката му е приета.

**Връзката дава полза, но носи риск.** Външна услуга може да ти спести разработка. Ако спре или смени условията си, твоята услуга също може да пострада. Провери дали имаш резервен вариант, вместо да приемаш, че партньорството решава всичко.`,
      en: `A digital ecosystem is a network of participants, services and rules that together make an outcome possible for the customer. A platform may connect the participants, but the ecosystem also includes partners, connected services and the dependencies between them.

**Follow one action.** A booking needs an up-to-date calendar, a payment method and confirmation from the provider. The customer may see one screen, but someone runs each step. Identify who can fix an error and how the customer knows the request was accepted.

**A connection creates value and risk.** An external service may save development time. If it goes down or changes its terms, your own service could suffer. Check whether you have a fallback rather than assuming a partnership solves everything.`,
    },
    analysis: { bg: 'Плащането е успешно, но доставчикът не вижда резервацията. Кой трябва да уведоми клиента и коя информация трябва да се сравни между системите?', en: 'The payment succeeds, but the provider cannot see the booking. Who should tell the customer, and what information should be compared across systems?' },
    application: { bg: 'Проследи една стъпка от своята идея през клиент, екип и външен партньор. Отбележи коя зависимост е критична и какво можеш да предложиш, ако тя отпадне.', en: 'Follow one step in your idea across a customer, your team and an outside partner. Mark one critical dependency and what you can offer if it fails.' },
  },
  'marketing-fundamentals': {
    hook: { bg: 'Ако казваш „продуктът ми е за всички“, трудно ще решиш на кого да го покажеш първо и какво точно да му кажеш.', en: 'If your product is “for everyone”, it is hard to decide whom to show it to first or what to say to them.' },
    theory: {
      bg: `Маркетингът не започва с рекламата. Започва с това да разбереш кои хора имат проблем, как го решават и защо биха избрали твоето предложение пред алтернативата.

**Сегмент, стойност, позициониране.** Сегментът е група със сходна нужда или начин на покупка. Стойностното предложение казва какво ще се подобри за тези хора. Позиционирането дава причина да те изберат в сравнение с нещо познато. Закуска „за всички“ не казва много. „Предварителна поръчка до 9:00 за малки офиси, с доставка преди първата среща“ вече може да се провери.

**Избери канал и сигнал.** За тази идея може да започнеш с разговори с офис мениджъри, а не с реклама за целия град. Ако 60 души започнат поръчка, а 12 платят, конверсията на тази стъпка е 20%. Това не казва защо другите са се отказали. Провери кога виждат крайната цена и дали изобщо могат да изберат удобна доставка.`,
      en: `Marketing does not begin with advertising. It starts with understanding who has a problem, how they handle it today and why they would choose your offer instead.

**Segment, value, positioning.** A segment shares a need or a buying behaviour. Your value proposition says what gets better for those people. Positioning gives them a reason to choose you over a familiar alternative. “Breakfast for everyone” says little. “Pre-order by 9 for a delivery to your small office before the first meeting” is testable.

**Choose a channel and a signal.** For that idea, you might talk to office managers rather than advertise to an entire city. If 60 people start checkout and 12 pay, conversion at that step is 20%. It does not explain why others left. Check when they see the final price and whether they can choose a useful delivery slot.`,
    },
    analysis: { bg: 'Клиенти започват поръчка, но не плащат. Предложи две различни причини и по едно наблюдение, с което ще ги провериш, преди да смениш рекламата.', en: 'Customers start checkout but do not pay. Suggest two possible reasons and one way to check each before changing the ad.' },
    application: { bg: 'В маркетинговата канава запиши първата си група клиенти, алтернативата, която ползват, и едно послание. Избери канал и действие, което ще измериш в първия тест.', en: 'In your Digital Marketing Canvas, record your first customer group, the alternative they use and one message. Choose a channel and the action you will measure in your first test.' },
  },
  'pricing-and-revenue': {
    hook: { bg: 'Клиентът може да харесва цената, а ти пак да губиш от всяка поръчка. Нека видим къде отиват парите.', en: 'Customers can like the price while you still lose money on every order. Let’s see where the money goes.' },
    theory: {
      bg: `**Цена, приход и печалба не са едно и също.** Ако продаваш комплект за 30 лв. и преките променливи разходи за него са 18 лв., остават 12 лв. за покриване на постоянните разходи и евентуална печалба. При 120 лв. постоянни разходи са нужни 10 продажби за покриването им, при същите цена и разходи. Това е опростена сметка без данъци и други разходи.

Моделът на приходите казва **за какво, кой и кога плаща**. Еднократна цена има смисъл за еднократна полза. При абонамент клиентът трябва да получава причина да остане и след първия месец. Безплатен план с платени функции работи само ако достатъчно хора избират платения вариант и можеш да обслужваш останалите.

Попитай каква алтернатива ползва клиентът и какво му струва тя. После предложи конкретна цена в честен тест. „Бих платил“ е по-слаб сигнал от реална поръчка или записване при ясно посочени условия.`,
      en: `**Price, revenue and profit are different.** A kit sells for €30 and has €18 in direct variable costs. That leaves €12 to cover fixed costs and, potentially, profit. At €120 in fixed costs, 10 sales break even if the price and costs stay the same. This simplified example leaves out taxes and any other costs.

The revenue model says **what is paid for, by whom and when**. A one-time price fits one-time value. A subscription needs to give customers a reason to stay after month one. A free plan with paid features only works if enough users upgrade and you can afford to serve the rest.

Ask what alternative customers use and what it costs them. Then test a real price fairly. “I would pay” is weaker evidence than an order or a sign-up with clear terms.`,
    },
    analysis: { bg: 'Ако намалиш цената от 30 на 24 лв., а променливият разход остане 18 лв., колко продажби ти трябват за 120 лв. постоянни разходи? Как ще провериш дали отстъпката води до този брой?', en: 'If the price falls from €30 to €24 and variable cost stays at €18, how many sales cover €120 in fixed costs? How would you check whether the discount produces that volume?' },
    application: { bg: 'В бизнес канавата запиши кой плаща и за какво. Направи сметка за една продажба и отдели числата, които знаеш, от онези, които предстои да провериш.', en: 'In your Business Model Canvas, record who pays and what for. Work through one sale and separate the numbers you know from those you still need to verify.' },
  },
  'team-and-roles': {
    hook: { bg: 'Когато всички „отговарят за проекта“, често никой не знае кой трябва да потвърди решението и кога.', en: 'When everyone is “responsible for the project”, nobody may know who needs to make the decision or by when.' },
    theory: {
      bg: `Ролята е отговорност за решение и резултат, не длъжност, която си слагаш в презентация. В малък екип един човек може да има две роли, но трябва да е ясно кой движи конкретната задача, кого пита и кога предава резултата.

**Разделете работата по въпроси.** Кой проверява проблема с клиенти? Кой прави първата версия? Кой проверява дали има начин бизнесът да се издържа? Ако двама говорят с клиенти, един събира наблюденията и показва кое е факт, кое е допускане и какво решение предстои.

**Разногласието е полезно, когато го превърнеш в проверка.** Единият смята, че хората не купуват заради цената, другият заради срока. Вместо да гласувате по усет, решете какво наблюдение би подкрепило всяка причина и кой ще го събере.`,
      en: `A role is responsibility for a decision and a result, not a title on a slide. In a small team, one person can have two roles. What matters is knowing who moves a task forward, who they consult and when they hand over the result.

**Split the work by question.** Who checks the problem with customers? Who makes the first version? Who tests whether the business can pay its way? If two people do interviews, one brings the evidence together and shows what is known, what is assumed and what still needs deciding.

**Turn disagreement into a test.** One teammate thinks people are not buying because of price; another thinks the delivery time is the issue. Rather than vote on a hunch, agree what evidence would support each explanation and who will collect it.`,
    },
    analysis: { bg: 'Двама души събират обратна връзка, но екипът не решава какво да промени. Коя отговорност не е разпределена и как ще я определиш?', en: 'Two people collect feedback, but the team does not decide what to change. What responsibility is missing, and how would you assign it?' },
    application: { bg: 'Разпиши следващата проверка: кой я води, кого включва, какъв резултат предава и кога екипът взема решение. Ако си сам, напиши каква обратна връзка ти трябва отвън.', en: 'Write down who leads your next test, whom they consult, what they deliver and when the team decides. If you are working alone, name the feedback you need from someone else.' },
  },
  'operations-fundamentals': {
    hook: { bg: 'Има четири чакащи поръчки и само една готова. Ако всички започнат още задачи, ще стигнат ли повече поръчки до клиента?', en: 'Four orders are waiting and only one is ready. If everyone starts more tasks, will more orders actually reach customers?' },
    theory: {
      bg: `Операциите са това, което бизнесът прави отново и отново, за да изпълни обещанието към клиента. Процесът има начало, край и предаване между хора или системи. Ако го опишеш стъпка по стъпка, виждаш къде поръчката чака и къде се връща за поправка.

**Ограничението е там, където целият процес се забавя.** Ако кухнята прави 12 поръчки на час, но опаковането може да подготви 8, добавянето на още 4 в кухнята увеличава опашката. Провери първо дали опаковките са подготвени, има ли излишни движения и къде възникват грешките.

**Измери резултата за клиента.** „Опаковахме по-бързо“ не стига, ако повече поръчки пристигат сгрешени. Запиши време от приемане до предаване и брой грешки преди и след една промяна.`,
      en: `Operations are the repeatable work a business does to keep its promise to customers. A process has a start, an end and handoffs between people or systems. Map the steps and you can see where orders wait or go back for rework.

**Find the constraint on the whole process.** If the kitchen produces 12 orders an hour but packing handles eight, speeding up the kitchen only adds to the queue. First check whether materials are ready, whether staff make unnecessary trips and where mistakes enter.

**Measure the outcome for the customer.** “We packed faster” is not enough if more orders arrive wrong. Compare order-to-delivery time and error counts before and after one change.`,
    },
    analysis: { bg: 'Поръчките се натрупват преди опаковането. Какво ще измериш, за да различиш бавно опаковане от време, изгубено заради липсващи етикети?', en: 'Orders are backing up before packing. What would distinguish slow packing from time lost waiting for labels?' },
    application: { bg: 'Опиши пет стъпки от заявка до изпълнение. Отбележи къде клиентът чака и избери една малка промяна, която ще провериш с две измервания.', en: 'Map five steps from request to delivery. Mark where the customer waits and choose one small change to test with two measures.' },
  },
  'supply-chain-basics': {
    hook: { bg: 'Доставчикът предлага най-ниската цена, но е единственият, който има ключовата част. Кое струва повече: резервният вариант или спирането на поръчките?', en: 'Your supplier offers the lowest price but is the only one with a critical part. Which costs more: a backup or having to stop orders?' },
    theory: {
      bg: `Веригата за доставки включва хората и стъпките, през които материал, продукт или услуга стига до клиента. За малък бизнес това може да са доставчик, склад, превозвач и човекът, който обработва връщанията. При дигитална услуга външна инфраструктура може да е също толкова критична.

**Гледай общия разход, не само офертата.** Две оферти могат да дават една и съща цена за брой, но да имат различен срок, минимално количество, транспорт или процент дефектни бройки. Запиши кое от тези условия променя решението ти.

**Провери какво става при закъснение.** Ако държиш наличност за три дни, а обичайното закъснение може да е пет, обещанието ти към клиента е уязвимо. Резервен доставчик, запас или промяна на обещания срок могат да решат проблема, но всяка мярка има цена.`,
      en: `A supply chain includes the people and steps that get a material, product or service to the customer. A small business may rely on a supplier, storage, a carrier and someone who handles returns. For a digital service, outside infrastructure may be just as critical.

**Look beyond the quoted price.** Two offers may have the same unit price but different lead times, minimum quantities, shipping costs or defect rates. Write down which of those would change your decision.

**Check what a delay would mean.** If your stock covers three days but a normal delay can be five, your customer promise is vulnerable. A second supplier, extra stock or a different promised delivery time may help, but each has a cost.`,
    },
    analysis: { bg: 'Доставчик А е с 2 лв. по-евтин за брой, но често закъснява. Каква информация ти трябва, за да решиш дали си струва да платиш повече на доставчик Б?', en: 'Supplier A is €2 cheaper per unit but often delivers late. What information would tell you whether it is worth paying more for Supplier B?' },
    application: { bg: 'В бизнес канавата отбележи един ключов партньор или доставчик. Запиши какво ще спре при липса и как ще сравниш две резервни решения.', en: 'Mark one key partner or supplier in your Business Model Canvas. Record what would stop without them and how you would compare two fallback options.' },
  },
};
