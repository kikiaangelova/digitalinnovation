import type { DictionaryTerm } from './dictionary-terms';

type DictionaryRevision = Required<Pick<DictionaryTerm,
  'termBg' | 'definitionBg' | 'definition' | 'exampleBg' | 'example'
>>;

// Editorial revision batch. This does not imply educator or source approval.
export const DICTIONARY_REVISIONS: Partial<Record<string, DictionaryRevision>> = {
  "A/B Testing": {
    "termBg": "A/B тест",
    "definitionBg": "Сравняваш две версии, като разпределяш участниците на случаен принцип и предварително решаваш какво ще измериш. Ако смениш и текста, и цената, няма да знаеш кое е повлияло.",
    "definition": "A randomized comparison of two versions using an outcome chosen in advance. If you change both the copy and the price, the result won't tell you which change mattered.",
    "exampleBg": "По половината посетители виждат „Поръчай“ или „Виж менюто“. Мериш завършените поръчки, не само кликовете.",
    "example": "Half the visitors see “Order now” and half see “See the menu.” You count completed orders, not just clicks."
  },
  "Experiment": {
    "termBg": "Експеримент",
    "definitionBg": "Подготвена проверка на допускане. Описваш метода, данните, които ще събереш, и какъв резултат би променил решението ти.",
    "definition": "A planned test of an assumption. Describe the method, what data you will collect, and what result would change your decision.",
    "exampleBg": "За една седмица предлагаш вземане на поръчката от офиса и следиш дали повече хора реално купуват.",
    "example": "For one week you offer office pickup and track whether more people actually buy."
  },
  "Hypothesis": {
    "termBg": "Хипотеза",
    "definitionBg": "Предположение, формулирано така, че да може да се провери с данни. Уточни за кого е, какво очакваш и какви наблюдения биха го подкрепили или отхвърлили.",
    "definition": "A prediction you can test. Say who it is about, what you expect to happen, and what evidence would support or contradict it.",
    "exampleBg": "Ако покажем крайната цена преди адреса, поне 25 от всеки 100 започнати поръчки ще стигнат до плащане.",
    "example": "If we show the total before asking for an address, at least 25 of every 100 started orders will reach payment."
  },
  "Assumption": {
    "termBg": "Допускане",
    "definitionBg": "Нещо, на което разчиташ в плана си, но още не си проверил. Започни с допускането, което, ако се окаже грешно, би обезсмислило идеята.",
    "definition": "Something your plan depends on but you have not checked yet. Start with the assumption that would make the idea not worth pursuing if it turned out to be wrong.",
    "exampleBg": "Смяташ, че хората искат доставка в 8:00. Преди да договаряш доставчик, провери кога всъщност пристигат в офиса.",
    "example": "You assume people want delivery at 8 a.m. Before arranging a supplier, find out when they actually arrive at the office."
  },
  "Evidence": {
    "termBg": "Данни в подкрепа на извод",
    "definitionBg": "Наблюдения, записи или измервания, с които можеш да защитиш даден извод. Отделяй какво си видял от това как го тълкуваш.",
    "definition": "Observations, records, or measurements that support a conclusion. Keep what you observed separate from what you think it means.",
    "exampleBg": "Дванадесет плащания са факт. „Останалите се отказаха заради цената“ е обяснение, което още трябва да провериш.",
    "example": "Twelve payments are an observation. “The rest left because of the price” is an explanation you still need to test."
  },
  "Iteration": {
    "termBg": "Следваща версия",
    "definitionBg": "Цикъл, в който променяш нещо конкретно, пробваш го и сравняваш резултата с предишния. Новата версия има смисъл, ако стъпва на наученото.",
    "definition": "A cycle in which you change something specific, try it, and compare the result with what happened before. The next version should reflect what you learned.",
    "exampleBg": "Преместваш таксата за доставка на първия екран, без да променяш цената, и пак измерваш завършените поръчки.",
    "example": "You move the delivery fee to the first screen without changing the price, then measure completed orders again."
  },
  "Feedback Loop": {
    "termBg": "Цикъл на обратна връзка",
    "definitionBg": "Събираш обратна връзка, решаваш какво да промениш и после проверяваш дали промяната е помогнала. Самата анкета не затваря цикъла.",
    "definition": "You gather feedback, decide what to change, then see whether the change helped. Sending a survey alone does not close the loop.",
    "exampleBg": "Трима души не намират срока за доставка. Местиш го до цената и молиш нови участници да го намерят.",
    "example": "Three people cannot find the delivery time. You move it next to the price and ask new participants to find it."
  },
  "Learning Loop": {
    "termBg": "Цикъл на учене",
    "definitionBg": "Записваш какво очакваш, проверяваш го и решаваш какво следва според резултата. И отрицателният резултат ти върши работа, ако промени решението ти.",
    "definition": "Write down what you expect, test it, and use the result to decide what to do next. A negative result is useful if it changes your decision.",
    "exampleBg": "Четири офиса отказват абонамент, но поръчват еднократно. Следващата проверка е за повтарящи се единични поръчки.",
    "example": "Four offices reject a subscription but place one-off orders. Your next test looks at whether they order again."
  },
  "Startup": {
    "termBg": "Стартъп",
    "definitionBg": "Екип или нов бизнес, който търси модел за работа, който може да повтаря и развива. Не всяка новооткрита фирма търси такъв модел.",
    "definition": "A team or new venture looking for a business model it can repeat and scale. Not every newly opened business is looking for that kind of model.",
    "exampleBg": "Пекарна, която отваря квартален магазин, е нов бизнес. Екип, който проверява дали абонамент за хляб работи в много офиси, търси модел за растеж.",
    "example": "A bakery opening a neighborhood shop is a new business. A team testing whether bread subscriptions work across many offices is searching for a model it can scale."
  },
  "Entrepreneurship": {
    "termBg": "Предприемачество",
    "definitionBg": "Да видиш възможност, да организираш хора и ресурси и да провериш дали решението ти създава стойност. Регистрацията на фирма сама по себе си не доказва това.",
    "definition": "Spotting an opportunity, organizing people and resources, and testing whether your solution creates value. Registering a company alone does not establish that.",
    "exampleBg": "Започваш с десет предварителни поръчки, за да провериш търсенето, преди да платиш за оборудване.",
    "example": "You start with ten preorders to test demand before paying for equipment."
  },
  "Problem Discovery": {
    "termBg": "Изясняване на проблема",
    "definitionBg": "Опит да разбереш кога възниква затруднението, кого засяга и как хората се справят с него в момента. Тук не продаваш готовото си решение.",
    "definition": "Finding out when a difficulty occurs, who experiences it, and how they deal with it today. This is not the stage for selling your solution.",
    "exampleBg": "Вместо „Би ли ползвал приложение?“, питаш „Как последно организирахте общата поръчка и какво се обърка?“",
    "example": "Instead of “Would you use an app?” ask “How did you organize the last group order, and what went wrong?”"
  },
  "Customer Interview": {
    "termBg": "Разговор с клиент",
    "definitionBg": "Разговор за конкретни преживявания и решения на човек от групата, която проучваш. Въпросите за минало поведение обикновено са по-полезни от обещанията за бъдещи покупки.",
    "definition": "A conversation about specific experiences and decisions with someone in the group you are studying. Questions about past behavior are usually more useful than promises about future purchases.",
    "exampleBg": "„Кога за последно платихте за доставка до офиса? Как избрахте доставчика?“",
    "example": "“When did you last pay for an office delivery? How did you choose the supplier?”"
  },
  "Early Adopter": {
    "termBg": "Ранен потребител",
    "definitionBg": "Човек, който е готов да пробва ново решение, преди то да е станало масово. Често проблемът му е достатъчно важен, за да приеме неудобствата на първата версия.",
    "definition": "Someone willing to try a new solution before it becomes widespread. The problem is often important enough to accept some rough edges in the first version.",
    "exampleBg": "Офис мениджър поръчва през проста форма, защото сегашното събиране на заявки му отнема час.",
    "example": "An office manager orders through a basic form because collecting requests the old way takes an hour."
  },
  "Lean Startup": {
    "termBg": "Lean Startup: проверка преди голям разход",
    "definitionBg": "Подход, при който проверяваш важните допускания с кратки експерименти. Разработваш само нужното за проверката, измерваш и решаваш дали да продължиш, или да промениш посоката.",
    "definition": "An approach to testing important assumptions with short experiments. Make only what the test needs, measure, and decide whether to persevere or pivot.",
    "exampleBg": "Преди да разработиш приложение, с една форма и ръчна доставка проверяваш дали два офиса ще поръчат повторно.",
    "example": "Before developing an app, use a form and manual delivery to see whether two offices order again."
  },
  "Minimum Viable Product (MVP)": {
    "termBg": "Първа работеща версия (MVP)",
    "definitionBg": "Най-опростената работеща версия, с която реални хора могат да получат основната полза, а ти да провериш важно допускане. За разлика от макета, тя трябва да върши обещаното в теста.",
    "definition": "The simplest working version that delivers the main benefit to real people and lets you test an important assumption. Unlike a mockup, it must do what it promises in the test.",
    "exampleBg": "Онлайн форма, ръчно потвърждение и реална доставка проверяват услугата. Картинка на формата сама по себе си не доставя нищо.",
    "example": "An online form, manual confirmation, and an actual delivery test the service. An image of the form does not deliver anything."
  },
  "Prototype": {
    "termBg": "Прототип",
    "definitionBg": "Опростен модел на решение, с който проверяваш как е замислено или как се използва. Може да бъде на хартия и да не изпълнява истинската услуга.",
    "definition": "A simplified version of a solution used to test how it is designed or used. It can be made of paper and does not have to deliver the actual service.",
    "exampleBg": "Показваш три нарисувани екрана и гледаш дали човекът намира крайната цена без подсказване.",
    "example": "You show three sketched screens and watch whether someone finds the total price without a hint."
  },
  "Pivot": {
    "termBg": "Промяна на посоката",
    "definitionBg": "Съществена промяна на клиентския сегмент, проблема, решението или бизнес модела, когато наученото показва, че досегашната посока не работи. Не е козметична промяна.",
    "definition": "A substantial change to the customer segment, problem, solution, or business model when evidence shows the current direction is not working. It is not a cosmetic change.",
    "exampleBg": "Спираш да продаваш на отделни служители и проверяваш дали офис мениджърите биха поръчвали за екипите си.",
    "example": "You stop selling to individual employees and test whether office managers would order for their teams."
  },
  "Product-Market Fit": {
    "termBg": "Съответствие между продукт и пазар",
    "definitionBg": "Състояние, в което дадена група намира достатъчно стойност, за да използва, купува или препоръчва продукта трайно. Единичен пик на регистрациите не е достатъчен.",
    "definition": "A point at which a group of customers consistently finds enough value to use, buy, or recommend a product. A one-off spike in signups is not enough.",
    "exampleBg": "Офисите продължават да поръчват и след края на отстъпката. Това е по-силен сигнал от многото регистрации в първия ден.",
    "example": "Offices keep ordering after the discount ends. That is a stronger signal than a large signup count on day one."
  },
  "Traction": {
    "termBg": "Измерим напредък на пазара",
    "definitionBg": "Наблюдаеми признаци, че нещо се използва или купува: платени поръчки, активни клиенти, повторни покупки. Броят има смисъл само с период и сравнение.",
    "definition": "Observable signs that people use or buy something: paid orders, active customers, or repeat purchases. A count is useful only with a time period and a point of comparison.",
    "exampleBg": "От 20 офиса с първа поръчка през октомври 12 поръчват отново през ноември.",
    "example": "Of the 20 offices that first ordered in October, 12 order again in November."
  },
  "Entrepreneurial Mindset": {
    "termBg": "Предприемаческо мислене",
    "definitionBg": "Да разпознаваш възможности, да действаш с наличните ресурси и да променяш плана си, когато фактите не го подкрепят. Не означава да пренебрегваш риска.",
    "definition": "Recognizing opportunities, acting with the resources you have, and revising the plan when evidence does not support it. It does not mean ignoring risk.",
    "exampleBg": "Имаш достъп до два офиса и една пекарна. Проверяваш с тях, вместо да чакаш бюджет за целия град.",
    "example": "You can reach two offices and one bakery. You test with them instead of waiting for a citywide budget."
  },
  "Bootstrapping": {
    "termBg": "Развитие със собствени средства",
    "definitionBg": "Развиваш бизнеса със спестявания и приходи от клиенти, без външен инвеститор да финансира растежа. Това пази контрола, но ограничава колко бързо можеш да харчиш.",
    "definition": "Growing a business with savings and customer revenue rather than funding from outside investors. It preserves control but limits how quickly you can spend.",
    "exampleBg": "Плащаш за следващия тираж с парите от първите поръчки.",
    "example": "You pay for the next print run with cash from the first orders."
  },
  "Business Model": {
    "termBg": "Бизнес модел",
    "definitionBg": "Обяснение за кого работи бизнесът, как създава и доставя полза за тези хора и как поддържа дейността си с приходите и ресурсите, с които разполага. Не е същото като пълен бизнес план.",
    "definition": "An explanation of whom a business serves, how it creates and delivers value for them, and how it sustains operations with its revenue and resources. It is not a full business plan.",
    "exampleBg": "Офисите плащат за общи поръчки. Пекарна доставя хляба, а екипът организира заявките и транспорта.",
    "example": "Offices pay for group orders. A bakery supplies the bread, and the team organizes orders and delivery."
  },
  "Business Model Canvas": {
    "termBg": "Канава на бизнес модела",
    "definitionBg": "Канава от девет полета, с която показваш на един лист как работи бизнесът: за кого е, каква полза дава, по кои канали стига до хората и как поддържа връзка с тях; какви дейности, ресурси и партньори му трябват; откъде идват приходите и какви са разходите. Можеш да я обсъдиш с партньор или инвеститор, но написаното в нея не е доказателство.",
    "definition": "A one-page canvas with nine blocks: customer segments, value propositions, channels, customer relationships, key activities, key resources, key partners, revenue streams, and cost structure. It helps you explain and revisit a business model; writing something in a block does not prove it.",
    "exampleBg": "В полето „Клиентски сегменти“ пишеш „офиси без столова“. После проверяваш дали този сегмент действително поръчва.",
    "example": "In “Customer Segments,” write “offices without a canteen.” Then test whether that segment actually places orders."
  },
  "Value Proposition": {
    "termBg": "Стойностно предложение",
    "definitionBg": "Ползата, която обещаваш на конкретен клиентски сегмент: кой негов проблем решаваш и защо би избрал теб пред алтернативата, която ползва сега. Опиши какво му се променя, не само функциите.",
    "definition": "The benefit you offer a particular customer segment: what problem it addresses and why they would choose it over their current alternative. Describe what changes for them, not just the features.",
    "exampleBg": "„Една обща поръчка за целия офис, без да събираш пари от всеки поотделно“ е полза; „има бутон“ е функция.",
    "example": "“One group order for the whole office, without collecting money from everyone separately” is a benefit; “it has a button” is a feature."
  },
  "Customer Segments": {
    "termBg": "Клиентски сегменти",
    "definitionBg": "Групи клиенти с близки нужди или сходен начин на покупка. Отделяй ползвателя от платеца, ако това са различни хора.",
    "definition": "Groups of customers with similar needs or buying behavior. Distinguish the user from the buyer if they are different people.",
    "exampleBg": "Учениците ползват платформата, а училището може да е организацията, която решава дали да плати.",
    "example": "Students use the platform, while the school may be the organization that decides whether to pay."
  },
  "Channels": {
    "termBg": "Канали",
    "definitionBg": "Начините, по които клиентът научава за предложението, купува, получава продукта и търси помощ след покупката.",
    "definition": "The ways customers discover the offer, buy it, receive it, and get help after the purchase.",
    "exampleBg": "Човек научава от препоръка, заявява през сайт и получава поръчката на рецепция.",
    "example": "Someone hears about the service through a recommendation, orders online, and receives the delivery at reception."
  },
  "Customer Relationships": {
    "termBg": "Връзки с клиентите",
    "definitionBg": "Начинът, по който бизнесът общува и помага на клиентите преди, по време и след покупка: лично обслужване, самообслужване, общност или друг подход.",
    "definition": "How a business communicates with and supports customers before, during, and after a purchase: personal support, self-service, a community, or another approach.",
    "exampleBg": "Формата е за самообслужване. При закъснение клиентът може да се свърже с конкретен човек.",
    "example": "The form is self-service. If a delivery is late, the customer can contact a person."
  },
  "Revenue Streams": {
    "termBg": "Източници на приходи",
    "definitionBg": "Различните начини, по които клиентите плащат на бизнеса. Приходът не е печалба: за печалбата трябва да отчетеш разходите.",
    "definition": "The different ways customers pay the business. Revenue is not profit; expenses still have to be accounted for.",
    "exampleBg": "Имаш приход от единични поръчки и отделна такса за месечна доставка.",
    "example": "You earn revenue from individual orders and a separate monthly delivery fee."
  },
  "Cost Structure": {
    "termBg": "Структура на разходите",
    "definitionBg": "Кои разходи плащаш, за да работи моделът, и кои от тях се променят с обема. Помага ти да видиш какво поскъпва при растеж.",
    "definition": "What the business spends to operate and which costs change with volume. It shows what becomes more expensive as the business grows.",
    "exampleBg": "Наемът не се променя при още една поръчка. Опаковката и продуктът за тази поръчка са допълнителен разход.",
    "example": "Rent does not change with one more order. The packaging and goods for that order add a cost."
  },
  "Key Activities": {
    "termBg": "Ключови дейности",
    "definitionBg": "Работата, без която бизнесът не може да изпълни обещанието си към клиента. Не е списък с всичко, което някой прави през седмицата.",
    "definition": "The work the business must do to deliver what it promises. This is not a list of everything someone does during the week.",
    "exampleBg": "Ако обещаваш доставка до 8:30, планирането на маршрутите и предаването навреме са ключови дейности.",
    "example": "If you promise delivery by 8:30, routing and on-time handoff are key activities."
  },
  "Key Partners": {
    "termBg": "Ключови партньори",
    "definitionBg": "Външни хора или организации, от които зависи важна част от модела. Партньорът помага да доставиш ползата, не просто ти е познат.",
    "definition": "People or organizations outside the business that a key part of the model depends on. A partner helps you deliver value; a contact alone is not a partner.",
    "exampleBg": "Пекарната, която подготвя поръчките всеки ден, е партньор. Човек, който е харесал публикацията ти, не е.",
    "example": "The bakery that prepares orders every day is a partner. Someone who liked your post is not."
  },
  "Key Resources": {
    "termBg": "Ключови ресурси",
    "definitionBg": "Активите, уменията, хората или достъпът, без които бизнесът не може да работи. Ресурсът е това, с което разполагаш; дейността е това, което правиш с него.",
    "definition": "The assets, skills, people, or access the business needs to operate. A resource is what you have; an activity is what you do with it.",
    "exampleBg": "Достъпът до транспорт е ресурс. Подреждането на маршрута е дейност.",
    "example": "Access to transport is a resource. Planning the route is an activity."
  },
  "Business Model Innovation": {
    "termBg": "Иновация в бизнес модела",
    "definitionBg": "Съществена промяна в начина, по който бизнесът създава, доставя или получава стойност. Не се свежда до нов източник на приходи и е възможна без нов продукт.",
    "definition": "A substantial change in how a business creates, delivers, or captures value. It is not reduced to a new revenue source and can happen without a new product.",
    "exampleBg": "Екипът продава същия хляб, но преминава от случайни индивидуални продажби към договорени офис доставки.",
    "example": "The team sells the same bread but moves from occasional individual sales to contracted office deliveries."
  },
  "Innovation": {
    "termBg": "Иновация",
    "definitionBg": "Нов или съществено подобрен продукт или начин на работа, който вече се използва. Само по себе си новата идея не е иновация.",
    "definition": "A new or substantially improved product or way of working that has been implemented. An idea alone is not innovation.",
    "exampleBg": "Екипът заменя заявките на хартия с общ график, който реално ползва и с който намалява пропуснатите поръчки.",
    "example": "A team replaces paper requests with a shared schedule it actually uses, reducing missed orders."
  },
  "Idea": {
    "termBg": "Идея",
    "definitionBg": "Предложение какво може да се направи. То не е иновация само защото е ново: провери дали отговаря на реален проблем и дали може да влезе в употреба.",
    "definition": "A proposal for what could be done. It is not an innovation just because it is new: check whether it addresses a real problem and can be put to use.",
    "exampleBg": "„Приложение за общи поръчки“ е идея. Разговорите с офисите показват дали изобщо им трябва.",
    "example": "“An app for group orders” is an idea. Conversations with offices help show whether they need it."
  },
  "Invention": {
    "termBg": "Изобретение",
    "definitionBg": "Създаване на нещо ново, например устройство или технически метод. Изобретението може да има работещ образец и да не се превърне в иновация, ако не се използва в практиката.",
    "definition": "The creation of something new, such as a device or technical method. A working specimen can exist without becoming an innovation if it is never adopted in practice.",
    "exampleBg": "Екип има работещ нов датчик. Докато никой не го използва за реална задача, приложението му остава непроверено.",
    "example": "A team has a working new sensor. Until someone uses it for a real task, its practical application remains untested."
  },
  "Value Creation": {
    "termBg": "Създаване на стойност",
    "definitionBg": "Промяна, която е полезна за човека или организацията: спестява време, намалява грешки или дава възможност, която липсва. Ползата трябва да се оценява от гледната точка на получателя.",
    "definition": "A change that benefits a person or organization by saving time, reducing errors, or giving them an option they did not have. Judge the benefit from the recipient’s point of view.",
    "exampleBg": "Общият формуляр спестява 30 минути на човека, който всеки ден събира заявките.",
    "example": "A shared form saves 30 minutes for the person who collects requests each day."
  },
  "Digital Innovation": {
    "termBg": "Дигитална иновация",
    "definitionBg": "Въведено решение, което използва дигитални технологии, за да създаде нова полза или да промени съществено начина на работа. Електронното копие на стария формуляр не винаги е такава промяна.",
    "definition": "A solution put into use that uses digital technology to create a new benefit or materially change how work gets done. An electronic copy of an old form does not always make that change.",
    "exampleBg": "Обща система вижда дали два екипа са поръчали едни и същи материали и предотвратява двойната покупка.",
    "example": "A shared system spots when two teams order the same materials and prevents a duplicate purchase."
  },
  "Digital Transformation": {
    "termBg": "Дигитална трансформация",
    "definitionBg": "Промяна в начина, по който организацията работи и обслужва хората, подкрепена от технологии, нови процеси, роли и умения. Не се свежда до инсталиране на софтуер.",
    "definition": "A change in how an organization operates and serves people, supported by technology, redesigned processes, roles, and skills. It is more than installing software.",
    "exampleBg": "Училище не просто сканира формуляри. То променя заявяването, одобрението и проследяването на целия процес.",
    "example": "A school does not just scan forms. It redesigns how people submit, approve, and track requests."
  },
  "Product Innovation": {
    "termBg": "Продуктова иновация",
    "definitionBg": "Нов или съществено подобрен продукт, въведен за ползване. Конкретна полза или възможност трябва да се е променила, не само външният вид.",
    "definition": "A new or substantially improved product introduced for use. A meaningful benefit or capability must change, not just its appearance.",
    "exampleBg": "Приложението започва да работи без интернет, което позволява да се ползва и по време на теренна работа.",
    "example": "An app gains offline support, making it usable during fieldwork."
  },
  "Service Innovation": {
    "termBg": "Иновация в услугата",
    "definitionBg": "Нов или съществено подобрен начин клиентът да получи услуга. Може да се промени достъпът, обслужването или самото предложение.",
    "definition": "A new or substantially improved way for customers to receive a service. Access, delivery, or the offer itself can change.",
    "exampleBg": "Клиентът вече резервира точен час за консултация вместо да чака на опашка.",
    "example": "A customer now books a specific consultation time instead of waiting in a queue."
  },
  "Process Innovation": {
    "termBg": "Процесна иновация",
    "definitionBg": "Въведен нов или съществено подобрен начин за изпълнение на работа. Гледаш какъв резултат се е променил: време, качество, грешки или ресурс.",
    "definition": "A new or substantially improved way of carrying out work that has been put into use. Look for a change in time, quality, errors, or resource use.",
    "exampleBg": "Заявките отиват директно при отговорника и вече не минават през три различни таблици.",
    "example": "Requests go directly to the person responsible instead of passing through three separate spreadsheets."
  },
  "Disruptive Innovation": {
    "termBg": "Дисруптивна иновация",
    "definitionBg": "Решение, което първо намира място сред пренебрегвани или нови клиенти, често с по-достъпно предложение, и постепенно може да измести утвърдени доставчици. Не всяка голяма технологична промяна е дисруптивна.",
    "definition": "An innovation that starts with overlooked or new customers, often with a more accessible offer, and can eventually displace established providers. Not every major technological change is disruptive.",
    "exampleBg": "Евтин и прост инструмент започва с екипи, които не могат да си позволят утвърдените системи. После постепенно покрива и повече от нуждите на техните клиенти.",
    "example": "A low-cost, simple tool starts with teams that cannot afford established systems and gradually begins to serve more of those providers’ customers."
  },
  "Adoption": {
    "termBg": "Възприемане на решение",
    "definitionBg": "Започване и продължаване на употребата. Харесванията и регистрациите показват интерес, но не са приемане на решението, ако човек не го ползва.",
    "definition": "Starting and continuing to use a solution. Likes and signups may show interest but are not adoption unless people actually use it.",
    "exampleBg": "Три екипа са се регистрирали. Само един използва новия график всяка седмица.",
    "example": "Three teams have signed up. Only one uses the new schedule every week."
  },
  "Network Effects": {
    "termBg": "Мрежови ефекти",
    "definitionBg": "Ползата за потребителя се променя, когато в мрежата се включат още участници. Ефектите не са автоматично добри: възможностите може да се увеличат, но може да се затрудни намирането на подходящи хора или предложения.",
    "definition": "The value users get changes as more participants join. Network effects can be positive or negative and are not automatically good: people may have more options but struggle to find the right ones.",
    "exampleBg": "В платформа за размяна на учебници повече активни ученици в твоето училище означават по-голям шанс да намериш конкретна книга.",
    "example": "In a textbook swap, more active students at your school improve the odds of finding the book you need."
  },
  "Digital Platform": {
    "termBg": "Дигитална платформа",
    "definitionBg": "Дигитална среда с правила, която позволява на хора, екипи или организации да взаимодействат, обменят или предлагат нещо. Сайт с информация невинаги е платформа.",
    "definition": "A digital environment with rules that lets people, teams, or organizations interact, exchange something, or make offers. An informational website is not necessarily a platform.",
    "exampleBg": "Купувачи намират оферти от различни продавачи и поръчват през една система.",
    "example": "Buyers find listings from different sellers and place orders through one system."
  },
  "Marketplace": {
    "termBg": "Онлайн пазар",
    "definitionBg": "Платформа, която среща отделни продавачи и купувачи. За разлика от обикновения онлайн магазин, тя не е непременно продавач на всички предложения.",
    "definition": "A platform that brings independent sellers and buyers together. Unlike a typical online shop, it is not necessarily the seller of every listing.",
    "exampleBg": "Различни пекарни публикуват собствени менюта, а офисите избират от кого да поръчат.",
    "example": "Different bakeries post their own menus, and offices choose which bakery to order from."
  },
  "Conversion Rate": {
    "termBg": "Процент на конверсия",
    "definitionBg": "Делът от една ясно определена група, който извършва желаното действие. Посочи кой влиза в знаменателя и за коя стъпка и период смяташ.",
    "definition": "The share of a clearly defined group that takes the desired action. State who counts in the denominator and which step and period you are measuring.",
    "exampleBg": "12 платили от 60 започнати поръчки означава 20% от започната поръчка до плащане. Това не е процентът за всички посетители.",
    "example": "12 payments from 60 started orders give a 20% checkout completion rate. That is not the rate for all visitors."
  },
  "Funnel": {
    "termBg": "Фуния на продажбите",
    "definitionBg": "Модел на стъпките от първия контакт до желаното действие. Сравняваш колко хора продължават на всяка стъпка, но числата сами не казват защо някой се отказва.",
    "definition": "A model of the steps from first contact to a desired action. You compare how many people move forward at each step, but the numbers alone do not tell you why someone leaves.",
    "exampleBg": "200 влизат в страницата, 60 започват поръчка и 12 плащат. Първо проверяваш какво се случва при плащането.",
    "example": "200 people visit the page, 60 start an order, and 12 pay. Start by investigating what happens during checkout."
  },
  "Key Performance Indicator (KPI)": {
    "termBg": "Ключов показател за изпълнение (KPI)",
    "definitionBg": "Показател, който си избрал, за да прецениш дали постигаш определена цел. Ако не знаеш какво решение ще вземеш при промяна на числото, то вероятно не е ключово.",
    "definition": "A measure you choose to judge progress toward a specific objective. If you do not know what decision a change in the number would affect, it probably is not a key indicator.",
    "exampleBg": "Целта е повече завършени поръчки. Следиш какъв дял от започналите поръчка плащат, а не само броя гледания.",
    "example": "The objective is more completed orders. Track the share of started orders that reach payment, not just page views."
  },
  "KPI": {
    "termBg": "Ключов показател за изпълнение (KPI)",
    "definitionBg": "Съкращение от Key Performance Indicator. Това е измерител, избран за конкретна цел, не общо име за всички числа в отчета.",
    "definition": "Short for Key Performance Indicator: a measure selected for a specific goal, not a label for every number in a report.",
    "exampleBg": "При цел за навременна доставка KPI е делът на поръчките, доставени до обещания час.",
    "example": "For on-time delivery, a KPI is the share of orders delivered by the promised time."
  },
  "Baseline": {
    "termBg": "Изходно ниво",
    "definitionBg": "Показателят преди промяната, с който ще сравниш резултата след нея. Мери със същото определение и, доколкото е възможно, при сходни условия.",
    "definition": "The starting point you measure before a change and compare against afterward. Use the same definition and, where possible, comparable conditions.",
    "exampleBg": "Преди да преместиш цената на доставката, записваш какъв дял от започнатите поръчки завършват с плащане.",
    "example": "Before moving the delivery fee, record the share of started orders that reach payment."
  },
  "Retention Rate": {
    "termBg": "Процент на задържане",
    "definitionBg": "Делът от определена група потребители, който остава активен или продължава да плаща след зададен период. Кажи какво означава „активен“ за случая.",
    "definition": "The share of a defined group of users who remain active or keep paying after a specified period. Say what “active” means in your case.",
    "exampleBg": "8 от 20 офиса с първа поръчка през октомври поръчват и през ноември: 40% задържане според това определение.",
    "example": "8 of 20 offices that first ordered in October also order in November: 40% retention by that definition."
  },
  "Churn Rate": {
    "termBg": "Процент на отпадане",
    "definitionBg": "Делът от началната група клиенти или абонати, който спира да ползва или плаща през периода. Уточни какво броиш за отпадане.",
    "definition": "The share of a starting group of customers or subscribers who stop using or paying during a period. Define what counts as leaving.",
    "exampleBg": "2 от 20 офиса отменят месечния абонамент през ноември. За тази начална група отпадането е 10%.",
    "example": "2 of 20 offices cancel a monthly subscription in November. Churn for that starting group is 10%."
  },
  "Customer Acquisition Cost (CAC)": {
    "termBg": "Разход за придобиване на клиент (CAC)",
    "definitionBg": "Разходите за привличане и продажби, отнесени към броя нови клиенти за съответния период или кампания. Регистрацията не е клиент, ако броиш платилите.",
    "definition": "Acquisition and sales costs divided by new customers for the relevant period or campaign. A signup is not a customer if your definition requires payment.",
    "exampleBg": "Двеста евро разход за кампания с 10 нови платили клиента означават 20 евро CAC за кампанията.",
    "example": "A campaign that costs 200 euros and brings in 10 new paying customers has a campaign CAC of 20 euros."
  },
  "CAC": {
    "termBg": "Разход за придобиване на клиент (CAC)",
    "definitionBg": "Съкращение от Customer Acquisition Cost. Разделяш разходите за придобиване на броя нови клиенти, които отчиташ за същия обхват.",
    "definition": "Short for Customer Acquisition Cost. Divide acquisition spending by the number of new customers measured over the same scope.",
    "exampleBg": "Разход 80 евро и 4 нови платили клиента означават 20 евро на клиент.",
    "example": "Spending 80 euros and acquiring 4 new paying customers gives a cost of 20 euros per customer."
  },
  "Customer Lifetime Value (CLV)": {
    "termBg": "Стойност на клиента за целия период (CLV)",
    "definitionBg": "Оценка на стойността, която клиентът носи за цялото време, през което купува. Уточни дали работиш с приходи или с принос след преки разходи, преди да сравняваш с CAC.",
    "definition": "An estimate of the value a customer brings over the entire relationship. State whether you mean revenue or contribution after direct costs before comparing it with CAC.",
    "exampleBg": "При очаквани пет покупки с принос 8 евро всяка прогнозният принос от клиента е 40 евро, преди други разходи.",
    "example": "Five expected purchases contributing 8 euros each give an estimated customer contribution of 40 euros before other costs."
  },
  "CLV": {
    "termBg": "Стойност на клиента за целия период (CLV)",
    "definitionBg": "Съкращение от Customer Lifetime Value. Оценката зависи от допусканията за честота, продължителност и стойност на покупките. Не смесвай приход и печалба.",
    "definition": "Short for Customer Lifetime Value. The estimate depends on assumptions about purchase frequency, duration, and value. Do not mix revenue and profit.",
    "exampleBg": "Ако средният клиент прави четири поръчки с по 9 евро принос, грубата оценка е 36 евро принос.",
    "example": "If the average customer places four orders with a 9 euros contribution each, a rough estimate is 36 euros of contribution."
  },
  "LTV": {
    "termBg": "Стойност за целия период (LTV)",
    "definitionBg": "Lifetime Value е общо название за оценка на стойността за целия период. За клиент често се употребява като CLV; запиши по коя формула смяташ, защото няма един универсален начин.",
    "definition": "Lifetime Value is a general name for value estimated over a lifetime. For customers it is often used like CLV; record your formula because there is no single universal calculation.",
    "exampleBg": "При 6 месеца очакван абонамент и 10 евро принос месечно получаваш 60 евро по тази опростена сметка.",
    "example": "An expected six-month subscription with a 10 euros monthly contribution gives 60 euros in this simplified calculation."
  },
  "Unit Economics": {
    "termBg": "Икономика на една продажба или клиент",
    "definitionBg": "Проверка колко приход и какви преки или променливи разходи носи една ясно определена единица: поръчка, продукт или клиент. Не смесвай различни единици в една сметка.",
    "definition": "An analysis of revenue and direct or variable costs per clearly defined unit: an order, a product, or a customer. Do not mix units in the same calculation.",
    "exampleBg": "Поръчка носи 20 евро приход. Продуктът, опаковката и доставката струват 14 евро; остават 6 евро за покриване на постоянните разходи.",
    "example": "An order brings in 20 euros. Goods, packaging, and delivery cost 14 euros, leaving 6 euros to cover fixed costs."
  },
  "Contribution Margin": {
    "termBg": "Марж на приноса",
    "definitionBg": "Приходът минус променливите разходи. Сумата остава за покриване на постоянните разходи и евентуална печалба; може да се изрази и като процент от прихода.",
    "definition": "Revenue minus variable costs. It is the amount left to cover fixed costs and, if anything remains, profit. It can also be expressed as a share of revenue.",
    "exampleBg": "Поръчка за 20 евро с 14 евро променливи разходи дава 6 евро принос, или 30% от прихода.",
    "example": "An order worth 20 euros with 14 euros of variable costs contributes 6 euros, or 30% of revenue."
  },
  "Break-even Point": {
    "termBg": "Точка на равновесие",
    "definitionBg": "Обемът, при който общите приходи са равни на общите разходи. При еднакъв принос на продажба разделяш постоянните разходи на приноса за една продажба.",
    "definition": "The volume at which total revenue equals total costs. With a constant contribution per sale, divide fixed costs by contribution per sale.",
    "exampleBg": "При 300 евро постоянни разходи и 6 евро принос от поръчка трябват 50 поръчки, за да покриеш разходите.",
    "example": "With 300 euros in fixed costs and 6 euros of contribution per order, you need 50 orders to break even."
  },
  "Cash Flow": {
    "termBg": "Паричен поток",
    "definitionBg": "Действителните парични постъпления и плащания за период. Може да имаш отчетен приход, но да нямаш парите, ако клиентът ще плати по-късно.",
    "definition": "The cash that actually comes in and goes out during a period. You can have recorded revenue without the cash if a customer will pay later.",
    "exampleBg": "Доставяш през ноември, плащаш на пекарната веднага, но клиентът плаща през декември. През ноември имаш разход на пари без това постъпление.",
    "example": "You deliver in November and pay the bakery immediately, but the customer pays in December. November has the cash outflow without that inflow."
  },
  "Burn Rate": {
    "termBg": "Темп на изразходване на средствата",
    "definitionBg": "Колко пари изразходва бизнесът за период, обикновено месец. Когато смяташ нетния темп, изваждаш постъпленията от плащанията и уточняваш периода.",
    "definition": "How much cash a business uses in a period, usually a month. For net burn, subtract cash inflows from outflows and state the period.",
    "exampleBg": "При 4000 евро платени разходи и 2500 евро постъпления през ноември нетният темп е 1500 евро за месеца.",
    "example": "With 4,000 euros paid out and 2,500 euros received in November, net burn is 1,500 euros for the month."
  },
  "Runway": {
    "termBg": "Месеци до изчерпване на средствата",
    "definitionBg": "Приблизително колко време стигат наличните пари при сегашния нетен темп на изразходване. Ако темпът се промени, сметката също се променя.",
    "definition": "An estimate of how long available cash will last at the current net burn rate. If the burn rate changes, the estimate changes too.",
    "exampleBg": "При 9000 евро наличност и 1500 евро нетен месечен разход средствата стигат за около 6 месеца при същите условия.",
    "example": "With 9,000 euros in cash and monthly net burn of 1,500 euros, the business has about six months under the same conditions."
  },
  "ROAS": {
    "termBg": "Приход спрямо разхода за реклама (ROAS)",
    "definitionBg": "Отношението между приходите, отчетени за рекламата, и похарченото за нея. ROAS не включва всички разходи и сам по себе си не показва печалба.",
    "definition": "Attributed advertising revenue divided by advertising spend. ROAS does not include every cost and does not by itself show whether the campaign was profitable.",
    "exampleBg": "300 евро отчетен приход при 100 евро за реклама дават ROAS 3. За да видиш печалбата, трябват и разходите по поръчките.",
    "example": "300 euros in attributed revenue from 100 euros in ad spend gives a ROAS of 3. To estimate profit, you also need order costs."
  },
  "ROI": {
    "termBg": "Възвръщаемост на инвестицията (ROI)",
    "definitionBg": "Сравнение на нетната полза от инвестиция с нейния разход. При процент делиш нетната полза на инвестираната сума и умножаваш по 100.",
    "definition": "The net benefit of an investment relative to its cost. Divide net benefit by the amount invested and multiply by 100 for a percentage.",
    "exampleBg": "Инвестираш 100 евро, а общата полза е 140 евро При 40 евро нетна полза ROI е 40%.",
    "example": "You invest 100 euros and receive 140 euros in total benefits. With a net benefit of 40 euros, ROI is 40%."
  },
  "CTR": {
    "termBg": "Процент на кликване (CTR)",
    "definitionBg": "Делът от показванията, довели до кликване. Числото не казва дали човекът после е купил или е направил друга желана стъпка.",
    "definition": "The share of impressions that produce a click. It does not tell you whether the person bought or completed a later action.",
    "exampleBg": "50 клика от 1000 показвания означават CTR 5%. Колко от тези хора купуват е отделен въпрос.",
    "example": "50 clicks from 1,000 impressions give a CTR of 5%. How many of those people buy is a separate question."
  },
  "Attribution": {
    "termBg": "Отчитане на приноса на каналите",
    "definitionBg": "Правило, по което свързваш дадено действие с един или няколко контакта на клиента с бизнеса. То разпределя заслуга по модел, но не доказва, че конкретна реклама е причинила покупката.",
    "definition": "A rule for assigning credit for an action to one or more touchpoints. The model distributes credit; it does not prove a particular ad caused the purchase.",
    "exampleBg": "Човек вижда видео, после търси името и купува. Моделът „последен клик“ приписва покупката на търсенето.",
    "example": "Someone sees a video, searches for the brand, and buys. A last-click model credits search."
  },
  "Positioning": {
    "termBg": "Позициониране",
    "definitionBg": "Решение за кого е предложението, спрямо каква алтернатива ще го сравни и каква важна разлика искаш да разбере. Не е само слоган.",
    "definition": "A choice about whom an offer is for, what alternatives people will compare it with, and what meaningful difference they should understand. It is more than a slogan.",
    "exampleBg": "„Сутрешна доставка за малки офиси без столова“ казва за кого е услугата и кога е полезна. „Променяме света“ не казва това.",
    "example": "“Early delivery for small offices without a canteen” says who the service is for and when it helps. “Changing the world” does not."
  },
  "Brand Positioning": {
    "termBg": "Позициониране на марката",
    "definitionBg": "Мястото, което искаш марката да заеме спрямо конкурентите в представите на конкретни хора. То трябва да личи от предложението и опита, не само от рекламата.",
    "definition": "The place you want a brand to occupy relative to alternatives for a particular audience. It should show up in the offer and experience, not only in advertising.",
    "exampleBg": "Обещаваш предвидимост, не най-ниска цена, и показваш точния час за доставка още при поръчка.",
    "example": "You promise predictability, not the lowest price, and show the delivery time as soon as people order."
  },
  "Segmentation": {
    "termBg": "Сегментиране",
    "definitionBg": "Разделяне на пазара на групи с близки нужди или сходно поведение. Полезният сегмент е този, за който би взел различно решение.",
    "definition": "Dividing a market into groups with similar needs or behavior. A useful segment is one you would make a different decision for.",
    "exampleBg": "Офиси без столова и офиси със столова имат различни причини да търсят външна доставка.",
    "example": "Offices with and without a canteen have different reasons to look for outside delivery."
  },
  "Targeting": {
    "termBg": "Избор на целева група",
    "definitionBg": "Решение към коя група ще насочиш предложението и комуникацията си първо. Не е нужно всеки, който би могъл да купи, да е приоритет.",
    "definition": "Choosing which group your offer and communication will focus on first. Not everyone who might buy needs to be a priority.",
    "exampleBg": "За пробния месец работиш с офиси до 30 души в един район, за да провериш доставката с наличния транспорт.",
    "example": "For the pilot month you focus on offices of up to 30 people in one district so you can test delivery with the transport you have."
  },
  "Target Audience": {
    "termBg": "Целева аудитория",
    "definitionBg": "Хората, до които трябва да стигне конкретно послание. Те може да купуват, да ползват, да одобряват или да влияят върху решението.",
    "definition": "The people a particular message needs to reach. They may buy, use, approve, or influence the decision.",
    "exampleBg": "Едно видео е за учениците, които ще ползват продукта. Друга страница е за директорите, които ще решат дали да го въведат.",
    "example": "One video speaks to students who will use the product. A different page speaks to school leaders who decide whether to adopt it."
  },
  "Persona": {
    "termBg": "Профил на типичен клиент",
    "definitionBg": "Кратко описание на повтарящи се нужди, навици и условия при реални хора от сегмента. Измисленото име е помощно средство; подробностите трябва да стъпват на наблюдения.",
    "definition": "A short profile of recurring needs, habits, and constraints among real people in a segment. A fictional name is fine; the details should come from observations.",
    "exampleBg": "В четири разговора офис мениджърите казват, че не искат да събират пари от колегите. Това е полезна част от профила.",
    "example": "In four interviews, office managers say they do not want to collect money from colleagues. That belongs in the profile."
  },
  "ICP": {
    "termBg": "Профил на идеалния клиент (ICP)",
    "definitionBg": "Характеристики на хората или организациите, за които предложението е особено подходящо и които бизнесът може да обслужва добре. Не е списък с желания без наблюдения.",
    "definition": "The characteristics of people or organizations that are a strong fit for the offer and that the business can serve well. It is not a wish list unsupported by evidence.",
    "exampleBg": "Офис в района, без столова, с 15–30 души и човек, който вече организира общи поръчки.",
    "example": "An office in the delivery area, with no canteen, 15–30 people, and someone already organizing group orders."
  },
  "Channel Strategy": {
    "termBg": "Стратегия за каналите",
    "definitionBg": "Решение в кои канали ще работиш, каква роля има всеки и как ще сравниш резултатите. Не е списък с всички социални мрежи.",
    "definition": "A decision about which channels to use, what each is for, and how to compare results. It is not a list of every social network.",
    "exampleBg": "Препоръките помагат да стигнеш до нови офиси, а имейлът служи за повторни седмични поръчки.",
    "example": "Referrals help reach new offices, and email supports repeat weekly orders."
  },
  "Call to Action": {
    "termBg": "Призив за действие",
    "definitionBg": "Ясно указание какво да направи човекът след като види страницата, съобщението или рекламата. Действието трябва да отговаря на целта и на етапа, в който е човекът.",
    "definition": "A clear indication of what to do next after seeing a page, message, or ad. The action should fit the objective and where the person is in the decision process.",
    "exampleBg": "„Виж менюто за петък“ е по-конкретно на този екран от „Научи повече“.",
    "example": "“See Friday’s menu” is more specific on this screen than “Learn more.”"
  },
  "CTA": {
    "termBg": "Призив за действие (CTA)",
    "definitionBg": "Съкращение от Call to Action. Най-често е бутон или изречение, което назовава следващото действие.",
    "definition": "Short for Call to Action. Usually a button or a sentence that names the next action.",
    "exampleBg": "Бутон „Запази пробна доставка“ казва какво ще направиш при натискане.",
    "example": "A “Book a trial delivery” button tells you what clicking it will do."
  },
  "Backlink": {
    "termBg": "Входяща връзка (backlink)",
    "definitionBg": "Връзка от страница на друг сайт към твоя страница. Не е „обратна връзка“ в смисъл на коментар и не гарантира по-предна позиция в търсачката.",
    "definition": "A link from a page on another website to a page on yours. It is not feedback, and it does not guarantee a higher search ranking.",
    "exampleBg": "Статия на местна бизнес асоциация води към твоята страница с графика за доставки.",
    "example": "An article by a local business association links to your delivery schedule."
  },
  "Search Intent": {
    "termBg": "Намерение при търсене",
    "definitionBg": "Задачата, която човек се опитва да реши с търсенето си: да се ориентира, да сравни, да намери конкретно място или да купи.",
    "definition": "The task a person is trying to accomplish by searching: learn, compare, find a particular destination, or buy.",
    "exampleBg": "„Какво е канава на бизнес модела?“ търси обяснение. „Шаблон за канава за изтегляне“ търси готов инструмент.",
    "example": "“What is a business model canvas?” asks for an explanation. “Download a business model canvas template” asks for a resource."
  },
  "Content Marketing": {
    "termBg": "Маркетинг чрез съдържание",
    "definitionBg": "Планирано създаване и разпространяване на полезно съдържание за конкретни хора. То им помага да решат задача и да разберат какво предлага бизнесът, без всяка публикация да е реклама.",
    "definition": "Planning, creating, and distributing useful material for a specific audience. It helps people solve a task and understand the business without making every piece an ad.",
    "exampleBg": "Пекарна публикува пример как офис да изчисли броя закуски за среща, вместо всяка публикация да е само ценова оферта.",
    "example": "A bakery shares a way to estimate how many breakfasts an office meeting needs instead of making every post a price offer."
  },
  "Content Calendar": {
    "termBg": "Календар на съдържанието",
    "definitionBg": "Работен график: какво ще публикуваме, за кого, кога, в кой канал и кой го подготвя. Може да съдържа и целта на всяка публикация.",
    "definition": "A working schedule of what will be published, for whom, when, through which channel, and by whom. It can also include the purpose of each piece.",
    "exampleBg": "Във вторник публикуваш меню в имейла, а в четвъртък отговор на чест въпрос в сайта. Знаеш кой отговаря за всяко.",
    "example": "On Tuesday the email carries the menu; on Thursday the website answers a common question. Someone owns each piece."
  },
  "Marketing Budget": {
    "termBg": "Маркетингов бюджет",
    "definitionBg": "План какво можеш да похарчиш и за какво: създаване, реклама, инструменти или работа на хора. Планираната сума и реалният разход се следят отделно.",
    "definition": "A plan for how much you can spend and what it covers: production, ads, tools, or people’s work. Track planned and actual spending separately.",
    "exampleBg": "От 300 евро 120 са за видео, 150 за разпространение, а 30 остават резерв. След края записваш реалните суми.",
    "example": "Of 300 euros, 120 is for video, 150 for distribution, and 30 is a reserve. Record the actual amounts at the end."
  },
  "Marketing Campaign": {
    "termBg": "Маркетингова кампания",
    "definitionBg": "Свързани действия за конкретна аудитория, цел и период. Имат общо послание и начин да отчетеш резултата.",
    "definition": "Coordinated actions for a specific audience, objective, and time period. They share a message and a way to measure results.",
    "exampleBg": "За две седмици каниш офис мениджъри на пробна доставка чрез имейл и препоръки и броиш реално направените поръчки.",
    "example": "For two weeks you invite office managers to try delivery through email and referrals, then count actual orders."
  },
  "SEO": {
    "termBg": "Оптимизация за търсачки (SEO)",
    "definitionBg": "Работа по съдържанието и устройството на сайта, за да могат търсачките да намират и разбират страниците и хората да получават полезен отговор. Не плащаш за самото органично показване, но работата има цена.",
    "definition": "Work on a site’s content and structure so search engines can find and understand its pages and people receive useful answers. Organic placement is not paid ad placement, but the work still costs time or money.",
    "exampleBg": "Страницата за доставка обяснява района, цената и как се поръчва, вместо да повтаря „доставка София“ без полезни подробности.",
    "example": "The delivery page explains the service area, cost, and how to order instead of repeating “Sofia delivery” without useful details."
  },
  "Landing Page": {
    "termBg": "Целева страница",
    "definitionBg": "Страницата, на която човек попада от конкретна реклама, търсене или препоръка. Тя трябва да отговори на обещанието от предишната стъпка.",
    "definition": "The page someone reaches from a particular ad, search, or referral. It should fulfill the promise made in the previous step.",
    "exampleBg": "Реклама за петъчна закуска води до петъчното меню и поръчка, не до общата начална страница.",
    "example": "An ad for Friday breakfast leads to Friday’s menu and ordering, not a generic home page."
  },
  "Brand": {
    "termBg": "Марка",
    "definitionBg": "Името и знаците помагат да разпознаеш бизнеса, но марката е и какво хората очакват от него след реалния си опит. Не се изчерпва с логото.",
    "definition": "Names and visual marks help people recognize a business, but a brand also includes what people expect based on their experience. It does not end with a logo.",
    "exampleBg": "Хората очакват пекарната да пристига навреме, защото вече са го виждали, не защото логото има часовник.",
    "example": "People expect the bakery to arrive on time because it has done so before, not because its logo shows a clock."
  },
  "Tone of Voice": {
    "termBg": "Тон на общуване",
    "definitionBg": "Начинът, по който марката говори: какви думи използва, доколко е формална и как се обръща към хората. Тонът може да се адаптира към ситуацията, без да става неузнаваем.",
    "definition": "How a brand speaks: its word choices, level of formality, and way of addressing people. Tone can adapt to the situation without becoming unrecognizable.",
    "exampleBg": "При закъснение пишеш „Поръчката идва в 9:15. Съжаляваме за забавянето“, не „Приключението на закуската продължава!“",
    "example": "For a late delivery, write “Your order will arrive at 9:15. Sorry for the delay,” not “The breakfast adventure continues!”"
  },
  "Artificial Intelligence (AI)": {
    "termBg": "Изкуствен интелект (AI)",
    "definitionBg": "Общо име за системи, които решават задачи като разпознаване, прогнозиране или създаване на съдържание. Това, че системата дава убедителен отговор, не означава, че е права или че носи отговорност за решението.",
    "definition": "An umbrella term for systems that handle tasks such as recognition, prediction, or content generation. A convincing answer does not mean the system is right or accountable for the decision.",
    "exampleBg": "Система групира клиентски оплаквания. Човек преглежда примерите, преди да промени процеса за обслужване.",
    "example": "A system groups customer complaints. A person reviews samples before changing the support process."
  },
  "Generative AI": {
    "termBg": "Генеративен изкуствен интелект",
    "definitionBg": "Вид система, която създава нов текст, изображения, звук или код според заявка и налична информация. Резултатът е материал за преценка, а не потвърден факт.",
    "definition": "A system that generates new text, images, audio, or code from a request and available information. Its output is material to assess, not a verified fact.",
    "exampleBg": "Даваш анонимизирано описание на казус и получаваш три идеи за въпроси. Сравняваш ги с това, което вече знаеш.",
    "example": "You give it an anonymized case description and get three possible questions. You check them against what you already know."
  },
  "Machine Learning": {
    "termBg": "Машинно обучение",
    "definitionBg": "Подход, при който модел намира закономерности в данни или друга обратна връзка при обучението, вместо човек да зададе всички правила предварително. Проверката е с примери извън обучението.",
    "definition": "An approach in which a model learns patterns from data or other training signals rather than receiving every rule by hand. Evaluate it on examples it did not learn from.",
    "exampleBg": "Обучаваш модел с минали заявки и проверяваш дали разпределя нови заявки правилно, без да е виждал отговорите им.",
    "example": "You train a model on past requests and check whether it routes new requests correctly without seeing their answers."
  },
  "LLM": {
    "termBg": "Голям езиков модел (LLM)",
    "definitionBg": "Модел, обучен с големи количества материал, който обработва езиков контекст и генерира текст. Той може да помага с обобщение, но не е автоматично база с проверени факти.",
    "definition": "A model trained on large amounts of material that processes language context and generates text. It can help summarize but is not automatically a verified factual database.",
    "exampleBg": "Използваш езиков модел да предложи писмо, после проверяваш имената, числата и обещанията преди изпращане.",
    "example": "You use a language model to draft a message, then check the names, numbers, and promises before sending it."
  },
  "Prompt": {
    "termBg": "Заявка към AI (prompt)",
    "definitionBg": "Това, което подаваш на модела: задачата, нужния контекст, ограниченията и очаквания резултат. Не добавяй лични данни, ако не са нужни.",
    "definition": "What you provide to the model: the task, relevant context, constraints, and expected output. Do not include personal data unless needed.",
    "exampleBg": "„Използвай само данните в таблицата. Покажи формулата, резултата и какво още не знаем.“",
    "example": "“Use only the numbers in the table. Show the formula, the result, and what we still do not know.”"
  },
  "System Prompt": {
    "termBg": "Системни инструкции към AI",
    "definitionBg": "Инструкции от приложението за ролята, поведението и границите на модела. Потребителската заявка дава конкретната задача. Инструкциите са насока, а не гаранция.",
    "definition": "Instructions from the application about the model’s role, behavior, and boundaries. The user request supplies the specific task. Instructions guide behavior but do not guarantee it.",
    "exampleBg": "„Ментор Кики“ получава указание да пита за доказателства, а ученикът пита дали 12 плащания означават, че рекламата не работи.",
    "example": "“Mentor Kiki” is instructed to ask for evidence; a student asks whether 12 payments mean the ad failed."
  },
  "Few-shot": {
    "termBg": "Задаване на няколко примера",
    "definitionBg": "Подаваш на модела няколко примера за задача и очакван резултат, преди да му дадеш новия случай. Това насочва отговора, без да е необходимо ново обучение.",
    "definition": "Providing a few examples of the task and desired output before asking the model to handle a new case. This guides the response without retraining the model.",
    "exampleBg": "Показваш два начина да разделиш факт от предположение и даваш трети казус за анализ.",
    "example": "You show two examples of distinguishing observation from assumption, then provide a third case to analyze."
  },
  "Hallucination": {
    "termBg": "Убедителен, но неподкрепен отговор на AI",
    "definitionBg": "Когато моделът представя невярна или неподкрепена информация като сигурен факт. При важни решения проверяваш твърдението в източника, не само дали звучи правдоподобно.",
    "definition": "When a model presents incorrect or unsupported information as fact. For important decisions, check the claim against the source rather than relying on how plausible it sounds.",
    "exampleBg": "Моделът посочва отчет, който не съществува. Търсиш самия отчет, преди да цитираш числото.",
    "example": "The model cites a report that does not exist. You look for the actual report before quoting the number."
  },
  "Context Window": {
    "termBg": "Контекстен прозорец",
    "definitionBg": "Ограниченото количество информация, което моделът може да обработва наведнъж. В него попадат инструкции, съобщения и подадени материали според приложението.",
    "definition": "The limited amount of information a model can process at once. Depending on the application, it includes instructions, messages, and supplied materials.",
    "exampleBg": "За анализ на дълъг отчет даваш нужната таблица и съответните бележки, вместо да очакваш моделът да използва всичко наведнъж.",
    "example": "For a long report, provide the relevant table and notes rather than expecting the model to use everything at once."
  },
  "Human-in-the-loop": {
    "termBg": "Човек в процеса на проверка",
    "definitionBg": "Стъпка, на която човек преглежда, поправя или решава дали да одобри автоматично предложение. Това трябва да е реална възможност за намеса, а не отметка след като действието вече е приключило.",
    "definition": "A step at which a person reviews, corrects, or decides whether to approve an automated suggestion. It should allow real intervention, not just a checkbox after the action is complete.",
    "exampleBg": "AI предлага оценка по критерии. Преподавателят проверява работата по критериите и определя крайната оценка.",
    "example": "AI suggests a score using a rubric. The teacher checks the work against the criteria and decides the final score."
  },
  "Human Oversight": {
    "termBg": "Човешки надзор",
    "definitionBg": "Организация на отговорността: кой следи системата, кога проверява резултатите и как може да спре или промени процеса. Не се свежда до това някой да погледне един отговор.",
    "definition": "Arrangements for who monitors a system, when outputs are checked, and how someone can stop or change the process. It goes beyond looking at one answer.",
    "exampleBg": "Екипът определя кой преглежда оплакванията, кой спира автоматичните съобщения и кой проверява какво се е случило.",
    "example": "The team names who reviews complaints, who pauses automatic messages, and who investigates what happened."
  },
  "Grounding": {
    "termBg": "Обвързване на отговора с източници",
    "definitionBg": "Даваш на модела конкретни данни или документи, на които да основава отговора си. После проверяваш дали източникът действително подкрепя написаното.",
    "definition": "Providing data or documents that the model should use to support its answer. Then check whether the source really supports the claim.",
    "exampleBg": "Моделът обяснява конверсията от подадената таблица. Ти проверяваш числата в същата таблица.",
    "example": "The model explains conversion from the supplied table. You check the numbers against that same table."
  },
  "RAG": {
    "termBg": "Генериране с извличане на информация (RAG)",
    "definitionBg": "Подход, при който системата първо намира откъси от налична база с материали, после подава откъсите на модела, за да изготви отговор. Грешно намерен източник може да доведе до грешен отговор.",
    "definition": "An approach in which a system first retrieves passages from a collection and then gives those passages to a model to generate a response. Retrieving the wrong material can lead to the wrong answer.",
    "exampleBg": "Менторът намира откъс от урока за тест на идея и използва точно него, вместо да разчита само на наученото при обучението.",
    "example": "The mentor retrieves a passage from the lesson on testing an idea and uses it rather than relying only on training."
  },
  "AI Agent": {
    "termBg": "AI агент",
    "definitionBg": "Система, която може да планира следваща стъпка и да използва разрешени инструменти за постигане на цел. Определи какво може да прочете, какво може да промени и кога спира за одобрение.",
    "definition": "A system that can choose a next step and use permitted tools to pursue a goal. Define what it can read, what it can change, and when it must stop for approval.",
    "exampleBg": "Агент намира непотвърдени поръчки и подготвя напомняния, но човек одобрява изпращането.",
    "example": "An agent finds unconfirmed orders and drafts reminders, but a person approves sending them."
  },
  "AI-use Log": {
    "termBg": "Дневник за използване на AI",
    "definitionBg": "Кратка бележка за какво си ползвал AI, кое си проверил, кое си променил или отхвърлил и какво е твое решение. Не включвай имена, пароли или ненужни лични данни.",
    "definition": "A short record of what you used AI for, what you checked, revised, or rejected, and which decisions are yours. Do not include names, passwords, or unnecessary personal information.",
    "exampleBg": "„Моделът предложи три причини за отказ от покупка. Проверих таксата в сайта и оставих другите две като хипотези.“",
    "example": "“The model suggested three reasons for checkout abandonment. I checked the fee on the website and kept the other two as hypotheses.”"
  },
  "Data-Driven Decision Making": {
    "termBg": "Решения, подкрепени с данни",
    "definitionBg": "Използваш данни, за да сравниш варианти, и назоваваш какво още не знаеш. Числото не взема решението вместо теб.",
    "definition": "Using data to compare options while making clear what is still unknown. The number does not make the decision for you.",
    "exampleBg": "12 от 60 са платили. Проверяваш кога се вижда доставката, вместо да обявиш, че рекламата не работи.",
    "example": "12 of 60 paid. You check when the delivery fee is shown instead of declaring that the ad failed."
  },
  "Data Ethics": {
    "termBg": "Етика при работа с данни",
    "definitionBg": "Преценка дали начинът на събиране, тълкуване и използване на данни е оправдан и справедлив спрямо хората. Може да включва решения, които законът не описва подробно.",
    "definition": "Judging whether collecting, interpreting, and using data is justified and fair to the people involved. This can include decisions that the law does not describe in detail.",
    "exampleBg": "За тест на формата ползваш измислени профили, тъй като истински имена на ученици не ти трябват.",
    "example": "You test the form with fictional profiles because real student names are not needed."
  },
  "Privacy by Design": {
    "termBg": "Поверителност още при проектирането",
    "definitionBg": "Залагаш защита и ограничаване на данните от самото начало, вместо да ги добавяш след пускане. Въпросът е кое е нужно, кой вижда информацията и кога тя се премахва.",
    "definition": "Designing safeguards and data minimization in from the start rather than adding them after launch. Ask what is needed, who can see it, and when it is removed.",
    "exampleBg": "В частен пилот с измислени профили не изискваш училище, клас или пълно име, защото проверяваш само как работи формата.",
    "example": "A private pilot with fictional profiles does not ask for school, grade, or full name because it is only testing the form."
  },
  "Data Governance": {
    "termBg": "Правила за управление на данните",
    "definitionBg": "Уговорки кой отговаря за данните, кой има достъп, как се проверява качеството и как се пазят или премахват. Инструментът изпълнява правилата, но не ги решава сам.",
    "definition": "Rules for who owns data, who may access it, how quality is checked, and how data is retained or removed. Tools implement the rules but do not decide them.",
    "exampleBg": "Екипът определя кой може да редактира регистъра и кой проверява дублираните записи.",
    "example": "The team defines who can edit the register and who checks for duplicate records."
  },
  "Agile Methodology": {
    "termBg": "Гъвкав подход към разработката",
    "definitionBg": "Работиш на кратки цикли, показваш работещ резултат, събираш обратна връзка и пренареждаш следващите задачи според наученото. План има, но може да се променя.",
    "definition": "Work in short cycles, show working results, gather feedback, and adjust priorities as you learn. There is a plan, but it can change.",
    "exampleBg": "Първо екипът проверява поръчката и плащането. Едва после решава дали клиентите имат нужда от известия.",
    "example": "The team tests ordering and payment first. Then it decides whether customers need notifications."
  },
  "Customer Journey": {
    "termBg": "Път на клиента",
    "definitionBg": "Стъпките, през които човек минава, когато разбира за предложението, сравнява, купува и ползва. Гледаш и какво се случва извън сайта.",
    "definition": "The steps a person goes through when discovering, comparing, buying, and using an offer. It includes what happens away from the website.",
    "exampleBg": "Човек чува за пекарната от колега, разглежда менюто, поръчва и получава пакета на рецепция.",
    "example": "Someone hears about the bakery from a colleague, looks at the menu, places an order, and picks it up at reception."
  },
  "Design Thinking": {
    "termBg": "Дизайн мислене",
    "definitionBg": "Подход за решаване на проблеми: разбираш хората и ситуацията, формулираш проблема, разглеждаш варианти, правиш прототип и тестваш. Можеш да се върнеш назад, когато научиш нещо ново.",
    "definition": "An approach to problem-solving: understand people and their situation, define the problem, explore options, prototype, and test. You can revisit earlier steps as you learn.",
    "exampleBg": "Първо наблюдаваш как офисът събира заявки. После пробваш два начина да улесниш процеса вместо да започнеш с готово приложение.",
    "example": "You observe how an office collects requests, then try two ways to simplify the process instead of starting with a ready-made app."
  },
  "Feature": {
    "termBg": "Функция на продукта",
    "definitionBg": "Нещо конкретно, което продуктът може да прави. Ползата е какво печели човекът от него, а не самата функция.",
    "definition": "Something specific a product can do. The benefit is what people gain from it, not the feature itself.",
    "exampleBg": "„Запази адрес“ е функция. „Не пиша адреса при всяка поръчка“ е ползата.",
    "example": "“Save address” is a feature. “I do not have to type my address every time” is the benefit."
  },
  "Gamification": {
    "termBg": "Игрови елементи в неигрова среда",
    "definitionBg": "Използваш елементи като мисии, напредък, точки или серии, за да направиш полезното действие по-ясно или мотивиращо. Не заменяш задачата с гонене на точки.",
    "definition": "Using elements such as missions, progress, points, or streaks to clarify or encourage a useful action. Chasing points should not replace the real task.",
    "exampleBg": "Получаваш точки след като запишеш какво си научил от разговор с клиент, не само защото си отворил урока.",
    "example": "You earn points after recording what you learned from a customer conversation, not just for opening the lesson."
  },
  "Personalization": {
    "termBg": "Персонализиране",
    "definitionBg": "Променяш какво вижда или получава човек според нуждите, избора или поведението му. Използвай само данни, които са нужни за тази промяна.",
    "definition": "Adapting what a person sees or receives to their needs, choices, or actions. Use only data needed for that change.",
    "exampleBg": "Самостоятелен участник вижда своя проект, а човек в учебна група вижда и възложеното от преподавател.",
    "example": "An independent learner sees their own project. A person in a class also sees the assignment from the teacher."
  },
  "Product Development": {
    "termBg": "Разработване на продукт",
    "definitionBg": "Превръщаш проверена нужда в решение, което хората могат да използват, като проектираш, тестваш и подобряваш. Разработката не приключва при първото пускане.",
    "definition": "Turning a tested need into something people can use by designing, testing, and improving it. Development does not end at first release.",
    "exampleBg": "Преди да разработиш календар за доставки, проверяваш дали клиентите изобщо искат да избират часови интервал.",
    "example": "Before developing a delivery calendar, check whether customers actually want to choose a time slot."
  },
  "Product Roadmap": {
    "termBg": "План за развитие на продукта",
    "definitionBg": "Показва какви резултати или проблеми ще са приоритет сега и след това. Не е обещание за всяка функция и дата.",
    "definition": "Shows which outcomes or problems take priority now and next. It is not a promise of every feature and date.",
    "exampleBg": "Сега: надеждно запазване. След това: вход от телефон. Едва след тези проверки: по-широко пускане.",
    "example": "Now: make saving reliable. Next: test signing in on phones. Only after those checks: widen the release."
  },
  "User Experience (UX)": {
    "termBg": "Потребителско изживяване (UX)",
    "definitionBg": "Целият опит на човека с продукта: намира ли какво му трябва, разбира ли какво да направи и успява ли без излишно усилие. Не е само външният вид.",
    "definition": "A person's overall experience with a product: can they find what they need, understand what to do, and complete the task without unnecessary effort? It is more than appearance.",
    "exampleBg": "Екранът е красив, но човекът не разбира къде се запазва идеята. Това е проблем с UX.",
    "example": "A screen looks good, but the learner cannot tell where to save an idea. That is a UX problem."
  },
  "User Interface (UI)": {
    "termBg": "Потребителски интерфейс (UI)",
    "definitionBg": "Това, с което човек взаимодейства: екрани, бутони, полета, менюта или гласови команди. Интерфейсът е част от цялото потребителско изживяване.",
    "definition": "What a person interacts with: screens, buttons, fields, menus, or voice commands. The interface is part of the wider user experience.",
    "exampleBg": "Полето за име, бутонът „Запази“ и съобщението след запис са част от интерфейса.",
    "example": "The name field, Save button, and confirmation message are parts of the interface."
  },
  "Wireframe": {
    "termBg": "Схема на екран",
    "definitionBg": "Опростена схема, която показва кое къде стои и какво може да се направи на екрана. Прави се преди да решаваш цветове и стил.",
    "definition": "A simple sketch showing where things sit and what someone can do on a screen. Make it before deciding on colors and styling.",
    "exampleBg": "На лист чертаеш поле за проблема, поле за клиента и бутон за запис. Проверяваш реда, не шрифта.",
    "example": "On paper you sketch a problem field, a customer field, and a save button. You are checking order, not font."
  },
  "User Testing": {
    "termBg": "Тест с потребители",
    "definitionBg": "Даваш конкретна задача на човек от аудиторията и наблюдаваш как се справя без подсказване. Записваш къде спира или се обърква, не само дали казва, че му харесва.",
    "definition": "Give someone from the audience a specific task and watch how they handle it without hints. Record where they hesitate or get stuck, not just whether they say they like it.",
    "exampleBg": "Молиш участник да запише идея на телефон, да затвори страницата и да намери записа отново.",
    "example": "Ask a participant to save an idea on a phone, close the page, and find the saved work again."
  },
  "Customer Pain Point": {
    "termBg": "Конкретно затруднение на клиента",
    "definitionBg": "Повтарящ се проблем, загуба на време, разход или неудобство за човек в определена ситуация. Не всеки проблем е достатъчно важен, за да се търси решение.",
    "definition": "A recurring problem, time cost, expense, or frustration for someone in a specific situation. Not every difficulty is important enough to motivate a change.",
    "exampleBg": "Петък сутрин офис мениджърът губи половин час да провери кой е платил за общата поръчка.",
    "example": "On Friday mornings the office manager loses half an hour checking who has paid for the group order."
  },
  "Onboarding": {
    "termBg": "Първи стъпки в продукта",
    "definitionBg": "Помощта, с която нов човек стига до първия полезен резултат. Не е само регистрация и не трябва да изисква информация, която още не ти трябва.",
    "definition": "Guidance that gets a new user to their first useful result. It is more than registration and should not ask for details before they are needed.",
    "exampleBg": "След вход човек избира дали да разгледа темите, или да запише първо допускане по своя идея.",
    "example": "After signing in, a learner can browse topics or write a first assumption for their own idea."
  },
  "Algorithm": {
    "termBg": "Алгоритъм",
    "definitionBg": "Подредени инструкции за решаване на задача. Алгоритъмът може да е прост и да не използва изкуствен интелект.",
    "definition": "A set of ordered instructions for solving a task. An algorithm can be simple and need not use AI.",
    "exampleBg": "За всяка поръчка сравняваш избрания час със свободните места и потвърждаваш само ако има капацитет.",
    "example": "For each order, check the selected time against available slots and confirm only if there is capacity."
  },
  "Chatbot": {
    "termBg": "Чатбот",
    "definitionBg": "Програма, която общува с хора чрез съобщения. Може да следва предварителни правила или да генерира отговори с модел; интерфейсът не казва кой подход използва.",
    "definition": "A program that communicates with people through messages. It may follow rules or generate responses with a model; the chat interface does not tell you which.",
    "exampleBg": "Бот отговаря с работното време при натискане на бутон. Друг модел подготвя различни отговори според въпроса.",
    "example": "One bot returns opening hours when a button is pressed. Another generates different answers depending on the question."
  },
  "Natural Language Processing (NLP)": {
    "termBg": "Обработка на естествен език (NLP)",
    "definitionBg": "Област, която разработва начини компютрите да обработват човешки език: да разпознават, извличат, превеждат или създават текст и реч.",
    "definition": "A field that develops ways for computers to work with human language: recognizing, extracting, translating, or generating text and speech.",
    "exampleBg": "Система открива номер на поръчка в съобщение и насочва клиента към правилната справка.",
    "example": "A system extracts an order number from a message and routes the customer to the correct status check."
  },
  "Neural Network": {
    "termBg": "Невронна мрежа",
    "definitionBg": "Модел от свързани изчислителни елементи, подредени в слоеве. При обучение връзките се настройват, за да намалеят грешките по задачата.",
    "definition": "A model made of connected computational units arranged in layers. During training, the connection weights are adjusted to reduce errors on a task.",
    "exampleBg": "Мрежа учи от снимки с етикети и после се проверява с нови снимки, които не е виждала.",
    "example": "A network learns from labeled images and is then evaluated on images it has not seen."
  },
  "Deep Learning": {
    "termBg": "Дълбоко обучение",
    "definitionBg": "Подход в машинното обучение, който използва невронни мрежи с много слоеве. Слоевете могат да извличат постепенно по-сложни признаци.",
    "definition": "A machine-learning approach that uses neural networks with many layers. The layers can extract progressively more complex features.",
    "exampleBg": "При разпознаване на изображения първите слоеве могат да улавят контури, а следващите да комбинират части от обекти.",
    "example": "In image recognition, early layers may detect edges, while later layers combine parts of objects."
  },
  "AI Model": {
    "termBg": "Модел на изкуствен интелект",
    "definitionBg": "Изчислителен модел, който използва входни данни, за да класифицира, прогнозира, препоръчва или генерира резултат. Това е част от системата, не цялото приложение.",
    "definition": "A computational model that uses input to classify, predict, recommend, or generate output. It is one part of a system, not the whole application.",
    "exampleBg": "Моделът предлага категория за запитване. Приложението решава как да го покаже и на кого да го изпрати.",
    "example": "The model suggests a category for a request. The application decides how to present it and where to send it."
  },
  "Foundation Model": {
    "termBg": "Базов модел с широко приложение",
    "definitionBg": "Модел, обучен с широк набор данни, който може да се използва или адаптира за различни задачи. Нужна е отделна проверка дали е подходящ за конкретната работа.",
    "definition": "A model trained on broad data that can be used or adapted for a range of tasks. It still needs evaluation for the specific job.",
    "exampleBg": "Един базов езиков модел може да помага както с резюмета, така и с превод, но сравняваш качеството поотделно за всяка задача.",
    "example": "A base language model can help summarize and translate, but you evaluate quality separately for each task."
  },
  "Fine-tuning": {
    "termBg": "Допълнително обучение на модел",
    "definitionBg": "Адаптираш вече обучен модел с нови обучителни примери, като променяш част или всички негови параметри. Това е различно от подаването на инструкции в заявката.",
    "definition": "Adapting an already trained model on new training examples by updating some or all of its parameters. This is different from supplying instructions in a prompt.",
    "exampleBg": "Екип обучава модел допълнително с обозначени примери за класифициране на анонимизирани запитвания. После го проверява върху отделни примери.",
    "example": "A team fine-tunes a model on labeled examples of anonymized inquiries, then evaluates it on separate examples."
  },
  "EU AI Act": {
    "termBg": "Акт за изкуствения интелект на ЕС",
    "definitionBg": "Регламент на ЕС, който определя правила за изкуствения интелект. Изискванията зависят от риска, предназначението на системата и ролята на организацията. За конкретен случай се проверява действащият текст.",
    "definition": "An EU regulation that sets rules for artificial intelligence. Requirements depend on the risk, intended use, and the organization's role. Consult the current text for a specific case.",
    "exampleBg": "Екип сравнява сценарий за редакция на учебен текст със сценарий за автоматизирано оценяване. Не приема, че изискванията са еднакви.",
    "example": "A team compares AI copy-editing with automated grading. It does not assume the same requirements apply to both."
  },
  "Algorithmic Bias": {
    "termBg": "Системно изкривяване в резултатите",
    "definitionBg": "Когато автоматизирано решение последователно води до различни или несправедливи резултати за определени групи. Причината може да е в данните, целта, измерването или използването на системата.",
    "definition": "When an automated decision systematically produces skewed or unfair outcomes for particular groups. The cause may lie in data, objectives, measurements, or how the system is used.",
    "exampleBg": "Модел, обучен предимно с текстове на книжовен език, погрешно отбелязва разговорния стил като некачествен.",
    "example": "A model trained mostly on formal writing wrongly marks conversational language as poor quality."
  },
  "Prompt Library": {
    "termBg": "Библиотека със заявки към AI",
    "definitionBg": "Подредена колекция от проверени заявки за повтарящи се задачи. Уточнява какво да подадеш, какво да очакваш и какво да провериш след това.",
    "definition": "An organized collection of tested prompts for recurring tasks. It tells you what to provide, what to expect, and what to check afterward.",
    "exampleBg": "Запазваш заявка за анализ на конверсия с празни полета за числата и указание да се покаже знаменателят.",
    "example": "Save a conversion-analysis prompt with placeholders for figures and an instruction to show the denominator."
  },
  "Tool Use": {
    "termBg": "Използване на инструменти от AI",
    "definitionBg": "Системата може да извика разрешен калкулатор, търсачка или друг инструмент, за да получи информация или да извърши действие. Отговорът на инструмента и тълкуването му са различни неща.",
    "definition": "A system calls an authorized calculator, search function, or other tool to retrieve information or take an action. The tool result and its interpretation are different things.",
    "exampleBg": "Калкулаторът показва, че 12 от 60 са 20%. Той не установява защо хората са се отказали.",
    "example": "A calculator confirms 20% from 12 and 60. It does not establish why people abandoned checkout."
  },
  "Guardrails": {
    "termBg": "Предпазни правила и ограничения",
    "definitionBg": "Мерки, които ограничават какво може да направи системата или насочват заявката към проверка. Полезно е да има и техническо ограничение, не само написана инструкция.",
    "definition": "Measures that limit what a system can do or route a request for review. A technical restriction can reinforce written instructions.",
    "exampleBg": "Менторът няма инструмент за изпращане на оценки. Предложена обратна връзка остава за преглед от учител.",
    "example": "The mentor has no tool for submitting grades. Suggested feedback stays with the teacher for review."
  },
  "Chain of Thought": {
    "termBg": "Междинни стъпки на разсъждение",
    "definitionBg": "Подход при задачи с няколко стъпки, при който моделът обработва междинни изводи. За проверка искай видима сметка, основание или източник; написаното обяснение не доказва как е стигнал вътрешно до отговора.",
    "definition": "An approach for multi-step tasks in which a model works through intermediate inferences. For verification, ask for a checkable calculation, rationale, or source; a written explanation does not prove how the model reached its answer internally.",
    "exampleBg": "Вместо да приемеш „20%“, искаш да видиш сметката 12 ÷ 60 и какво представляват двете числа.",
    "example": "Rather than just accepting “20%,” ask for the calculation 12 ÷ 60 and what each number represents."
  },
  "Reflexion": {
    "termBg": "Reflexion: проверка и нов опит",
    "definitionBg": "Конкретен подход за AI агенти, при който системата получава обратна връзка, формулира какво да промени, пази тази бележка и я използва при нов опит, без да дообучава модела за всяка задача.",
    "definition": "An approach in which an AI agent receives feedback, writes down what to change, and uses that memory in a later attempt without retraining the model for each task.",
    "exampleBg": "След неуспешна проверка на обобщение агентът записва, че трябва да сравни числата с таблицата, и използва бележката при следващия опит.",
    "example": "After a failed summary check, the agent records that it should verify figures against the table and applies the note on its next attempt."
  },
  "Taste": {
    "termBg": "Усет за подходящ избор",
    "definitionBg": "Способност да прецениш коя версия е по-подходяща за целта, хората и ситуацията. При работа с AI не одобряваш текст само защото е гладък.",
    "definition": "The judgment to choose the version that best fits the purpose, audience, and situation. With AI, polished writing is not enough reason to select a draft.",
    "exampleBg": "Избираш поканата, в която личи за кого е събитието и как се записва човек, а не тази с най-много ефектни думи.",
    "example": "Choose the invitation that explains who the event is for and how to register, not the one with the flashiest wording."
  },
  "API (Application Programming Interface)": {
    "termBg": "Програмен интерфейс (API)",
    "definitionBg": "Уговорка как една програма може да поиска данни или действие от друга: как изпраща заявката, как се удостоверява и какъв отговор очаква.",
    "definition": "An agreement for how one program can request data or an action from another: how it sends the request, authenticates, and what response it expects.",
    "exampleBg": "Сайтът пита системата за доставки дали часът е свободен и получава отговор в очакван формат.",
    "example": "A site asks a delivery system whether a time slot is available and receives a reply in the agreed format."
  },
  "Automation": {
    "termBg": "Автоматизация",
    "definitionBg": "Действие или поредица от действия, които система изпълнява без човек да ги повтаря всеки път. Може да следва обикновени правила без AI.",
    "definition": "An action or sequence a system performs without a person repeating it each time. It can follow simple rules without AI.",
    "exampleBg": "След потвърдена поръчка системата автоматично изпраща разписка, а служител проверява спорните плащания.",
    "example": "The system sends a receipt automatically after an order is confirmed. A staff member handles disputed payments."
  },
  "Blockchain": {
    "termBg": "Блокчейн",
    "definitionBg": "Запис, в който групи от данни са свързани криптографски и се поддържат по правила, договорени между участниците. Това затруднява незабелязаната редакция, но не прави грешно въведените данни верни.",
    "definition": "A record in which groups of data are linked cryptographically and maintained according to rules agreed among participants. It makes unnoticed edits harder, but cannot make incorrect input true.",
    "exampleBg": "Запис за предаване на стока може да се провери по-късно. Самият запис не доказва, че етикетът на пакета е бил верен.",
    "example": "A supply handoff can be checked later. The record itself does not prove that the package label was correct."
  },
  "Cloud Computing": {
    "termBg": "Облачни изчислителни услуги",
    "definitionBg": "Ползваш отдалечени ресурси за обработка, съхранение или работа на приложение по мрежата, вместо да поддържаш всичко на собствен компютър. Провери достъпа, разхода и какво се случва при прекъсване.",
    "definition": "Using remote computing, storage, or application resources over a network instead of running everything on your own device. Check access, cost, and what happens during an outage.",
    "exampleBg": "Екипът пази тестовата версия на сървър, за да я отвори от различни телефони.",
    "example": "A team hosts a test build on a remote server so it can be opened from different phones."
  },
  "Cybersecurity": {
    "termBg": "Киберсигурност",
    "definitionBg": "Мерки за запазване на поверителността, целостта и достъпността на системи и данни. Включва техническа защита, правила за достъп и план за реакция.",
    "definition": "Measures to protect the confidentiality, integrity, and availability of systems and data. It includes technical safeguards, access rules, and a response plan.",
    "exampleBg": "Учениците могат да виждат собствените си проекти, а учителският достъп се дава и проверява отделно.",
    "example": "Students can see their own projects, and teacher access is granted and reviewed separately."
  },
  "Digital Twin": {
    "termBg": "Дигитален двойник",
    "definitionBg": "Цифров модел на конкретен обект или процес, който се обновява с данни от него. Ползва се за наблюдение и проверка на варианти, а не само като рисунка.",
    "definition": "A digital model of a specific object or process that is updated using data from it. It supports monitoring and simulation rather than just illustration.",
    "exampleBg": "Моделът на сграда получава показания за температура и помага да се сравнят два режима на отопление.",
    "example": "A building model receives temperature readings and helps compare two heating schedules."
  },
  "Internet of Things (IoT)": {
    "termBg": "Интернет на нещата (IoT)",
    "definitionBg": "Физически устройства със сензори или изпълнителни механизми, които обменят данни по мрежа. Полезно е, ако измерването води до решение или действие.",
    "definition": "Physical devices with sensors or actuators that exchange data over a network. They are useful when the measurement informs a decision or action.",
    "exampleBg": "Датчик изпраща температурата в склад, а системата известява отговорника при отклонение.",
    "example": "A sensor sends warehouse temperatures and the system alerts the responsible person when readings drift."
  },
  "SaaS (Software as a Service)": {
    "termBg": "Софтуер като услуга (SaaS)",
    "definitionBg": "Използваш приложение, което доставчикът поддържа и обновява вместо теб. Често се плаща абонамент, но достъпът като услуга е основното, не ценовата схема.",
    "definition": "Using software that a provider hosts, maintains, and updates. A subscription is common, but delivery as a service is the defining feature, not the pricing model.",
    "exampleBg": "Малък екип отваря система за фактури през браузъра, без да инсталира и поддържа собствен сървър.",
    "example": "A small team uses invoicing software in a browser without installing or maintaining its own server."
  },
  "Augmented Reality (AR)": {
    "termBg": "Добавена реалност (AR)",
    "definitionBg": "Дигитален слой върху това, което човек вижда в реалната среда. За разлика от виртуалната реалност, физическото място остава видимо.",
    "definition": "A digital layer added to what someone sees in their physical surroundings. Unlike virtual reality, the real-world setting remains visible.",
    "exampleBg": "Камерата показва бюрото ти, а на екрана върху него се вижда модел на лампа, за да провериш размера.",
    "example": "The camera shows your desk with a model of a lamp overlaid so you can check its size."
  },
  "DevOps": {
    "termBg": "Съвместна разработка и поддръжка (DevOps)",
    "definitionBg": "Подход, при който хората по разработката и поддръжката носят обща отговорност за внедряване, наблюдение и възстановяване. Автоматизираните проверки са помощно средство.",
    "definition": "An approach in which development and operations share responsibility for deployment, monitoring, and recovery. Automated checks support the work.",
    "exampleBg": "Преди обновяване екипът изпълнява проверки, наблюдава грешките след него и знае как да върне работещата версия.",
    "example": "Before an update, the team runs checks; afterward it monitors errors and knows how to restore the previous working build."
  },
  "Edge Computing": {
    "termBg": "Обработка близо до източника",
    "definitionBg": "Обработваш част от данните на устройството или близо до него, вместо да изпращаш всичко към централен сървър. Това може да намали закъснението и изпратените данни.",
    "definition": "Processing some data on the device or near its source instead of sending everything to a central server. This can reduce delay and the amount of data sent.",
    "exampleBg": "Датчикът изпраща само предупреждение при отклонение, вместо непрекъснато да предава всички измервания.",
    "example": "A sensor sends only an alert when readings drift rather than streaming every measurement."
  },
  "Big Data": {
    "termBg": "Големи и сложни масиви от данни",
    "definitionBg": "Данни, чийто обем, скорост на постъпване или разнообразие изискват подходи извън обичайните за екипа. Няма универсална граница, след която една таблица става „големи данни“.",
    "definition": "Data whose scale, rate of arrival, or variety calls for approaches beyond a team's usual tools. There is no universal threshold at which a spreadsheet becomes big data.",
    "exampleBg": "Мрежа от много устройства изпраща събития всяка секунда. Една ръчно поддържана таблица не е практична за този поток.",
    "example": "Many devices send events every second. A manually maintained spreadsheet cannot practically handle that stream."
  },
  "Data Analytics": {
    "termBg": "Анализ на данни",
    "definitionBg": "Преглеждаш и сравняваш данни, за да отговориш на въпрос. Описваш какво си сметнал, какво означава то и какво не можеш да заключиш.",
    "definition": "Examining and comparing data to answer a question. Explain what you calculated, what it means, and what you cannot conclude.",
    "exampleBg": "Сравняваш поръчките за два месеца и отбелязваш, че единият има по-малко работни дни, преди да обясниш разликата.",
    "example": "Compare two months of orders and note that one has fewer working days before interpreting the difference."
  },
  "Data Mining": {
    "termBg": "Откриване на закономерности в данни",
    "definitionBg": "Търсиш повтарящи се зависимости, групи или необичайни случаи в масив от данни. Намерената връзка е повод за проверка, не автоматично обяснение.",
    "definition": "Looking for recurring associations, clusters, or unusual cases in a dataset. A pattern is a reason to investigate, not an automatic explanation.",
    "exampleBg": "Често две покупки се появяват заедно. Проверяваш дали имат общ повод, вместо да приемеш, че едната причинява другата.",
    "example": "Two purchases often appear together. Check for a shared occasion instead of assuming one causes the other."
  },
  "Data Visualization": {
    "termBg": "Визуализиране на данни",
    "definitionBg": "Показваш данните с графика или диаграма, избрана според въпроса. Означи единиците, периода и мащаба, за да не подвежда изображението.",
    "definition": "Presenting data in a chart chosen for the question. Label units, time periods, and scale so the image does not mislead.",
    "exampleBg": "Линия показва поръчките по седмици. Отделна графика показва дела на платилите, защото това е друга мярка.",
    "example": "One line shows orders by week. A separate chart shows the share that paid because that is a different measure."
  },
  "Predictive Analytics": {
    "termBg": "Прогнозен анализ",
    "definitionBg": "Използваш минали данни и модел, за да оцениш какво е вероятно да се случи. Отбелязваш несигурността и проверяваш грешката върху данни, които не са участвали в изчисляването.",
    "definition": "Using past data and a model to estimate what is likely to happen. State the uncertainty and check errors on data not used to fit the model.",
    "exampleBg": "Прогнозираш колко поръчки ще има в петък, но пазиш резерв, защото последният петък е бил празничен.",
    "example": "Estimate Friday orders, but keep a buffer because the last Friday was a holiday."
  },
  "Accelerator": {
    "termBg": "Стартъп акселератор",
    "definitionBg": "Програма с определен срок, в която екипът развива бизнеса си с ментори и други участници. Някои програми инвестират срещу дял, други не.",
    "definition": "A time-limited program in which a team develops its business alongside mentors and peers. Some programs invest for equity; others do not.",
    "exampleBg": "За три месеца екипът проверява цената с първи клиенти и представя резултатите в края на програмата.",
    "example": "Over three months, a team tests its price with early customers and presents the results at the end of the program."
  },
  "Angel Investor": {
    "termBg": "Бизнес ангел",
    "definitionBg": "Човек, който влага собствени пари в млад бизнес, обикновено срещу дял или право на бъдещ дял. Може да помогне и с опит и контакти.",
    "definition": "An individual who invests their own money in an early-stage business, typically for equity or a right to receive it later. They may also bring experience and contacts.",
    "exampleBg": "Бивш собственик на логистична фирма инвестира в екип за доставки и го свързва с първия му клиент.",
    "example": "A former logistics company owner invests in a delivery team and introduces it to its first customer."
  },
  "Growth Hacking": {
    "termBg": "Бързи експерименти за растеж",
    "definitionBg": "Кратки проверки за това как да привличаш, активираш или задържаш повече клиенти. Мериш резултата и повтаряш само това, което работи.",
    "definition": "Short experiments to find ways to attract, activate or retain more customers. Measure the result and repeat what works.",
    "exampleBg": "Клубът пробва покана от приятел и проверява дали поканените идват на тренировка, вместо да брои само изпратени покани.",
    "example": "A club tests friend invitations and checks whether invitees attend a session instead of counting invitations alone."
  },
  "Incubator": {
    "termBg": "Бизнес инкубатор",
    "definitionBg": "Програма, която помага на хора с ранна идея да разберат проблема, да намерят подходящ екип и да направят първи проверки. Не е задължително да има инвестиция или фиксиран срок.",
    "definition": "A program that helps people with an early idea understand the problem, form a team and run their first tests. It does not necessarily come with funding or a fixed term.",
    "exampleBg": "Студентски екип ползва работно място и срещи с ментор, докато интервюира първите пет клуба.",
    "example": "A student team uses workspace and mentor sessions while interviewing its first five clubs."
  },
  "Pitch Deck": {
    "termBg": "Слайдове за кратко представяне",
    "definitionBg": "Кратка поредица слайдове за разговор с инвеститор, партньор или жури. Показва проблема, предложението, доказателствата, модела и какво искаш от аудиторията.",
    "definition": "A short slide deck for a conversation with an investor, partner or panel. It shows the problem, offer, evidence, business model and what you are asking for.",
    "exampleBg": "След резултатите от пилота последният слайд иска достъп до още един клуб за двуседмичен тест.",
    "example": "After showing pilot results, the last slide asks for access to one more club for a two-week test."
  },
  "Seed Funding": {
    "termBg": "Начално финансиране",
    "definitionBg": "Финансиране в ранен етап, с което екипът развива продукта, проверява търсенето и търси първи клиенти. Размерът и условията са различни за всеки бизнес.",
    "definition": "Early funding used to develop the product, test demand and find first customers. The amount and terms vary by business.",
    "exampleBg": "Екипът финансира шестмесечен пилот и труда на първия разработчик, преди да се разширява в други градове.",
    "example": "A team funds a six-month pilot and its first developer before expanding to other cities."
  },
  "Venture Capital": {
    "termBg": "Рисков капитал",
    "definitionBg": "Инвестиция от фонд в бизнес с възможност за бърз растеж, обикновено срещу дял. Фондът приема висок риск и очаква възвръщаемост, ако бизнесът увеличи стойността си.",
    "definition": "An investment by a fund in a business with high growth potential, usually in return for equity. The fund takes substantial risk and seeks a return if the business increases in value.",
    "exampleBg": "Фонд инвестира в услуга за резервации, след като тя показва, че може да продава и на клубове в други градове.",
    "example": "A fund invests in a booking service after it shows the service can also sell to clubs in other cities."
  },
  "Viral Marketing": {
    "termBg": "Вирусен маркетинг",
    "definitionBg": "Маркетинг, при който хората сами разпространяват посланието, така че то стига и до техните контакти. Популярността не е равна на продажби.",
    "definition": "Marketing in which people share a message of their own accord, carrying it to their contacts. Popularity does not equal sales.",
    "exampleBg": "Видеото за безплатна тренировка се споделя масово. За оценка клубът проверява колко нови човека действително са дошли.",
    "example": "A video about a free workout is widely shared. To assess it, the club checks how many new people actually attended."
  },
  "Unicorn": {
    "termBg": "Стартъп еднорог",
    "definitionBg": "Непублична стартъп компания, оценена на поне 1 млрд. щатски долара. Това е оценка на компанията, не годишен приход или печалба.",
    "definition": "A privately held startup valued at US$1 billion or more. That is a company valuation, not its annual revenue or profit.",
    "exampleBg": "Инвеститор купува малък дял при оценка 1,2 млрд. долара; бизнесът може още да е на загуба.",
    "example": "An investor buys a small stake at a US$1.2 billion valuation; the business may still be losing money."
  },
  "Crowdfunding": {
    "termBg": "Групово финансиране",
    "definitionBg": "Набиране на средства от много хора, най-често през онлайн платформа. Подкрепата може да е дарение, предварителна поръчка, заем или инвестиция срещу дял.",
    "definition": "Raising money from many people, often through an online platform. Contributions can take the form of donations, pre-orders, loans or equity investments.",
    "exampleBg": "Сто души предплащат настолна игра, за да помогнат за първия тираж; не стават автоматично съдружници.",
    "example": "A hundred people pre-order a board game to help fund the first print run; they do not automatically become shareholders."
  },
  "Entrepreneur": {
    "termBg": "Предприемач",
    "definitionBg": "Човек, който превръща възможност в действащо начинание. Проверява търсенето, събира нужните ресурси и поема отговорност за решенията и риска.",
    "definition": "Someone who turns an opportunity into a working venture. They test demand, bring together the resources and take responsibility for decisions and risk.",
    "exampleBg": "Инструктор забелязва недостиг на вечерни занятия и първо организира два платени часа, преди да наеме зала за цял сезон.",
    "example": "An instructor notices a shortage of evening classes and runs two paid sessions before renting a venue for an entire season."
  },
  "Equity": {
    "termBg": "Дял от собствеността",
    "definitionBg": "Част от собствеността в компанията. Какви права дава, например глас или участие при разпределена печалба, зависи от вида на дела и договореното.",
    "definition": "An ownership stake in a company. The rights it carries, such as voting or sharing in distributed profits, depend on the class and agreed terms.",
    "exampleBg": "Ако притежаваш 20 от общо 100 еднакви дяла, имаш 20% от компанията.",
    "example": "If you own 20 out of 100 equal shares, you own 20% of the company."
  },
  "Opportunity Recognition": {
    "termBg": "Разпознаване на възможност",
    "definitionBg": "Да забележиш повтаряща се нужда, която хората не решават добре днес, и да провериш има ли условия да предложиш нещо по-полезно.",
    "definition": "Spotting a recurring need people do not handle well today, then checking whether you can offer something more useful.",
    "exampleBg": "Три клуба водят списък на чакащите на ръка. Екипът проверява дали губят часове от празни места, преди да предложи продукт.",
    "example": "Three clubs track their waiting lists by hand. A team checks whether empty slots cost them booked hours before proposing a product."
  },
  "Persevere": {
    "termBg": "Продължаване в същата посока",
    "definitionBg": "Решение да запазиш основната посока след проверка, защото резултатите дават причина да продължиш. Можеш да подобряваш изпълнението, без да сменяш клиента или проблема.",
    "definition": "The decision to keep the current direction because the evidence supports continuing. You can improve execution without changing the customer or problem.",
    "exampleBg": "Шест от осем клуба подновяват пилота; запазваш модела, но опростяваш първоначалната настройка.",
    "example": "Six of eight clubs renew after the pilot; you keep the model but simplify setup."
  },
  "Pitch": {
    "termBg": "Кратко представяне на идея",
    "definitionBg": "Устно или писмено представяне, с което обясняваш на конкретна аудитория какъв проблем решаваш, какво вече си проверил и какво искаш да се случи след разговора.",
    "definition": "A short spoken or written presentation that tells a specific audience what problem you solve, what you have tested and what you want to happen next.",
    "exampleBg": "За 90 секунди представяш резултата от първия тест и искаш разрешение да пробваш услугата с още една група.",
    "example": "In 90 seconds, you present the first test result and ask to try the service with another group."
  },
  "Valuation": {
    "termBg": "Оценка на компанията",
    "definitionBg": "Ориентир за стойността на компанията към определен момент. При инвестиция уточни дали оценката е преди или след новите пари.",
    "definition": "An estimate of what the company is worth at a given time. In a financing round, check whether the valuation is before or after the new investment.",
    "exampleBg": "При оценка 900 хил. преди инвестицията и нови 100 хил. оценката след инвестицията е 1 млн. при тази опростена сметка.",
    "example": "A pre-money valuation of 900,000 plus 100,000 in new capital gives a post-money valuation of 1 million in this simplified example."
  },
  "Dilution": {
    "termBg": "Намаляване на процентния дял",
    "definitionBg": "Когато компанията издаде нови дялове и ти не получиш достатъчно от тях, твоят процент намалява. Това не означава непременно, че стойността на дела ти пада.",
    "definition": "When a company issues new shares and you do not receive enough of them to maintain your stake, your ownership percentage falls. The value of your holding need not fall.",
    "exampleBg": "Имаш 20 от 100 дяла. След издаване на още 25, твоите 20 дяла вече са 16% от общия брой.",
    "example": "You own 20 of 100 shares. After 25 new shares are issued, your 20 shares account for 16% of the total."
  },
  "Milestone": {
    "termBg": "Ключов етап",
    "definitionBg": "Конкретен резултат, по който разбираш дали проектът е готов да продължи. Дата или задача сама по себе си не доказва, че етапът е постигнат.",
    "definition": "A concrete result that tells you whether a project is ready for its next step. A date or activity alone does not establish that the milestone was met.",
    "exampleBg": "„Три клуба записаха и проведоха платена тренировка“ е етап. „Пуснахме страницата“ не доказва същото.",
    "example": "“Three clubs booked and ran a paid session” is a milestone. “We launched the page” does not establish the same thing."
  },
  "SAFE": {
    "termBg": "Споразумение за бъдещ дял (SAFE)",
    "definitionBg": "Договор, при който инвеститор дава средства сега и може да получи дялове при условие, описано в договора. Самото подписване обикновено не го прави съдружник и не е обикновен заем.",
    "definition": "An agreement in which an investor provides money now and can receive shares if a specified event occurs. Signing typically does not make the investor a shareholder, and a SAFE is not an ordinary loan.",
    "exampleBg": "При следващия инвестиционен кръг вложената сума се превръща в дял според условията, които екипът е договорил предварително.",
    "example": "At the next financing round, the investment converts into shares under terms the team agreed in advance."
  },
  "Blue Ocean Strategy": {
    "termBg": "Стратегия „Син океан“",
    "definitionBg": "Търсиш ново търсене, като променяш каква стойност предлагаш и какво струва да я предоставиш. Не означава просто да намериш пазар без конкуренти.",
    "definition": "A strategy for creating new demand by changing both the value you offer and the cost of delivering it. It is not simply a search for a market without competitors.",
    "exampleBg": "Фитнес студио заменя скъпите уреди с кратки наставлявани сесии за хора, които иначе не ходят на фитнес.",
    "example": "A studio replaces expensive equipment with short coached sessions for people who otherwise do not go to a gym."
  },
  "Competitive Advantage": {
    "termBg": "Конкурентно предимство",
    "definitionBg": "Причина клиентите да избират теб или причина да им предоставяш сходна стойност при по-нисък разход. Сравнявай с реалните им алтернативи, не само със сходни фирми.",
    "definition": "A reason customers choose you, or a reason you can deliver comparable value at a lower cost. Compare against their real alternatives, not only similar companies.",
    "exampleBg": "Пекарната доставя на офисите преди началото на работния ден, когато стандартните доставки още не работят.",
    "example": "A bakery reaches offices before the workday starts, when standard delivery services are not yet operating."
  },
  "Freemium Model": {
    "termBg": "Безплатен план с платени възможности",
    "definitionBg": "Модел с основна версия, която остава безплатна, и допълнителни функции или капацитет срещу плащане. Не е същото като пробен период с крайна дата.",
    "definition": "A model with a basic version that remains free and paid features or capacity. It is not the same as a trial with an expiry date.",
    "exampleBg": "Сам човек следи задачите си безплатно. Екип плаща, за да разпределя отговорности и да вижда общ отчет.",
    "example": "Individuals track tasks for free. A team pays to assign owners and see a shared report."
  },
  "Go-to-Market Strategy": {
    "termBg": "Стратегия за излизане на пазара",
    "definitionBg": "План как да стигнеш до първите подходящи клиенти и да ги спечелиш. Уточнява групата, предложението, цената, канала и как ще разбереш дали планът работи.",
    "definition": "A plan for reaching and winning the first suitable customers. It specifies the audience, offer, price, channel and how you will tell if the plan works.",
    "exampleBg": "Започваш с пет местни клуба, предлагаш платен пилот през пряк разговор и мериш колко минават към месечен план.",
    "example": "You start with five local clubs, offer a paid pilot in a direct conversation and measure how many move to a monthly plan."
  },
  "OKRs (Objectives & Key Results)": {
    "termBg": "Цели и ключови резултати (OKR)",
    "definitionBg": "Целта казва какво искаш да промениш. Ключовите резултати са измерими признаци, че промяната се е случила в определения срок, а не списък от задачи.",
    "definition": "An objective says what you want to change. Key results are measurable signs, within a set period, that the change happened. They are not a task list.",
    "exampleBg": "Цел: по-лесно записване. Ключов резултат: поне 8 от 10 нови участници потвърждават час без помощ до края на месеца.",
    "example": "Objective: make booking easier. Key result: at least eight of ten new participants confirm a slot without help by month-end."
  },
  "Subscription Model": {
    "termBg": "Абонаментен модел",
    "definitionBg": "Клиентът плаща периодично за достъп или доставка. За да остане, трябва да получава стойност и след първия период.",
    "definition": "Customers pay on a recurring basis for access or deliveries. To renew, they need to keep receiving value beyond the first period.",
    "exampleBg": "Клуб плаща всеки месец за календар и напомняния, докато те му спестяват време.",
    "example": "A club pays monthly for a calendar and reminders as long as they save the staff time."
  },
  "SWOT Analysis": {
    "termBg": "SWOT анализ",
    "definitionBg": "Подреждаш вътрешните силни и слаби страни и външните възможности и заплахи. Смисълът е да избереш действие, а не само да попълниш четири полета.",
    "definition": "A way to sort internal strengths and weaknesses from external opportunities and threats. Use it to choose an action, not just fill four boxes.",
    "exampleBg": "Екипът познава местните клубове, но няма капацитет за обслужване. Вместо да рекламира навсякъде, започва с два клуба.",
    "example": "The team knows local clubs but has limited support capacity. Rather than advertising widely, it starts with two clubs."
  },
  "Total Addressable Market (TAM)": {
    "termBg": "Общ потенциален пазар (TAM)",
    "definitionBg": "Теоретичната обща възможност за продажби, ако обслужваш цялото търсене в ясно определен пазар. Това не е прогноза за прихода ти.",
    "definition": "The theoretical total sales opportunity if you served all demand in a defined market. It is not a forecast of your own revenue.",
    "exampleBg": "500 клуба по 600 единици годишно дават 300 000 единици годишен потенциал, ако всички имат нужда и плащат тази цена.",
    "example": "Five hundred clubs at 600 a year give a theoretical annual opportunity of 300,000 if all need the service and pay that price."
  },
  "First-Mover Advantage": {
    "termBg": "Предимство на първия играч",
    "definitionBg": "Полза от ранното влизане на пазар, например достъп до доставчици, натрупан опит или навик у клиентите. Да започнеш пръв само по себе си не ти дава предимство.",
    "definition": "A benefit from entering a market early, such as access to suppliers, accumulated experience or customer habits. Being first alone does not create an advantage.",
    "exampleBg": "Първата фирма запазва добрите часове в местните зали. Ако договорите не са ексклузивни, конкурент още може да ги предложи.",
    "example": "The first company secures good slots at local venues. If the deals are non-exclusive, a competitor can still offer those slots."
  },
  "Sustainability": {
    "termBg": "Устойчивост",
    "definitionBg": "Способност дейността да продължи, без да изчерпва ресурсите, от които зависи, или да прехвърля необосновани разходи върху хората и средата. Кажи кой аспект измерваш.",
    "definition": "The ability to continue without exhausting the resources an activity depends on or shifting undue costs onto people or the environment. Say which aspect you are measuring.",
    "exampleBg": "Кетърингът пробва кутии за многократна употреба и следи едновременно връщанията, разхода за миене и отпадъка.",
    "example": "A caterer tests reusable containers and tracks returns, washing costs and waste together."
  },
  "Vertical Integration": {
    "termBg": "Вертикална интеграция",
    "definitionBg": "Бизнесът поема контрол върху стъпка от веригата, за която дотогава е разчитал на доставчик или посредник. Получава повече контрол, но поема и нова работа и разходи.",
    "definition": "A business takes control of a step in its supply or distribution chain previously handled by a supplier or intermediary. It gains control and takes on new work and costs.",
    "exampleBg": "Пекарна започва сама да доставя, вместо да разчита на куриер, и вече управлява маршрутите и закъсненията.",
    "example": "A bakery starts handling its own deliveries instead of using a courier and now manages routes and delays."
  },
  "Flywheel Effect": {
    "termBg": "Самоподсилващ се цикъл",
    "definitionBg": "Резултатът от една стъпка помага да се случи следващата, а тя на свой ред усилва първата. За да има ефект, трябва да покажеш, че връзките действително работят.",
    "definition": "The output of one step makes the next step easier, and that step feeds back into the first. The effect depends on those connections actually working.",
    "exampleBg": "Повече полезни отзиви улесняват резервациите; повече реални посещения създават възможност за нови полезни отзиви.",
    "example": "More useful reviews make bookings easier; more actual visits create opportunities for new useful reviews."
  },
  "Market Research": {
    "termBg": "Пазарно проучване",
    "definitionBg": "Събиране и проверка на информация за клиенти, търсене и алтернативи, за да отговориш на конкретен въпрос. Може да включва интервюта, наблюдения, анкети и вече публикувани данни.",
    "definition": "Gathering and checking information about customers, demand and alternatives to answer a specific question. It can include interviews, observation, surveys and existing data.",
    "exampleBg": "Преди да определиш цена, преглеждаш сегашните оферти и питаш управители колко са платили за последната подобна услуга.",
    "example": "Before setting a price, you review current offers and ask managers what they paid for the last comparable service."
  },
  "Intellectual Property (IP)": {
    "termBg": "Интелектуална собственост (IP)",
    "definitionBg": "Права върху творби, марки, технически решения и други нематериални резултати. Видът право е важен: авторското право върху код не е същото като правото върху търговска марка.",
    "definition": "Rights in creative works, brands, inventions and other intangible outputs. The type matters: copyright in code is not the same as a trademark right.",
    "exampleBg": "Преди да дадеш архив на партньор, проверяваш кой държи правата върху кода и какви лицензи имат използваните изображения.",
    "example": "Before sharing an archive with a partner, you check who owns the code and what licenses cover the images."
  },
  "Root Cause": {
    "termBg": "Първопричина",
    "definitionBg": "Фактор, който поддържа проблема и който можеш да провериш, вместо да лекуваш само симптома. Един проблем може да има повече от една причина.",
    "definition": "An underlying factor that sustains a problem and that you can test rather than treating just the symptom. A problem can have more than one cause.",
    "exampleBg": "Непотвърдени часове изглеждат като забравяне, но записите показват, че част от известията пристигат след началото на часа.",
    "example": "Unconfirmed sessions look like forgetfulness, but delivery logs show some reminders arrive after the sessions start."
  },
  "Information Search": {
    "termBg": "Търсене на информация",
    "definitionBg": "Започваш с въпрос, намираш подходящи източници и проверяваш кой стои зад тях, кога са публикувани и какво доказват. Първият резултат не е автоматично най-добрият.",
    "definition": "Start with a question, find relevant sources and check who produced them, when they were published and what they support. The first result is not automatically best.",
    "exampleBg": "За броя местни клубове сравняваш регистър със сайт за резервации и отбелязваш, че списъците броят различни неща.",
    "example": "To count local clubs, you compare a registry with a booking site and note that the lists count different things."
  },
  "Decision": {
    "termBg": "Решение",
    "definitionBg": "Избор между реални варианти според целта, данните и разхода от грешка. Записваш какво те е убедило и какъв нов резултат би променил избора ти.",
    "definition": "A choice between real alternatives based on your goal, evidence and the cost of being wrong. Record what supports your choice and what new result could change it.",
    "exampleBg": "Продължаваш пилота само с вечерната група, защото тя ползва услугата всяка седмица, и преразглеждаш решението след месец.",
    "example": "You continue the pilot only with the evening group because it uses the service weekly, then review the decision after a month."
  },
  "Black Swan": {
    "termBg": "Черен лебед",
    "definitionBg": "Събитие извън обичайните очаквания, с големи последици, което след случването си изглежда по-лесно обяснимо. Известен риск с ясни сигнали не е черен лебед само защото е скъп.",
    "definition": "An event outside normal expectations that has a major impact and seems easier to explain in hindsight. A known risk with clear warning signs is not a black swan merely because it is costly.",
    "exampleBg": "Известие за предстоящо спиране на ключов доставчик е видим риск, не черен лебед; можеш да подготвиш резервен вариант.",
    "example": "Advance notice that a key provider will shut down is a visible risk, not a black swan; you can prepare a fallback."
  },
  "Antifragile": {
    "termBg": "Антикрехък",
    "definitionBg": "Не просто издържа на ограничени сътресения, а става по-добър благодарение на тях. Търси механизма на подобрението, вместо да приемаш, че всяка криза помага.",
    "definition": "A system that gets better as a result of limited disruptions rather than merely surviving them. Identify how it improves; not every shock helps.",
    "exampleBg": "Екипът открива слаби места чрез малки обратими тестове и променя процеса, така че следващият тест вече да не предизвиква същия проблем.",
    "example": "The team uses small, reversible tests to find weaknesses and improves the process so the next test no longer produces the same problem."
  },
  "Optionality": {
    "termBg": "Възможност за избор по-късно",
    "definitionBg": "Запазваш работещи алтернативи, докато научиш повече. Прецени колко струва да държиш избора отворен и кога ще решиш.",
    "definition": "Keeping workable alternatives open while you learn more. Weigh the cost of preserving the choice and decide when to make it.",
    "exampleBg": "Вместо годишен договор за зала запазваш два единични часа, докато видиш кой квартал има повече реални записвания.",
    "example": "Instead of signing a year-long venue contract, you reserve two one-off slots until you see which neighbourhood gets real bookings."
  },
  "Cohort Analysis": {
    "termBg": "Анализ по групи с общо начало",
    "definitionBg": "Сравняваш хора, които са започнали в сходен момент или при сходни условия. Гледаш поведението им след еднакво време, за да не смесваш нови и стари клиенти.",
    "definition": "Comparing groups that started at a similar time or under similar conditions. Observe them after the same elapsed time so you do not mix new and long-standing customers.",
    "exampleBg": "Сравняваш дела на януарските и февруарските клиенти, които се връщат 30 дни след първата си поръчка.",
    "example": "You compare the share of January and February customers who return 30 days after their first order."
  },
  "North Star Metric": {
    "termBg": "Водещ показател за стойност",
    "definitionBg": "Един основен показател, който отразява дали клиентите получават ключовата полза. Други показатели проверяват дали тя не идва с повече грешки или непосилен разход.",
    "definition": "A primary measure of whether customers are receiving the core benefit. Other measures check that it is not coming at the cost of more errors or unsustainable spending.",
    "exampleBg": "Платформа за резервации следи успешно проведени занятия седмично, а отделно следи отменените часове.",
    "example": "A booking platform tracks sessions actually attended each week and monitors cancellations separately."
  },
  "Impact Measurement": {
    "termBg": "Измерване на въздействието",
    "definitionBg": "Проверяваш какво се е променило за хората или средата, не само какво си направил. Сравняваш резултатите преди и след промяната, а за да провериш причината, търсиш и подходящо сравнение. Харесванията сами по себе си не показват въздействие.",
    "definition": "Check what changed for people or the environment, not just what you delivered. Compare outcomes before and after the change, and use an appropriate comparison to test what caused it. Likes alone do not measure impact.",
    "exampleBg": "След серия безплатни тренировки мериш колко участници продължават да спортуват, не само колко са дошли веднъж.",
    "example": "After a series of free sessions, you measure how many participants stay active rather than just counting one-time attendees."
  },
  "Engagement": {
    "termBg": "Ангажираност",
    "definitionBg": "Действия, с които хората взаимодействат със съдържание или продукт. Уточни кое действие броиш и защо е свързано с целта ти.",
    "definition": "Actions people take to interact with content or a product. State what you count and why it matters to your goal.",
    "exampleBg": "При урок броиш решените задачи и повторните опити, а не само отварянията на страницата.",
    "example": "For a lesson, you count completed exercises and retries rather than page opens alone."
  },
  "Reach": {
    "termBg": "Достигната аудитория",
    "definitionBg": "Брой различни хора или профили, които са видели съдържание за даден период според начина на отчитане на канала. Импресиите броят и повторните показвания.",
    "definition": "The number of distinct people or accounts exposed to content in a period, as reported by a channel. Impressions also count repeat exposures.",
    "exampleBg": "Ако 100 профила видят публикацията по два пъти, обхватът е 100, а показванията са 200.",
    "example": "If 100 accounts each see a post twice, its reach is 100 and it has 200 impressions."
  },
  "CPA": {
    "termBg": "Разход за едно действие (CPA)",
    "definitionBg": "Делиш разхода за кампанията на броя действия, които ѝ приписваш. Назови действието: заявка, записване или покупка. При различни действия числата не са пряко сравними.",
    "definition": "Campaign spend divided by the number of actions attributed to that campaign. Specify whether the action is an inquiry, sign-up or purchase. Costs for different actions are not directly comparable.",
    "exampleBg": "При бюджет 120 и 12 записвания разходът за записване е 10; ако само четирима платят, разходът за покупка е 30.",
    "example": "With a budget of 120 and 12 sign-ups, cost per sign-up is 10; if only four pay, cost per purchase is 30."
  },
  "AARRR": {
    "termBg": "Фуния AARRR",
    "definitionBg": "Пет групи показатели: привличане, първа реална полза, задържане, препоръки и приходи. Моделът помага да откриеш къде хората спират, без да предполага, че всички минават по един и същ път.",
    "definition": "Five groups of metrics: acquisition, activation, retention, referral and revenue. Use them to find where people drop off without assuming everyone takes the same path.",
    "exampleBg": "Ако много хора се регистрират, но малко резервират първи час, първо разглеждаш стъпката до първата полза.",
    "example": "If many people sign up but few book a first session, start by examining the step to first value."
  },
  "Activation": {
    "termBg": "Първо достигане до полза",
    "definitionBg": "Моментът, в който новият потребител получава първа смислена полза. За измерване избери действие, което показва, че това се е случило, а не само че има профил.",
    "definition": "The point when a new user sees meaningful value for the first time. Choose an action that shows it happened, rather than a sign-up alone.",
    "exampleBg": "Първият потвърден час е сигнал за активация в календар за тренировки; създаването на профил не е достатъчно.",
    "example": "A first confirmed slot signals activation in a training calendar; creating an account is not enough."
  },
  "Vanity Metric": {
    "termBg": "Показател за впечатление",
    "definitionBg": "Число, което изглежда добре, но не ти помага да решиш какво да промениш или дали създаваш стойност. Един показател може да е полезен в друг контекст.",
    "definition": "A figure that looks good but does not tell you what to change or whether you are creating value. The same measure may be useful in another context.",
    "exampleBg": "Десет хиляди гледания не показват дали хората са се записали за събитието, ако не измерваш записванията.",
    "example": "Ten thousand views do not show whether anyone registered for an event if you do not measure registration."
  },
  "ARPU": {
    "termBg": "Среден приход на потребител (ARPU)",
    "definitionBg": "Делиш прихода за период на броя потребители, измерени за същия период. Уточни дали включваш безплатните, иначе сравняваш различни неща.",
    "definition": "Revenue for a period divided by the number of users measured for the same period. Say whether free users are included so comparisons use the same denominator.",
    "exampleBg": "При месечен приход 600 и 300 активни потребители, включително безплатните, ARPU е 2.",
    "example": "At 600 in monthly revenue and 300 active users including free users, ARPU is 2."
  },
  "Payback Period": {
    "termBg": "Срок за възстановяване на разхода",
    "definitionBg": "Времето, за което натрупаният принос от клиент или проект покрива първоначалния разход. За привличане на клиент работи с приноса след променливи разходи, не с целия приход.",
    "definition": "The time it takes for cumulative contribution from a customer or project to cover its upfront cost. For customer acquisition, use contribution after variable costs rather than total revenue.",
    "exampleBg": "Ако привличането струва 36, а месечният принос е 12, разходът се покрива след три платени месеца при непроменени условия.",
    "example": "At an acquisition cost of 36 and a monthly contribution of 12, payback takes three paid months if conditions remain unchanged."
  },
  "Churn": {
    "termBg": "Отпадане на клиенти",
    "definitionBg": "Дял на клиентите, които прекратяват през даден период, спрямо клиентите в началото му. Може да мериш и изгубен приход, но това е различен показател.",
    "definition": "The share of customers at the start of a period who leave during it. You can measure lost revenue too, but that is a different metric.",
    "exampleBg": "Започваш месеца със 100 клиента и пет прекратяват. Отпадането е 5%, дори да са дошли нови клиенти.",
    "example": "You start the month with 100 customers and five cancel. Customer churn is 5% even if new customers joined."
  },
  "NRR": {
    "termBg": "Нетно задържане на приходи (NRR)",
    "definitionBg": "Показва каква част от приходите от съществуващите клиенти запазваш за даден период, като отчетеш увеличенията, намаленията и отказите. Не включва нови клиенти.",
    "definition": "Net revenue retention compares recurring revenue from an existing customer group over a period, after expansion, contraction and churn. New customers are excluded.",
    "exampleBg": "Група клиенти започва с €1000 месечен приход. Допълнителните услуги носят €200, а отказите отнемат €100. NRR е 110%.",
    "example": "A customer group starts with €1,000 in monthly revenue. Upgrades add €200 and cancellations remove €100. NRR is 110%."
  },
  "Digital Ecosystem": {
    "termBg": "Дигитална екосистема",
    "definitionBg": "Взаимосвързани дигитални услуги, организации и потребители, които заедно създават стойност. Връзките може да минават през данни, общи стандарти или интеграции.",
    "definition": "A set of connected digital services, organizations and users that create value together through links such as shared data, standards or integrations.",
    "exampleBg": "Онлайн магазинът, куриерите и платежната услуга обменят статус на поръчката, така че клиентът я проследява на едно място.",
    "example": "An online shop, couriers and a payment service exchange order updates so customers can track orders in one place."
  },
  "Platform Economy": {
    "termBg": "Платформена икономика",
    "definitionBg": "Част от икономиката, в която платформи организират взаимодействия и сделки между други участници. Те определят правила и може да печелят от комисиони, абонаменти или реклами.",
    "definition": "Economic activity in which platforms organize transactions and interactions among other participants. Platforms set rules and may earn commissions, subscriptions or advertising revenue.",
    "exampleBg": "Майстори намират клиенти през платформа за услуги, а тя удържа комисиона от платените поръчки.",
    "example": "Tradespeople find customers through a services marketplace, which collects a fee on paid jobs."
  },
  "Sharing Economy": {
    "termBg": "Икономика на споделянето",
    "definitionBg": "Модел, при който хора или организации предоставят временно достъп до ресурс, често чрез цифров посредник, вместо всеки да го притежава.",
    "definition": "A model in which people or organizations give others temporary access to an asset, often through a digital intermediary, rather than everyone owning one.",
    "exampleBg": "Съседи предлагат рядко използвани инструменти за заем или наем през общо приложение.",
    "example": "Neighbors list tools they seldom use for borrowing or rental in a shared app."
  },
  "Two-Sided Market": {
    "termBg": "Двустранен пазар",
    "definitionBg": "Пазар с две различни групи, чието участие носи полза на отсрещната страна. Посредникът трябва да привлече и задържи и двете, за да има полезен обмен.",
    "definition": "A market with two distinct groups whose participation creates value for the other side. The intermediary needs both sides for useful exchanges to occur.",
    "exampleBg": "Сайт за частни уроци привлича преподаватели с достъп до ученици, а учениците се връщат заради избора на преподаватели.",
    "example": "A tutoring marketplace attracts tutors with access to students, and students return because they can choose among tutors."
  },
  "API Economy": {
    "termBg": "Икономика на API",
    "definitionBg": "Бизнес модели около програмни интерфейси, чрез които други системи ползват функция или данни. Стойността може да идва от такса за достъп, повече клиенти или по-лесно партньорство.",
    "definition": "Business models built around application programming interfaces that allow other software to use a feature or data. Value can come from access fees, customer reach or easier partnerships.",
    "exampleBg": "Куриер предлага API за проследяване. Магазините показват статуса в собствените си сайтове, без да звънят на куриера.",
    "example": "A courier offers a tracking API. Stores display the status on their sites without calling the courier."
  },
  "Ecosystem Lock-in": {
    "termBg": "Зависимост от екосистема",
    "definitionBg": "Преминаването към друга екосистема става трудно или скъпо, защото данни, умения, устройства и навици са натрупани около сегашната.",
    "definition": "Switching to a different ecosystem becomes difficult or costly because data, skills, devices and routines have accumulated around the current one.",
    "exampleBg": "Фирма иска друг инструмент за задачи, но трябва да премести пет години история и да преработи връзките с календара и пощата.",
    "example": "A company wants a new task tool but must move five years of records and replace its calendar and email integrations."
  },
  "Platform": {
    "termBg": "Платформа",
    "definitionBg": "Среда с правила и инструменти, чрез която други участници могат да взаимодействат, да предлагат услуги или да създават допълнения. Тук не означава просто всеки сайт.",
    "definition": "An environment with rules and tools that lets other participants interact, offer services or create complements. In this context it does not mean every website.",
    "exampleBg": "Пазар за ръчно изработени стоки дава на независими продавачи профил, каталог и плащане. Един магазин може да продава само свои стоки.",
    "example": "A handmade goods marketplace gives independent sellers listings and payments. A single store may only sell its own products."
  },
  "Ecosystem": {
    "termBg": "Екосистема",
    "definitionBg": "Група участници и ресурси, които си влияят взаимно и заедно създават резултат, непостижим за един участник сам.",
    "definition": "A network of participants and resources that affect one another and jointly produce something no single participant can provide alone.",
    "exampleBg": "Университет, производители и инвеститори развиват нов материал: единият тества, другият произвежда, третият финансира.",
    "example": "A university, manufacturers and investors develop a new material: one tests it, another produces it and a third supplies capital."
  },
  "E-commerce": {
    "termBg": "Електронна търговия",
    "definitionBg": "Продажба и покупка, при която поръчката се прави през цифрова система. Плащането и получаването не е задължително да са онлайн.",
    "definition": "Buying and selling in which the order is placed through a digital system. Payment and delivery do not have to take place online.",
    "exampleBg": "Клиент избира книга и поръчва през сайта на книжарница, а плаща при получаване в магазина.",
    "example": "A customer orders a book on a bookstore's website and pays when collecting it in store."
  },
  "Innovation Ecosystem": {
    "termBg": "Иновационна екосистема",
    "definitionBg": "Връзките между хора, организации, знания и финансиране, които помагат една идея да стигне до внедряване.",
    "definition": "Links among people, organizations, knowledge and funding that help an idea move into real-world use.",
    "exampleBg": "Лаборатория разработва метод за пестене на вода, земеделци го тестват, а община подкрепя пилота.",
    "example": "A lab develops a water-saving method, farmers test it, and a municipality supports the trial."
  },
  "Omnichannel": {
    "termBg": "Свързани канали (омниканално обслужване)",
    "definitionBg": "Подход, при който магазинът, сайтът, приложението и другите канали използват свързана информация, така че човек да продължи започнатото, когато смени канала.",
    "definition": "An approach that connects information across stores, websites, apps and other channels so customers can continue an interaction when they switch channels.",
    "exampleBg": "Резервираш обувки в сайта, пробваш ги в магазин, а служителят вижда резервацията, без да започва нова поръчка.",
    "example": "You reserve shoes online, try them in store, and the assistant can see your reservation without starting a new order."
  },
  "Open Innovation": {
    "termBg": "Отворени иновации",
    "definitionBg": "Организацията съзнателно съчетава свои идеи и знания с външни или позволява нейна разработка да се използва извън нея.",
    "definition": "The deliberate use of external ideas and knowledge alongside an organization's own, or the transfer of internal work for outside use.",
    "exampleBg": "Производител кани независими дизайнери и клиенти да тестват опаковка, а после лицензира свой неизползван материал на партньор.",
    "example": "A manufacturer invites independent designers and customers to test packaging, then licenses an unused material to a partner."
  },
  "Digital Literacy": {
    "termBg": "Дигитална грамотност",
    "definitionBg": "Умение да намираш, преценяваш, създаваш и споделяш цифрова информация безопасно, според целта и аудиторията.",
    "definition": "The ability to find, evaluate, create and share digital information safely and appropriately for a purpose and audience.",
    "exampleBg": "Преди да препратиш таблица, проверяваш откъде идват числата, кой вижда файла и дали съдържа лични данни.",
    "example": "Before forwarding a spreadsheet, you check the source of the figures, who can view the file and whether it contains personal information."
  },
  "Disintermediation": {
    "termBg": "Премахване на посредник",
    "definitionBg": "Производителят и клиентът започват да общуват или да сключват сделки пряко, без посредник, който преди е участвал в процеса.",
    "definition": "A producer and customer begin interacting or transacting directly, without an intermediary that previously handled part of the process.",
    "exampleBg": "Ферма продава абонамент за зеленчуци през свой сайт вместо само през търговец на едро.",
    "example": "A farm sells vegetable subscriptions through its own site instead of relying solely on a wholesaler."
  },
  "Architectural Innovation": {
    "termBg": "Архитектурна иновация",
    "definitionBg": "Познати компоненти се свързват по нов начин и променят как работи системата като цяло.",
    "definition": "Existing components are linked in a new way, changing how the system works as a whole.",
    "exampleBg": "Екип комбинира съществуващи датчици, график и система за управление така, че отоплението да следва реалното използване на помещенията.",
    "example": "A team links existing sensors, schedules and controls so heating follows actual room use."
  },
  "Growth Rate": {
    "termBg": "Темп на растеж",
    "definitionBg": "Процентната промяна на показател спрямо началната стойност за определен период. Посочи показателя, периода и началната стойност.",
    "definition": "The percentage change in a measure relative to its starting value over a specified period. Name the measure, period and baseline.",
    "exampleBg": "Поръчките се увеличават от 200 през май до 230 през юни. Месечният ръст е 15%.",
    "example": "Orders rise from 200 in May to 230 in June. Month-on-month growth is 15%."
  },
  "Growth Mindset": {
    "termBg": "Нагласа за развитие",
    "definitionBg": "Разбирането, че можеш да развиваш умения чрез целенасочена практика, подходящи стратегии и обратна връзка. Не е обещание, че усилието само гарантира успех.",
    "definition": "The belief that skills can develop through deliberate practice, better strategies and feedback. It does not mean effort alone guarantees success.",
    "exampleBg": "След неубедително представяне екипът преглежда записа и упражнява един неясен аргумент преди следващото представяне.",
    "example": "After an unconvincing pitch, the team watches the recording and practices one unclear argument for the next presentation."
  },
  "Referral Program": {
    "termBg": "Програма за препоръки",
    "definitionBg": "Организиран начин съществуващи клиенти да канят нови, често с награда при изпълнение на ясно условие.",
    "definition": "A structured way for existing customers to refer new ones, often with a reward once a stated condition is met.",
    "exampleBg": "Пекарна дава отстъпка на клиент и приятел само след първата платена поръчка на приятеля.",
    "example": "A bakery gives a customer and a friend a discount only after the friend completes a first paid order."
  },
  "Product-Led Growth": {
    "termBg": "Растеж чрез продукта",
    "definitionBg": "Растеж, при който ползването на продукта е основният начин човек да открие стойността, да започне да го ползва по-често или да покани други.",
    "definition": "Growth in which using the product is the main way people discover its value, adopt it more deeply or invite others.",
    "exampleBg": "Екип пробва обща дъска без търговска среща. След първия проект кани втори екип и плаща за повече места.",
    "example": "A team tries a shared board without a sales call. After the first project, it invites another team and pays for more seats."
  },
  "Viral Coefficient": {
    "termBg": "Коефициент на вирусно разпространение",
    "definitionBg": "Средният брой нови потребители, привлечени чрез един съществуващ потребител. Приблизително се получава от средния брой покани, умножен по дела на успешните покани.",
    "definition": "The average number of new users brought in by each existing user. A common estimate multiplies average invites per user by the share that convert.",
    "exampleBg": "Ако един потребител изпраща средно четири покани и 30% водят до регистрация, коефициентът е 1,2.",
    "example": "If each user sends four invitations on average and 30% become sign-ups, the coefficient is 1.2."
  },
  "Monetization": {
    "termBg": "Превръщане на стойността в приход",
    "definitionBg": "Начинът, по който продукт, услуга или аудитория носи приход. Това е избор кой плаща, за какво и кога.",
    "definition": "The way a product, service or audience generates revenue. It specifies who pays, what they pay for and when.",
    "exampleBg": "Инструментът е безплатен за самостоятелна работа, но фирмите плащат месечно за общи отчети и управление на екипи.",
    "example": "The tool is free for individuals, while companies pay monthly for shared reports and team management."
  },
  "Lean Canvas": {
    "termBg": "Канава за проверка на бизнес идея (Lean Canvas)",
    "definitionBg": "Едностранична рамка за ранна бизнес идея, която изважда наяве допусканията за проблема, клиентите, решението, приходите и ключовите показатели.",
    "definition": "A one-page framework for an early business idea that makes assumptions about the problem, customers, solution, revenue and key metrics explicit.",
    "exampleBg": "Преди да разработи приложение за училищен обяд, екипът записва в канавата „учениците губят междучасието на опашка“ и проверява допускането с интервюта.",
    "example": "Before developing a school lunch app, a team writes “students lose their break in the queue” in the canvas and checks the assumption in interviews."
  },
  "Customer Acquisition": {
    "termBg": "Привличане на клиенти",
    "definitionBg": "Процесът, чрез който хора, които още не са клиенти, стигат до първа покупка или друга предварително определена стъпка на придобиване.",
    "definition": "The process of moving people who are not yet customers to a first purchase or another explicitly defined acquisition event.",
    "exampleBg": "Нов магазин сравнява първите платени поръчки от препоръки и реклама, а не само посещенията на сайта.",
    "example": "A new store compares first paid orders from referrals and ads, not just visits to its site."
  },
  "Customer Retention": {
    "termBg": "Задържане на клиенти",
    "definitionBg": "Способността на бизнеса да запазва клиентите си във времето. Показателят следи каква част от определена група продължава да купува или остава активна.",
    "definition": "A business's ability to keep customers over time. The metric tracks the share of a defined customer group who continue buying or remain active.",
    "exampleBg": "От 80 абонати в началото на месеца 68 остават активни в края. Задържането за тази група е 85%.",
    "example": "Of 80 subscribers at the start of the month, 68 remain active at the end. Retention for that group is 85%."
  },
  "Brand Promise": {
    "termBg": "Обещание на марката",
    "definitionBg": "Ангажиментът към клиента за ползата или обслужването, които той може да очаква последователно. Обещанието трябва да се вижда в действителното преживяване.",
    "definition": "A commitment about the benefit or service customers can consistently expect. The real customer experience should support the promise.",
    "exampleBg": "Ателие обещава ясна цена преди ремонт и не започва допълнителна работа без съгласие.",
    "example": "A repair shop promises an upfront price and does not start extra work without approval."
  },
  "Brand Identity": {
    "termBg": "Идентичност на марката",
    "definitionBg": "Елементите, които организацията избира, за да бъде разпознаваема: име, визуален стил, тон и отличителни послания. Тя не е същото като мнението на хората за марката.",
    "definition": "The elements an organization chooses to make itself recognizable, including its name, visual style, voice and recurring messages. It is not the same as public perception.",
    "exampleBg": "Кафене използва един и същ знак, топъл тон и четливо меню в обекта, в сайта и върху чашите.",
    "example": "A café uses the same symbol, warm voice and legible menu in its shop, on its site and on its cups."
  },
  "Slogan": {
    "termBg": "Слоган",
    "definitionBg": "Кратка разпознаваема фраза, която помага на хората да запомнят определена идея за марка или кампания.",
    "definition": "A short, recognizable phrase that helps people remember one idea about a brand or campaign.",
    "exampleBg": "Кампания за велосипеди използва „Десет минути до работа“ върху плакати и в кратки клипове.",
    "example": "A cycling campaign uses “Ten minutes to work” on posters and in short videos."
  },
  "Key Message": {
    "termBg": "Ключово послание",
    "definitionBg": "Основната мисъл, която искаш аудиторията да разбере или запомни след срещата с материала. Не е задължително да я повториш с едни и същи думи.",
    "definition": "The main idea you want an audience to understand or remember after seeing the material. It need not use the same wording every time.",
    "exampleBg": "В имейла и плаката за курс посланието е едно: могат да участват начинаещи, без собствен лаптоп.",
    "example": "The email and poster share one message: beginners can attend without bringing a laptop."
  },
  "AI-assisted Content": {
    "termBg": "Съдържание с помощта на ИИ",
    "definitionBg": "Материал, за който ИИ помага в конкретна стъпка като идеи, чернова или редакция, но човек проверява фактите и отговаря за крайния текст или изображение.",
    "definition": "Material made with AI assistance at a defined step, such as ideation, drafting or editing. A person verifies the facts and remains responsible for the final copy or image.",
    "exampleBg": "Екип използва ИИ за три начални изречения, но сам избира едно и проверява часа и условията на събитието.",
    "example": "A team uses AI to draft three opening lines, then chooses one and verifies the event time and terms."
  },
  "Marketing Content": {
    "termBg": "Маркетингово съдържание",
    "definitionBg": "Материал, който помага на определена аудитория да научи, сравни, избере или използва продукт, като подкрепя маркетингова цел.",
    "definition": "Material that helps a defined audience discover, compare, choose or use a product while advancing a marketing objective.",
    "exampleBg": "Магазин за обувки публикува схема за мерене на стъпало, за да помогне при избора и да намали връщанията.",
    "example": "A shoe shop publishes a foot measurement guide to help customers choose and reduce returns."
  },
  "Content Strategy": {
    "termBg": "Стратегия за съдържание",
    "definitionBg": "Решение за кого създаваш съдържание, на кои въпроси отговаряш, къде го публикуваш и как ще разбереш дали помага. Календарът разпределя изпълнението, но не замества стратегията.",
    "definition": "A decision about whom content serves, which questions it answers, where it appears and how success will be judged. An editorial calendar schedules the work; it does not replace the strategy.",
    "exampleBg": "Училищен клуб избира да отговаря на въпросите на нови участници и следи колко запитвания за същите неща остават след публикациите.",
    "example": "A school club decides to answer newcomers' questions and tracks how many repeated inquiries remain after publishing those answers."
  },
  "Content Pillar": {
    "termBg": "Основна тема на съдържанието",
    "definitionBg": "Широка и полезна за аудиторията тема, около която планираш поредица от различни материали.",
    "definition": "A broad topic that matters to the audience and supports a series of different pieces.",
    "exampleBg": "„Първи стъпки във фигурното пързаляне“ обединява публикации за екипировка, първа тренировка и безопасно падане.",
    "example": "“Getting started with figure skating” groups content on equipment, a first lesson and falling safely."
  },
  "Hook": {
    "termBg": "Начало, което привлича внимание",
    "definitionBg": "Първо изречение, кадър или въпрос, който дава причина човек да продължи. Доброто начало не обещава нещо, което материалът няма да даде.",
    "definition": "A first sentence, image or question that gives someone a reason to keep going. A good hook does not promise something the material cannot deliver.",
    "exampleBg": "„От 60 започнати поръчки само 12 са платени. Къде спират останалите?“ отваря публикация за анализ на фунията.",
    "example": "“Of 60 checkout starts, only 12 led to a payment. Where did the others leave?” opens a post on funnel analysis."
  },
  "Proof": {
    "termBg": "Доказателство в посланието",
    "definitionBg": "Проверима опора за конкретно твърдение: демонстрация, измерване, свидетелство с необходимия контекст или друг достоверен източник.",
    "definition": "Verifiable support for a specific claim, such as a demonstration, measurement, contextualized testimonial or another reliable source.",
    "exampleBg": "Вместо „работим по-бързо“, екипът показва измерени времена от 20 поръчки преди и след промяната.",
    "example": "Rather than saying “we are faster,” the team shows measured processing times from 20 orders before and after the change."
  },
  "Carousel": {
    "termBg": "Карусел",
    "definitionBg": "Публикация с последователни карти, които се прелистват. Използваш ги, когато идеята има смисъл да се разкаже на стъпки или чрез сравнение.",
    "definition": "A swipeable post made of sequential cards. It suits an idea best explained in steps or through comparison.",
    "exampleBg": "Пет карти показват проблема, двете алтернативи, избора и следващата проверка на екипа.",
    "example": "Five cards show the problem, two alternatives, the team's choice and the next check."
  },
  "Short-form Video": {
    "termBg": "Кратко видео",
    "definitionBg": "Компактен видеоформат, който обяснява или показва една главна идея. Дължината зависи от платформата и задачата, не от универсален брой секунди.",
    "definition": "A compact video format that explains or shows one main idea. Its length depends on the platform and the task rather than a universal time limit.",
    "exampleBg": "Клип от 25 секунди показва как се взима размер на стелка, вместо да изрежда целия асортимент.",
    "example": "A 25-second clip shows how to measure an insole instead of listing the whole product range."
  },
  "Educational Post": {
    "termBg": "Образователна публикация",
    "definitionBg": "Публикация, която учи на понятие или действие чрез ясно обяснение, полезен пример или кратка задача. Не е просто реклама с факти.",
    "definition": "A post that teaches a concept or action through a clear explanation, useful example or short exercise. It is not simply an ad with facts.",
    "exampleBg": "Пекарна показва как да разпознаеш добре втасало тесто чрез две снимки и една проверка с пръст.",
    "example": "A bakery shows how to recognize properly proofed dough with two pictures and a finger test."
  },
  "Platform Fit": {
    "termBg": "Съответствие с платформата",
    "definitionBg": "Доколко съдържанието и избраният формат отговарят на поведението на хората и на начина, по който използват конкретната платформа.",
    "definition": "How well the content and format match how people behave on a particular platform and what they use it for.",
    "exampleBg": "Статия с методика става кратка демонстрация за канал, в който аудиторията търси практически клипове.",
    "example": "A methodology article becomes a brief demonstration for a channel where the audience looks for practical video."
  },
  "Marketing Channel": {
    "termBg": "Маркетингов канал",
    "definitionBg": "Пътят, по който организацията достига аудиторията си и поддържа връзка с нея. Каналът е мястото или начинът на контакт, не форматът на отделното съдържание.",
    "definition": "The route an organization uses to reach and maintain contact with its audience. It is the place or method of contact, not the format of a particular piece of content.",
    "exampleBg": "Имейл бюлетинът е канал; сравнителната таблица в него е формат.",
    "example": "An email newsletter is a channel; the comparison table it contains is a format."
  },
  "Organic Channel": {
    "termBg": "Органичен канал",
    "definitionBg": "Достигане до хора без заплащане за конкретното показване или кликване. Създаването на съдържание пак може да струва време и пари.",
    "definition": "A way to reach people without paying for the specific impression or click. Creating the content can still cost time and money.",
    "exampleBg": "Посетител открива ръководство в неплатен резултат от търсене, след като екипът е инвестирал време да го напише.",
    "example": "A visitor finds a guide through an unpaid search result after the team has invested time writing it."
  },
  "Paid Channel": {
    "termBg": "Платен канал",
    "definitionBg": "Канал, в който плащаш за разпространение, показвания, кликвания или друга форма на достъп до аудитория.",
    "definition": "A channel in which you pay for distribution, impressions, clicks or another means of reaching an audience.",
    "exampleBg": "Ателието плаща реклама в търсачка, за да достигне хора, които вече търсят ремонт на обувки.",
    "example": "A repair shop pays for search ads to reach people already looking for shoe repairs."
  },
  "Instagram Marketing": {
    "termBg": "Маркетинг в Instagram",
    "definitionBg": "Използване на Instagram за достигане до определени хора, разговор с тях или насочването им към действие, чрез съдържание, съобщения и при нужда реклама.",
    "definition": "Using Instagram to reach a defined audience, engage with people or guide them toward an action through content, messages and, where useful, ads.",
    "exampleBg": "Дизайнер публикува карусел с варианти на опаковка и следи колко запитвания за мостри идват след него.",
    "example": "A designer posts a carousel of packaging options and tracks how many sample requests follow."
  },
  "TikTok Marketing": {
    "termBg": "Маркетинг в TikTok",
    "definitionBg": "Използване на TikTok, за да покажеш идея или продукт и да насочиш определена аудитория към следващо действие, без да измерваш успеха само в гледания.",
    "definition": "Using TikTok to show an idea or product and guide a defined audience toward a next action, without treating views alone as success.",
    "exampleBg": "Велосервиз показва как да познаеш износена гума и мери записванията за преглед през отделен линк.",
    "example": "A bike shop shows how to spot a worn tire and tracks inspection bookings through a dedicated link."
  },
  "LinkedIn Marketing": {
    "termBg": "Маркетинг в LinkedIn",
    "definitionBg": "Използване на професионалната мрежа LinkedIn за достигане до хора според роля, сектор или общ интерес, чрез съдържание, разговори и при нужда реклама.",
    "definition": "Using the professional network LinkedIn to reach people by role, industry or shared interest through content, conversations and, where useful, ads.",
    "exampleBg": "Обучител споделя измерен резултат от екипна работилница и следи колко мениджъри искат да обсъдят подобна задача.",
    "example": "A trainer shares a measured result from a team workshop and tracks how many managers ask to discuss a similar problem."
  },
  "Facebook Marketing": {
    "termBg": "Маркетинг във Facebook",
    "definitionBg": "Използване на страници, групи, събития или реклама във Facebook за достигане до определени хора и поддържане на връзка с тях.",
    "definition": "Using Facebook pages, groups, events or ads to reach a defined audience and keep in touch with it.",
    "exampleBg": "Книжарница публикува събитие за четене, отговаря на въпроси в местна група и брои потвърдените резервации.",
    "example": "A bookstore posts a reading event, answers questions in a local group and counts confirmed reservations."
  },
  "Meta Ads": {
    "termBg": "Реклама чрез Meta Ads",
    "definitionBg": "Платена реклама през системата на Meta, включително в места за показване във Facebook и Instagram. Кампанията има цел, аудитория, бюджет и отчет за резултатите.",
    "definition": "Paid advertising through Meta's system, including Facebook and Instagram placements. A campaign has an objective, audience, budget and performance reporting.",
    "exampleBg": "Онлайн магазин отделя €60 за кампания с цел продажби и проверява колко платени поръчки действително са приписани на рекламата.",
    "example": "An online store allocates €60 to a sales campaign and checks how many paid orders are attributed to the ads."
  },
  "Audience Segment": {
    "termBg": "Сегмент от аудиторията",
    "definitionBg": "Група хора с обща потребност или поведение, за което има смисъл да предложиш различно послание, канал или услуга.",
    "definition": "A group of people with a shared need or behavior that makes a distinct message, channel or offer useful.",
    "exampleBg": "Клуб разделя хората, които тепърва започват, от тези с опит; начинаещите получават покана за въвеждаща тренировка.",
    "example": "A club separates people just starting from experienced participants and invites beginners to an introductory session."
  },
  "Campaign Objective": {
    "termBg": "Цел на кампанията",
    "definitionBg": "Конкретният резултат, по който ще решиш дали отделна кампания е успяла. Посочи действие, срок и величина, когато разполагаш с нужните данни.",
    "definition": "The specific result used to judge whether one campaign succeeds. State the action, deadline and target when enough information is available.",
    "exampleBg": "Кампанията за пробни тренировки цели 20 потвърдени записвания до края на месеца.",
    "example": "The trial-session campaign aims for 20 confirmed bookings by the end of the month."
  },
  "Marketing Plan": {
    "termBg": "Маркетингов план",
    "definitionBg": "План за изпълнение, който свързва цели, аудитории, предложения, канали, бюджет, срокове, отговорници и мерки.",
    "definition": "An execution plan that connects objectives, audiences, offers, channels, budget, timing, owners and measures.",
    "exampleBg": "Екипът планира за шест седмици кой подготвя демонстрации, колко струва рекламата и кога ще прегледа записванията.",
    "example": "A team maps six weeks of demonstrations, assigns owners, budgets for ads and sets dates to review sign-ups."
  },
  "Marketing Goal": {
    "termBg": "Маркетингова цел",
    "definitionBg": "По-широкият резултат, за който работи маркетингът, обикновено за период и чрез няколко действия. От него следват по-конкретни цели на кампании.",
    "definition": "A broader result marketing works toward over time, usually through several activities. Individual campaign objectives follow from it.",
    "exampleBg": "Тримесечната цел е да увеличим дела на повторните поръчки от 18% на 25%; една кампания работи с клиенти след първа покупка.",
    "example": "The quarterly goal is to raise repeat orders from 18% to 25%; one campaign focuses on customers after their first purchase."
  },
  "Resource Planning": {
    "termBg": "Планиране на ресурсите",
    "definitionBg": "Решаваш какви хора, време, пари и материали са нужни за плана и кои действително са налични.",
    "definition": "Determine the people, time, money and materials a plan needs and what is actually available.",
    "exampleBg": "Имаме двама души и три часа; правим една демонстрация вместо две видеа и фотосесия.",
    "example": "With two people and three hours, we make one demo instead of two videos and a photo shoot."
  },
  "Timeline": {
    "termBg": "График",
    "definitionBg": "Показва в какъв ред върви работата, кога трябва да свърши всяка стъпка и от коя друга зависи.",
    "definition": "Shows the order of work, when tasks are due and what they depend on.",
    "exampleBg": "В понеделник одобряваме текста, във вторник правим снимките, а в сряда сглобяваме страницата.",
    "example": "Approve copy on Monday, take photos on Tuesday and assemble the page on Wednesday."
  },
  "Marketing Risk": {
    "termBg": "Маркетингов риск",
    "definitionBg": "Несигурност, която може да попречи на маркетинговата цел или да навреди на доверието.",
    "definition": "An uncertainty that could prevent a marketing goal or damage trust.",
    "exampleBg": "Обещаваме доставка в същия ден, но не сме проверили дали куриерът я поема.",
    "example": "We promise same-day delivery but have not checked whether the courier can provide it."
  },
  "Promo Code": {
    "termBg": "Промоционален код",
    "definitionBg": "Код, с който клиентът получава определена промоционална полза при посочени условия.",
    "definition": "A code a customer enters to get a promotional benefit on stated terms.",
    "exampleBg": "Код WELCOME дава безплатна доставка за първа поръчка над 30 евро.",
    "example": "Code WELCOME gives free delivery on a first order over €30."
  },
  "Referral Code": {
    "termBg": "Код за препоръка",
    "definitionBg": "Код, който свързва нов клиент или поръчка с човека или партньора, който ги е препоръчал.",
    "definition": "A code linking a new customer or order to the person or partner who referred them.",
    "exampleBg": "Клиент споделя уникален код с приятел; магазинът отчита първата покупка като препоръка.",
    "example": "A customer shares a unique code with a friend; the shop records the first purchase as a referral."
  },
  "Campaign Code": {
    "termBg": "Код на кампания",
    "definitionBg": "Обозначение, което помага да свържеш конкретно действие с кампания. Не е задължително да дава отстъпка.",
    "definition": "A label that ties a recorded action to a campaign. It does not have to provide a discount.",
    "exampleBg": "В регистрационната форма кодът RADIO отбелязва хората, чули поканата по радиото.",
    "example": "In a registration form, RADIO identifies people who heard the invitation on the radio."
  },
  "Coupon Code": {
    "termBg": "Код за купон",
    "definitionBg": "Код, с който използваш конкретен купон, най-често за отстъпка, ако поръчката покрива условията.",
    "definition": "A code that redeems a specific coupon, usually for a discount, if the order meets its terms.",
    "exampleBg": "Купон SAVE5 намалява цената с 5 евро при поръчка над 40 евро.",
    "example": "Coupon SAVE5 takes €5 off an order over €40."
  },
  "UTM": {
    "termBg": "UTM параметри",
    "definitionBg": "Означения в уеб адрес, които помагат на аналитиката да разпознае източника, канала и кампанията на посещението.",
    "definition": "Tags in a web address that help analytics identify a visit’s source, medium and campaign.",
    "exampleBg": "Връзката в бюлетина съдържа utm_source=newsletter, utm_medium=email и utm_campaign=spring.",
    "example": "A newsletter link includes utm_source=newsletter, utm_medium=email and utm_campaign=spring."
  },
  "Tracking Link": {
    "termBg": "Проследяваща връзка",
    "definitionBg": "Връзка с означение, чрез което можеш да отчетеш кликванията или откъде идват посещенията, ако измерването го позволява.",
    "definition": "A link with an identifier used to count clicks or attribute visits when measurement supports it.",
    "exampleBg": "Две версии на поканата водят към една страница чрез различно означени връзки.",
    "example": "Two versions of an invitation use separately tagged links to the same page."
  },
  "Lead": {
    "termBg": "Потенциален клиент със заявен интерес",
    "definitionBg": "Човек или организация, които са показали интерес по начин, позволяващ следваща стъпка. Това още не е продажба.",
    "definition": "A person or organisation that has shown interest in a way that allows a next step. It is not yet a sale.",
    "exampleBg": "Посетител иска оферта през формата; броим заявката отделно от направените покупки.",
    "example": "A visitor requests a quote through the form; the enquiry is counted separately from purchases."
  },
  "Remarketing": {
    "termBg": "Повторно достигане до заинтересована аудитория",
    "definitionBg": "Насочваш ново послание към хора, които вече са взаимодействали с бизнеса, при подходящо основание за използване на данните.",
    "definition": "Show a follow-up message to people who previously interacted with the business, where there is an appropriate basis for using the data.",
    "exampleBg": "Пращаме напомняне само на участниците, пожелали да получават новини за следващото събитие.",
    "example": "We send a reminder only to participants who opted in to hear about the next event."
  },
  "Optimization": {
    "termBg": "Подобряване чрез измерване",
    "definitionBg": "Променяш нещо конкретно, измерваш резултата и задържаш промяната, ако тя помага на поставената цел.",
    "definition": "Change something specific, measure the outcome and keep the change if it helps the stated objective.",
    "exampleBg": "Уточняваме цената с доставката по-рано и проверяваме дали повече започнати поръчки завършват с плащане.",
    "example": "We show the price including delivery earlier and check whether more started orders are paid."
  },
  "Search Query": {
    "termBg": "Заявка за търсене",
    "definitionBg": "Точните думи или въпрос, които човек въвежда в търсачка.",
    "definition": "The exact words or question a person enters into a search tool.",
    "exampleBg": "„Ремонт на велосипед отворено в неделя Пловдив“ е заявка с място и срок.",
    "example": "“Bike repairs open on Sunday in Plovdiv” is a query with a location and time."
  },
  "AIO": {
    "termBg": "Оптимизация за търсене с AI",
    "definitionBg": "Работно название за подобрения, които правят полезното съдържание по-лесно за намиране и разбиране в търсене с AI. Не гарантират показване.",
    "definition": "A working label for changes that help useful content be discovered and understood in AI-powered search. They do not guarantee inclusion.",
    "exampleBg": "На страницата описваме съвместимите размери в текст и посочваме как сме ги проверили.",
    "example": "We list supported sizes in text on the page and explain how we verified them."
  },
  "AEO": {
    "termBg": "Оптимизация за системи, които дават отговори",
    "definitionBg": "Подреждаш съдържанието така, че да отговаря ясно на въпрос, без да очакваш конкретна система да го избере.",
    "definition": "Arrange content to give a clear answer to a question without assuming any system will select it.",
    "exampleBg": "Под заглавието „Колко трае ремонтът?“ посочваме диапазон и защо сложните случаи отнемат повече време.",
    "example": "Under “How long does a repair take?” we give a range and explain why complex jobs take longer."
  },
  "GEO": {
    "termBg": "Оптимизация за генеративно търсене",
    "definitionBg": "Подход за подобряване и измерване на видимостта на съдържание в отговори, създадени от генеративни търсачки. Резултатът не е гарантиран.",
    "definition": "An approach to improving and measuring content visibility in answers produced by generative search engines. Inclusion is not guaranteed.",
    "exampleBg": "Сравняваме дали инструментът посочва източника преди и след като добавим метод и дата към собствените си данни.",
    "example": "We compare whether a tool cites our source before and after we add the method and date to our original data."
  },
  "AI Visibility": {
    "termBg": "Видимост в AI отговори",
    "definitionBg": "Доколко бранд, сайт или материал се споменава, цитира или показва с връзка в AI отговори за важните за него въпроси.",
    "definition": "How often or prominently a brand, site or resource is mentioned, cited or linked in AI answers to relevant questions.",
    "exampleBg": "За десет уточнени въпроса отбелязваме кога инструментът посочва сайта като източник и на коя дата.",
    "example": "For ten defined questions, we record when an assistant links to the site as a source and on what date."
  },
  "AI Overview": {
    "termBg": "AI обобщение в Google",
    "definitionBg": "Генериран с AI обзор, който Google може да покаже за някои търсения, заедно с връзки към материали.",
    "definition": "An AI-generated summary Google may show for some searches, along with links to related materials.",
    "exampleBg": "При общ въпрос за настилки Google може да обобщи няколко варианта и да посочи страници за четене.",
    "example": "For a broad flooring question, Google may summarise several options and link to further reading."
  },
  "AI Mode": {
    "termBg": "AI режим в Google Търсене",
    "definitionBg": "Режим на Google Търсене за по-подробни AI отговори и последващи въпроси, когато е достъпен.",
    "definition": "A Google Search mode for more detailed AI answers and follow-up questions where it is available.",
    "exampleBg": "След сравнение на два вида кафе машини човек уточнява бюджет и пита отново в същия разговор.",
    "example": "After comparing two types of coffee machine, a person narrows the budget and asks a follow-up."
  },
  "Zero-click Search": {
    "termBg": "Търсене без клик към сайт",
    "definitionBg": "Търсене, след което човек не отваря външен резултат. Причината може да е готов отговор, смяна на въпроса или отказ.",
    "definition": "A search after which the person does not open an external result. They may get an answer, reformulate the query or abandon it.",
    "exampleBg": "Човек вижда работното време в резултатите и не отваря сайта на магазина.",
    "example": "Someone sees the opening hours in search results without visiting the shop’s website."
  },
  "Structured Content": {
    "termBg": "Добре структурирано съдържание",
    "definitionBg": "Информация, подредена в смислени части, за да се намира и чете лесно. Не е същото като структурирани данни в кода.",
    "definition": "Information organised into meaningful parts so it is easy to find and read. It is not the same as structured data in code.",
    "exampleBg": "На страницата цените са в таблица, сроковете са под отделно заглавие, а въпросите са с кратки отговори.",
    "example": "The page has a price table, a separate heading for deadlines and short answers to common questions."
  },
  "Internal Linking": {
    "termBg": "Вътрешни връзки",
    "definitionBg": "Връзки между страници на един и същ сайт, които помагат на посетителя да намери свързана информация.",
    "definition": "Links between pages on the same website that help visitors find related information.",
    "exampleBg": "От ръководство за избор на велосипед водим към страницата с таблицата за размери.",
    "example": "A bike-buying guide links to the size chart on the same website."
  },
  "Schema Markup": {
    "termBg": "Структурирани данни по Schema.org",
    "definitionBg": "Разметка в кода, която описва какво има на страницата със стандартни полета. Тя трябва да съответства на видимата информация.",
    "definition": "Code using standard fields to describe what is on a page. It should match the visible information.",
    "exampleBg": "Страницата за събитие описва в кода същите дата и място, които виждат посетителите.",
    "example": "An event page marks up the same date and location that visitors can see."
  },
  "Crawlability": {
    "termBg": "Достъп за обхождане",
    "definitionBg": "Доколко робот на търсачка може да открие и прочете страницата. Това само по себе си не я добавя в индекса.",
    "definition": "Whether a search crawler can discover and read a page. It does not by itself put the page in the index.",
    "exampleBg": "Ръководството е публично и има връзка от началната страница, затова роботът може да стигне до него.",
    "example": "A public guide is linked from the home page, so the crawler can reach it."
  },
  "Indexability": {
    "termBg": "Възможност за индексиране",
    "definitionBg": "Дали страницата е технически допустима за включване в индекса на търсачката. Допустима не означава непременно индексирана.",
    "definition": "Whether a page can qualify for inclusion in a search engine’s index. Eligibility does not guarantee inclusion.",
    "exampleBg": "Търсачката може да прочете страницата, но тя съдържа noindex и не трябва да се показва в индекса.",
    "example": "The crawler can read the page, but its noindex instruction keeps it out of the index."
  },
  "Helpful Content": {
    "termBg": "Съдържание, което върши работа",
    "definitionBg": "Текст, видео или друг материал, който отговаря на реален въпрос достатъчно ясно и надеждно, за да помогне за решение.",
    "definition": "Text, video or other material that answers a real question clearly and reliably enough to support a decision.",
    "exampleBg": "Вместо „качествени обувки“ показваме как се измерва стъпалото и как се избира размер.",
    "example": "Instead of saying “quality shoes”, we show how to measure a foot and choose a size."
  },
  "Cite-worthy Content": {
    "termBg": "Съдържание, на което можеш да се позовеш",
    "definitionBg": "Материал с ясно твърдение, проследим източник и достатъчно контекст, за да бъде проверен и цитиран коректно.",
    "definition": "Material with a clear claim, traceable source and enough context for others to verify and cite it accurately.",
    "exampleBg": "Публикуваме не само 30%, а брой участници, период и описание какво точно сме измерили.",
    "example": "We publish the sample size, period and exactly what was measured, not just “30%”."
  },
  "Source Credibility": {
    "termBg": "Надеждност на източника",
    "definitionBg": "Доколко има основание да разчиташ на конкретния източник за конкретно твърдение. Гледай автор, метод, дата и интерес.",
    "definition": "How much reason you have to trust that source for that particular claim. Check the author, method, date and incentives.",
    "exampleBg": "За правопис ползваме езиков речник; за продажби на един магазин искаме отчет, не мнение от форум.",
    "example": "We use a dictionary for spelling and ask for the shop’s records, not a forum opinion, to check its sales."
  },
  "Case Analysis": {
    "termBg": "Анализ на казус",
    "definitionBg": "Разглеждаш конкретна ситуация, разделяш известното от предположенията и обосноваваш решение или извод.",
    "definition": "Examine a specific situation, separate known facts from assumptions and justify a decision or conclusion.",
    "exampleBg": "Сравняваш два начина за резервация и уточняваш какво знаеш за закъсненията и какво още липсва.",
    "example": "You compare two booking methods and identify what you know about delays and what is missing."
  },
  "Campaign Analysis": {
    "termBg": "Анализ на кампания",
    "definitionBg": "Проверяваш как целта, аудиторията, посланието, каналите и резултатите са свързани и какво данните действително показват.",
    "definition": "Examine how a campaign’s goal, audience, message, channels and outcomes fit, and what the evidence supports.",
    "exampleBg": "Посещенията са повече, но запитванията са същите. Проверяваш на коя стъпка хората се отказват.",
    "example": "Visits increased but enquiries did not. You check at which step people dropped out."
  },
  "Platform Claim": {
    "termBg": "Твърдение на платформата",
    "definitionBg": "Описание или обещание от самата платформа, което трябва да различиш от независимо потвърден резултат.",
    "definition": "A statement or promise from a platform itself, distinct from an independently verified result.",
    "exampleBg": "Платформа твърди, че форматът носи повече внимание. Съпоставяш го с данни от собствено сравнение.",
    "example": "A platform says a format gets more attention. You compare that claim with evidence from your own test."
  },
  "Current Source Check": {
    "termBg": "Проверка за актуалност на източника",
    "definitionBg": "Проверяваш датата, версията и дали има по-нова или официална информация, преди да използваш съвета.",
    "definition": "Check the date, version and whether newer or official information exists before acting on advice.",
    "exampleBg": "Преди да планираш реклама, проверяваш дали описаната цел още фигурира в официалните условия.",
    "example": "Before planning an ad, you check that the objective still appears in the platform’s official guidance."
  },
  "Creative Analysis": {
    "termBg": "Анализ на рекламния материал",
    "definitionBg": "Разглеждаш как рекламният текст, визията и форматът насочват вниманието, дават причина за доверие и водят до действие.",
    "definition": "Examine how an ad’s copy, visuals and format draw attention, give a reason to trust it and lead to an action.",
    "exampleBg": "Двата клипа обещават едно и също. Проверяваш кой показва продукта по-рано и дава ясен следващ ход.",
    "example": "Two videos make the same promise. You check which shows the product sooner and provides a clear next step."
  },
  "Source Evidence": {
    "termBg": "Доказателство от източник",
    "definitionBg": "Конкретен запис, число, цитат или документ, върху който може да се провери твърдение. Записваш откъде идва.",
    "definition": "A specific record, figure, quotation or document that can be used to check a claim. Record where it came from.",
    "exampleBg": "За „12 покупки“ посочваш отчета и периода, вместо да цитираш устна оценка.",
    "example": "For “12 purchases”, you give the report and period rather than quoting someone’s estimate."
  },
  "Case Redesign": {
    "termBg": "Преработка на решение от казус",
    "definitionBg": "Вземаш логиката на решение от пример, но го адаптираш към нова аудитория, условия и ограничения.",
    "definition": "Take the reasoning behind an example and adapt it to a new audience, situation and set of constraints.",
    "exampleBg": "Вместо да копираш голяма кампания с инфлуенсъри, тестваш същото обещание с демонстрация в местен магазин.",
    "example": "Instead of copying a large influencer campaign, you test the same promise with a demonstration in a local shop."
  },
  "Campaign Risk": {
    "termBg": "Риск за кампанията",
    "definitionBg": "Конкретен начин, по който една кампания може да не постигне целта си или да причини нежелан резултат.",
    "definition": "A specific way a campaign could miss its objective or cause an unwanted outcome.",
    "exampleBg": "Кодът за една група се споделя публично и вече не показва от коя група идват поръчките.",
    "example": "The code for one group gets posted publicly and no longer tells you which group the orders came from."
  },
  "AI Content Optimization": {
    "termBg": "Преработка на съдържание за AI търсене",
    "definitionBg": "Подобряваш яснотата, структурата и проверимостта на съдържание, което може да бъде използвано от AI системи. Не добавяш твърдения само за видимост.",
    "definition": "Improve the clarity, structure and verifiability of content that AI systems may use. Do not add claims simply to improve visibility.",
    "exampleBg": "Заменяме „бърза доставка“ с конкретни срокове и условия, които клиентът може да провери.",
    "example": "We replace “fast delivery” with specific lead times and terms customers can verify."
  },
  "Search Visibility Audit": {
    "termBg": "Проверка на видимостта при търсене",
    "definitionBg": "Преглед на това за кои въпроси се намира сайтът, как изглежда резултатът и какво пречи на важни страници да бъдат открити.",
    "definition": "Review which queries surface a site, what its results look like and what prevents important pages from being found.",
    "exampleBg": "Отбелязваме, че сайтът се намира по името на фирмата, но не и по основната услуга и града.",
    "example": "We find the site for the business name, but not for its main service and city."
  },
  "Digital Marketing Plan": {
    "termBg": "План за дигитален маркетинг",
    "definitionBg": "Свързва измерима цел, аудитория, позициониране, послания, канали, ресурси и срок с начин за проверка на резултата.",
    "definition": "Connects a measurable objective, audience, positioning, messages, channels, resources and deadlines to a way to check outcomes.",
    "exampleBg": "За две седмици целим пет подходящи заявки; описваме каналите, разхода на време и как ще ги броим.",
    "example": "We aim for five suitable enquiries in two weeks and specify the channels, time needed and how to count them."
  },
  "Marketing Portfolio": {
    "termBg": "Портфолио с маркетингова работа",
    "definitionBg": "Подбрани примери, които показват какъв проблем си решавал, какво си направил и кои доказателства подкрепят решенията ти.",
    "definition": "Selected work showing what problem you tackled, what you did and what evidence supported your choices.",
    "exampleBg": "Включваш първа и редактирана версия на страница, плюс бележка кое наблюдение е наложило промяната.",
    "example": "Include an original and revised page alongside a note on the observation that drove the change."
  },
  "Self-Assessment": {
    "termBg": "Самооценка",
    "definitionBg": "Преценяваш собствената си работа по конкретни критерии и посочваш какво можеш да подобриш.",
    "definition": "Assess your own work against specific criteria and identify what you could improve.",
    "exampleBg": "Проверяваш дали всяко твърдение в плана има източник и отбелязваш кои още не можеш да защитиш.",
    "example": "You check whether each claim in the plan has a source and mark the ones you cannot yet defend."
  },
  "Feedback-based Revision": {
    "termBg": "Редакция след обратна връзка",
    "definitionBg": "Променяш конкретна част от работата, защото обратната връзка е показала проблем, и проверяваш дали промяната помага.",
    "definition": "Revise a specific part of the work because feedback exposed a problem, then check whether the change helps.",
    "exampleBg": "Двама души не откриват условията за връщане. Местиш връзката по-нависоко и повтаряш задачата с друг човек.",
    "example": "Two people cannot find the return policy. You move the link higher and repeat the task with someone else."
  },
  "Presentation Evidence": {
    "termBg": "Доказателства в представянето",
    "definitionBg": "Проверими наблюдения, числа или образци, с които подкрепяш твърденията си пред аудиторията.",
    "definition": "Verifiable observations, figures or samples that support what you say to an audience.",
    "exampleBg": "Показваш снимка на прототипа и резултат от шест проби, вместо единствено красив макет.",
    "example": "You show a prototype image and the results of six trials rather than just a polished mock-up."
  },
  "Risk and Constraint": {
    "termBg": "Риск и ограничение",
    "definitionBg": "Рискът е нещо несигурно, което може да попречи. Ограничението е граница, която вече знаеш, че трябва да спазиш.",
    "definition": "A risk is an uncertainty that could get in the way. A constraint is a known limit you must work within.",
    "exampleBg": "Разполагам с две седмици: ограничение. Възможно е доставчикът да закъснее: риск.",
    "example": "I have two weeks: a constraint. The supplier might deliver late: a risk."
  },
  "Strategy Fit": {
    "termBg": "Съответствие със стратегията",
    "definitionBg": "Доколко едно действие помага на избраната цел, пасва на аудиторията и е изпълнимо с наличните ресурси.",
    "definition": "How well an action supports the chosen goal, fits the audience and can be delivered with available resources.",
    "exampleBg": "Ако искаме местни резервации, не влагаме основното време в публикации с широк, но неподходящ обхват.",
    "example": "If the goal is local bookings, we do not put most of our time into broad but irrelevant reach."
  },
  "Final Project": {
    "termBg": "Финален проект",
    "definitionBg": "Завършена задача, в която прилагаш наученото в едно решение и показваш на какво стъпват изборите ти.",
    "definition": "A culminating task that combines what you learned into one solution and shows the reasoning behind your choices.",
    "exampleBg": "Предаваш маркетингов план, чернови и отчет кое си променил след обратна връзка.",
    "example": "You hand in a marketing plan, drafts and a note on what changed after feedback."
  },
  "Category": {
    "termBg": "Пазарна категория",
    "definitionBg": "Групата предложения, към която клиентът отнася продукта ти, когато го сравнява с алтернативи.",
    "definition": "The group of offers customers place your product in when comparing it with alternatives.",
    "exampleBg": "Клиентът сравнява абонамента за готов обяд с близките кухни и доставките, не с хранителни магазини изобщо.",
    "example": "A customer compares a lunch subscription with nearby kitchens and delivery services, not every grocery store."
  },
  "Keyword": {
    "termBg": "Ключова дума или фраза",
    "definitionBg": "Дума или израз, по който групираш тема или подходящи търсения. Точният въпрос на човека е заявка за търсене.",
    "definition": "A word or phrase used to group a topic or relevant searches. The person’s exact wording is a search query.",
    "exampleBg": "„Велосервиз“ е ключова дума; „има ли велосервиз до гарата“ е конкретна заявка.",
    "example": "“Bike repair” is a keyword; “is there a bike shop by the station” is a specific query."
  },
  "Editorial Calendar": {
    "termBg": "Календар на съдържанието",
    "definitionBg": "График за това какво ще публикуваш, къде, кога и кой отговаря за подготовката.",
    "definition": "A schedule of what will be published, where, when and who is responsible for making it.",
    "exampleBg": "Във вторник публикуваме ръководство, а в петък изпращаме типични въпроси в бюлетина.",
    "example": "We publish a guide on Tuesday and email common questions in Friday’s newsletter."
  },
  "Distribution": {
    "termBg": "Разпространение",
    "definitionBg": "Начинът, по който съдържанието или офертата стигат до хората. Не приключва с качването на файл или публикуването.",
    "definition": "How content or an offer reaches people. It does not stop at uploading or publishing it.",
    "exampleBg": "Пращаме полезното ръководство в бюлетина и го слагаме на страницата, където клиентите задават този въпрос.",
    "example": "We share the guide in the newsletter and link to it from the page where customers ask that question."
  },
  "Bullseye": {
    "termBg": "Метод „Мишена“ за избор на канали",
    "definitionBg": "Подреждаш възможните канали, пробваш няколко с малък бюджет и влагаш повече там, където виждаш най-добър резултат за конкретната цел.",
    "definition": "List potential acquisition channels, test a few cheaply and invest more where the results best serve your objective.",
    "exampleBg": "За първите десет поръчки тестваш препоръки, местна група и директни разговори с офиси. Сравняваш поръчките, не гледанията.",
    "example": "To get your first ten orders, test referrals, a neighbourhood group and direct outreach to offices. Compare orders, not views."
  },
  "Revenue Model": {
    "termBg": "Модел на приходите",
    "definitionBg": "Описва кой плаща, за какво и кога. Един бизнес може да има повече от един източник на приходи.",
    "definition": "Describes who pays, what they pay for and when. A business can have more than one source of revenue.",
    "exampleBg": "Организаторите плащат месечен абонамент, а при всяка продажба на билет има и такса.",
    "example": "Organisers pay a monthly subscription, and each ticket sale also carries a fee."
  },
  "Gross Margin": {
    "termBg": "Брутен марж",
    "definitionBg": "Делът от приходите, който остава след разходите за продадените стоки или услуги. Не е крайната печалба след всички разходи.",
    "definition": "The share of revenue left after the cost of goods or services sold. It is not profit after all expenses.",
    "exampleBg": "При 100 лв. приход и 60 лв. себестойност брутният марж е 40%.",
    "example": "On €100 in revenue and €60 cost of sales, gross margin is 40%."
  },
  "Pricing Strategy": {
    "termBg": "Стратегия за ценообразуване",
    "definitionBg": "Решението как определяш цените според разходите, стойността за клиента, алтернативите и целта на бизнеса.",
    "definition": "How you set prices based on costs, customer value, alternatives and business goals.",
    "exampleBg": "Предлагаш еднократна покупка за рядка нужда и абонамент за редовни доставки. Тестваш отклика отделно.",
    "example": "Offer a one-off purchase for an occasional need and a subscription for regular deliveries. Test each offer separately."
  },
  "Willingness to Pay": {
    "termBg": "Готовност за плащане",
    "definitionBg": "Най-високата цена, която човек е склонен да плати за конкретно предложение при конкретни условия.",
    "definition": "The highest price someone is willing to pay for a specific offer under stated conditions.",
    "exampleBg": "Клиент казва, че би платил 30 лв., но не поръчва при ясна оферта за 25 лв. Думите и поведението са различни сигнали.",
    "example": "A customer says they would pay €30 but does not buy at a clear €25 offer. Stated intent and behaviour tell you different things."
  },
  "Value-Based Pricing": {
    "termBg": "Ценообразуване според стойността за клиента",
    "definitionBg": "При определяне на цена гледаш каква полза получава клиентът и какво би платил за нея, а не само колко ти струва изпълнението.",
    "definition": "Pricing based on customer value and willingness to pay, not simply on what the offer costs to deliver.",
    "exampleBg": "Услуга спестява пет часа обработка месечно. Питаш клиента колко струва това време и сравняваш с алтернативите.",
    "example": "A service saves five hours of admin a month. Ask what that time is worth and compare the alternatives."
  },
  "Price Elasticity": {
    "termBg": "Ценова еластичност на търсенето",
    "definitionBg": "Показва с колко процента се променя търсеното количество при промяна на цената с 1%, при равни други условия.",
    "definition": "The percentage change in quantity demanded for a 1% change in price, all else being equal.",
    "exampleBg": "Ако малък ръст на цената води до по-голям процентен спад на поръчките, търсенето е чувствително към цената.",
    "example": "If a small price increase causes a larger percentage drop in orders, demand is price-sensitive."
  },
  "Van Westendorp": {
    "termBg": "Ценови метод на Ван Вестендорп",
    "definitionBg": "Анкета с четири въпроса: кога цената е подозрително ниска, изгодна, висока, но приемлива, и прекалено висока. Показва нагласи, не гарантирани покупки.",
    "definition": "A survey asking at what price an offer seems too cheap, a bargain, expensive but acceptable and too expensive. It measures perceptions, not guaranteed purchases.",
    "exampleBg": "Питаш бъдещи клиенти за четирите прага и после тестваш една конкретна цена при реална оферта.",
    "example": "Ask prospective customers for all four price thresholds, then test one concrete price with an actual offer."
  },
  "Founding Team": {
    "termBg": "Основателски екип",
    "definitionBg": "Хората, които започват проекта и поемат първите отговорности за посоката, изпълнението и риска.",
    "definition": "The people who start a venture and take initial responsibility for its direction, delivery and risk.",
    "exampleBg": "Двама започват услуга: единият проучва клиентите, другият организира изпълнението, а цената решават заедно.",
    "example": "Two people start a service. One researches customers, one organises delivery, and both decide on pricing."
  },
  "Role Clarity": {
    "termBg": "Ясни роли",
    "definitionBg": "Всеки знае за кой резултат отговаря, какви решения може да взема и кога трябва да включи друг човек.",
    "definition": "Everyone knows what outcome they own, what they can decide and when to involve someone else.",
    "exampleBg": "Мира води интервютата. Иво преглежда наблюденията. Решението какво да тестват е общо.",
    "example": "Mira leads interviews. Ivo reviews the observations. They decide together what to test."
  },
  "Delegation": {
    "termBg": "Делегиране",
    "definitionBg": "Възлагаш резултат и даваш нужните правомощия, ресурси и срок. Уточняваш как ще разберете, че е готово.",
    "definition": "Assign an outcome along with the authority, resources and deadline to deliver it. Agree what completion looks like.",
    "exampleBg": "Възлагаш на колега да сравни три доставчика по цена, срок и връщане до петък, без да избира вместо екипа.",
    "example": "Ask a colleague to compare three suppliers by Friday on price, timing and returns, without making the final choice for the team."
  },
  "Organizational Structure": {
    "termBg": "Организационна структура",
    "definitionBg": "Показва как са разпределени работата, отговорностите и решенията в организацията.",
    "definition": "Shows how work, responsibilities and decisions are arranged in an organisation.",
    "exampleBg": "Продажбите приемат поръчката, операциите я изпълняват, а един човек решава спорните заявки между екипите.",
    "example": "Sales takes the order, operations fulfils it, and one person resolves disputes between the teams."
  },
  "Talent Acquisition": {
    "termBg": "Намиране и привличане на хора",
    "definitionBg": "Планираш от какви умения се нуждае организацията, намираш кандидати и проверяваш дали отговарят на реалната работа.",
    "definition": "Planning the skills an organisation needs, attracting candidates and assessing them against the real work.",
    "exampleBg": "Преди да обявиш позиция, описваш кои заявки ще обработва човекът и даваш кратка задача по реалистичен пример.",
    "example": "Before posting the job, describe the requests the hire will handle and use a short realistic work sample."
  },
  "Standard Operating Procedure": {
    "termBg": "Стандартна процедура за работа",
    "definitionBg": "Кратки инструкции за повтаряща се работа: кой прави всяка стъпка, какво проверява и какво прави при отклонение.",
    "definition": "Written steps for repeatable work: who does each step, what they check and what to do when something goes wrong.",
    "exampleBg": "Преди изпращане колега сравнява етикета с поръчката и отделя пратката, ако адресът не съвпада.",
    "example": "Before shipping, a teammate compares the label with the order and sets it aside if the address does not match."
  },
  "Process Optimization": {
    "termBg": "Оптимизиране на процес",
    "definitionBg": "Променяш процес, за да постигнеш измеримо подобрение, без да влошиш нещо важно за клиента или екипа.",
    "definition": "Changing a process to improve a measured outcome without damaging something important to customers or staff.",
    "exampleBg": "Махаш повторното въвеждане на адреса. Сравняваш време за поръчка и грешки преди и след промяната.",
    "example": "Remove duplicate address entry and compare order processing time and errors before and after the change."
  },
  "Quality Control": {
    "termBg": "Контрол на качеството",
    "definitionBg": "Проверяваш резултата спрямо предварително зададен стандарт и спираш или коригираш отклоненията.",
    "definition": "Checking output against an agreed standard and stopping or correcting deviations.",
    "exampleBg": "Преди изпращане сравняваш списъка с реалното съдържание на всяка кутия.",
    "example": "Before shipment, check each box against its packing list."
  },
  "Scalability": {
    "termBg": "Възможност за разрастване",
    "definitionBg": "Способността даден процес или бизнес да поеме повече работа, без разходът или сложността да растат в същата степен и без да пада качеството.",
    "definition": "The ability to handle more demand without costs or complexity rising in step or quality falling.",
    "exampleBg": "С обща система за график двама души обслужват 60 вместо 30 резервации, при същия процент грешки.",
    "example": "A shared scheduling system lets two people handle 60 bookings instead of 30 with the same error rate."
  },
  "Bottleneck": {
    "termBg": "Тясно място в процеса",
    "definitionBg": "Стъпката, чийто капацитет в момента ограничава колко работа може да приключи целият процес.",
    "definition": "The step whose current capacity limits the throughput of the whole process.",
    "exampleBg": "Кухнята прави 12 поръчки на час, а опаковането обработва 8. Опаковането определя колко поръчки тръгват.",
    "example": "The kitchen makes 12 orders an hour and packing handles eight. Packing limits how many orders go out."
  },
  "Continuous Improvement": {
    "termBg": "Непрекъснато подобрение",
    "definitionBg": "Редовно наблюдаваш работата, проверяваш една малка промяна и запазваш това, което действително помага.",
    "definition": "Regularly observe work, test a small change and keep the changes that actually help.",
    "exampleBg": "Всяка седмица екипът избира една причина за бавни поръчки и измерва резултата след поправката.",
    "example": "Each week the team picks one cause of slow orders and measures the result after addressing it."
  },
  "Implementation": {
    "termBg": "Внедряване",
    "definitionBg": "Превръщаш решение или план в реална работа. Уточняваш отговорности, проверяваш дали хората го ползват и поправяш проблемите след старта.",
    "definition": "Putting a decision or plan into use, assigning responsibilities, checking adoption and fixing problems after launch.",
    "exampleBg": "Пускаш новата форма за една група, обучаваш екипа и следиш дали старите заявки вече минават през нея.",
    "example": "Roll out the form to one group, train the team and check whether existing requests now go through it."
  },
  "Change Management": {
    "termBg": "Управление на промяната",
    "definitionBg": "Подготвяш и подкрепяш хората да преминат към нов начин на работа. Проверяваш приемането, не само дали инструментът е пуснат.",
    "definition": "Preparing and supporting people to adopt a different way of working. Check adoption, not just whether the tool launched.",
    "exampleBg": "Нова система е инсталирана, но екипът продължава да си праща таблици. Откриваш защо и пробваш с една работна група.",
    "example": "A new system is installed, but staff still email spreadsheets. Find out why and pilot the change with one team."
  },
  "Iron Triangle": {
    "termBg": "Триъгълник на проекта",
    "definitionBg": "Обхватът, срокът и разходът си влияят. При промяна в едното обикновено трябва да преразгледаш другите, за да не пострада резултатът.",
    "definition": "Project scope, time and cost are linked. When one changes, review the others to protect the outcome.",
    "exampleBg": "Искат още две функции до същия петък. Екипът уточнява какво ще отпадне или какъв допълнителен ресурс е нужен.",
    "example": "Two more features are requested for the same Friday. Agree what to drop or what extra resources are needed."
  },
  "Scope Creep": {
    "termBg": "Неконтролирано разширяване на обхвата",
    "definitionBg": "Към проекта постепенно се добавят задачи без решение за срок, разход или отговорност. Това не е същото като одобрена промяна.",
    "definition": "Work gradually expands without a decision on timing, cost or ownership. This is different from an agreed change.",
    "exampleBg": "Всеки разговор добавя екран към прототипа, но никой не проверява дали той е нужен за основния тест.",
    "example": "Each conversation adds another screen to the prototype, but nobody asks whether the main test needs it."
  },
  "Sprint": {
    "termBg": "Спринт",
    "definitionBg": "Кратък период с определена продължителност, в който екипът работи по ясна цел и накрая проверява получения резултат.",
    "definition": "A short period of fixed length in which a team works towards a clear goal and reviews the result.",
    "exampleBg": "За една седмица екипът прави и пробва форма за резервации, вместо да започва цялото приложение.",
    "example": "The team spends one week building and testing a booking form instead of starting the whole app."
  },
  "Kanban": {
    "termBg": "Канбан",
    "definitionBg": "Управляваш потока на работата, като виждаш задачите по етапи, ограничаваш започнатото и следиш къде се натрупва.",
    "definition": "Manage workflow by visualising work, limiting work in progress and watching where tasks pile up.",
    "exampleBg": "Ако по две задачи са в „Проверка“, не започваш трета, преди да приключите поне една.",
    "example": "If two tasks are already in review, do not start a third until at least one is finished."
  },
  "Supply Chain": {
    "termBg": "Верига за доставки",
    "definitionBg": "Участниците и стъпките, чрез които продуктът или услугата стигат от източника до клиента, включително важните зависимости помежду им.",
    "definition": "The participants and steps that move a product or service from its source to the customer, including key dependencies.",
    "exampleBg": "За закуска в офис веригата включва доставчик на продукти, кухня, опаковане и доставка.",
    "example": "An office breakfast supply chain includes an ingredient supplier, kitchen, packing and delivery."
  },
  "Logistics": {
    "termBg": "Логистика",
    "definitionBg": "Организираш придвижването, съхранението и предаването на стоки така, че да стигнат навреме, на правилното място и в добро състояние.",
    "definition": "Planning how goods move, are stored and are handed over so they arrive on time, in the right place and in good condition.",
    "exampleBg": "Групираш доставките по квартали, но проверяваш дали храната ще остане в подходяща температура.",
    "example": "Group deliveries by neighbourhood while making sure food stays at the required temperature."
  },
  "Inventory Management": {
    "termBg": "Управление на наличностите",
    "definitionBg": "Следиш какво имаш, кога да поръчаш и колко да държиш, за да покриеш търсенето, без да трупаш излишък.",
    "definition": "Tracking stock and deciding when and how much to reorder so demand is covered without unnecessary surplus.",
    "exampleBg": "Ако обичайно продаваш по пет бройки дневно и доставката идва след три дни, планираш и резерв за отклонения.",
    "example": "If you normally sell five units a day and delivery takes three days, plan a buffer for variation too."
  },
  "Just-in-Time": {
    "termBg": "Доставка точно навреме",
    "definitionBg": "Материалите пристигат близо до момента на употреба, което намалява запасите. Подходът разчита на надеждни срокове и доставки.",
    "definition": "Materials arrive close to when they are needed, reducing inventory. The approach relies on dependable lead times and supply.",
    "exampleBg": "Поръчваш пресни продукти за следващия ден според записаните заявки. Проверяваш какво става при закъснение.",
    "example": "Order fresh ingredients for the next day based on confirmed orders, and plan for a late delivery."
  },
  "Fulfillment": {
    "termBg": "Изпълнение на поръчки",
    "definitionBg": "Работата след приемане на поръчката, за да получи клиентът обещаното: подготовка, проверка, изпращане и потвърждение.",
    "definition": "The work after an order is accepted to get the promised item or service to the customer: prepare, check, dispatch and confirm.",
    "exampleBg": "След заявка за комплект го сглобяваш, сверяваш съдържанието и изпращаш информация за доставката.",
    "example": "After receiving an order for a kit, assemble it, check the contents and send the delivery information."
  },
  "1:1": {
    "termBg": "Индивидуална среща",
    "definitionBg": "Редовен разговор между двама души за работа, трудности, обратна връзка и конкретни следващи действия.",
    "definition": "A regular conversation between two people about work, obstacles, feedback and specific next steps.",
    "exampleBg": "Вместо само да питаш „Как върви?“, обсъждате една пречка и записвате кой какво поема до следващата среща.",
    "example": "Instead of just asking how things are going, discuss one obstacle and agree who will do what before the next meeting."
  },
  "Psychological Safety": {
    "termBg": "Психологическа безопасност",
    "definitionBg": "Усещане в екипа, че можеш да зададеш въпрос, да признаеш грешка или да изразиш несъгласие, без да се страхуваш от унижение или наказание за самото говорене.",
    "definition": "A shared sense that people can ask questions, admit mistakes or disagree without fear of humiliation or punishment for speaking up.",
    "exampleBg": "Колега съобщава, че цифрите не съвпадат. Екипът проверява проблема, вместо да го обвинява, че е забавил срещата.",
    "example": "A teammate points out that the numbers do not add up. The team investigates rather than blaming them for slowing down the meeting."
  },
  "RACI": {
    "termBg": "Матрица на отговорностите RACI",
    "definitionBg": "За всяка задача отбелязваш кой я изпълнява, кой носи крайната отговорност, кого питаш и кого информираш.",
    "definition": "For each task, identify who does the work, who is accountable, who is consulted and who is informed.",
    "exampleBg": "Дани подготвя теста, Мира одобрява, човек от поддръжката дава мнение, а екипът получава резултата.",
    "example": "Dani prepares the test, Mira approves it, support is consulted and the team is informed of the result."
  }
};
