type Pair = readonly [bg: string, en: string];
type QuizCopy = readonly [question: Pair, correct: Pair, distractorA: Pair, distractorB: Pair];
export const CORE_QUIZ_COPY: Record<string, QuizCopy> = {
  pb1: [
    ['Клиентите не намират свободни фотографи, а фотографите не получават заявки. Кой първи тест има смисъл?', 'Customers cannot find available photographers, and photographers get no enquiries. What is a useful first test?'],
    ['Осигуряваш няколко свободни часа в един район и каниш клиенти точно там.', 'List a few bookable slots in one area and invite customers there.'],
    ['Рекламираш в целия град, преди да има свободни часове.', 'Advertise across the city before any slots are available.'],
    ['Сменяш логото и броиш новите регистрации.', 'Change the logo and count new sign-ups.'],
  ],
  pb2: [
    ['При резервация за 120 лв. и 10% комисиона какъв приход отчита платформата от комисионата?', 'On a €120 booking with a 10% commission, how much commission revenue does the platform record?'],
    ['12 лв. преди собствените си разходи.', '€12 before its own costs.'],
    ['120 лв., защото сумата минава през сайта.', '€120 because the payment goes through the site.'],
    ['108 лв., защото толкова остава след комисионата.', '€108 because that remains after the commission.'],
  ],
  cac1: [
    ['Реклама за 300 лв. носи 50 заявки и 10 нови платили клиенти. Какъв е разходът за клиент само от рекламата?', 'A €300 ad produces 50 enquiries and 10 new paying customers. What was the ad cost per new customer?'],
    ['30 лв.', '€30.'], ['6 лв.', '€6.'], ['300 лв.', '€300.'],
  ],
  cac2: [
    ['След изпълнение на поръчката остават 22 лв. преди привличането. CAC е 30 лв. Какво знаеш за първата продажба?', 'After fulfilment, €22 remains before acquisition. CAC is €30. What do you know about the first sale?'],
    ['Тя не покрива привличането; не знаеш още дали повторните покупки ще помогнат.', 'It does not cover acquisition; you do not yet know whether repeat purchases will help.'],
    ['Остава печалба, защото клиентът е платил.', 'It is profitable because the customer paid.'],
    ['CAC няма значение, щом има приход.', 'CAC does not matter as long as there is revenue.'],
  ],
  cac3: [
    ['Платените реклами струват 240 лв. Органичният канал няма такса, но изисква 12 часа работа. Как ще ги сравниш?', 'Paid ads cost €240. The organic channel has no fee but takes 12 hours of work. How would you compare them?'],
    ['Включваш сравним разход за труд и броиш новите клиенти от всеки канал.', 'Include comparable labour costs and count new customers from each channel.'],
    ['Органичният канал винаги печели, защото няма фактура за реклама.', 'Organic always wins because there is no ad invoice.'],
    ['Сравняваш само гледанията.', 'Compare views only.'],
  ],
  pmf1: [
    ['Кой сигнал е по-силен за инструмент с ежеседмична употреба?', 'Which signal is stronger for a tool intended for weekly use?'],
    ['Хора с един и същи проблем се връщат, за да го решат.', 'People with the same problem come back to solve it.'],
    ['Хората харесват демонстрацията.', 'People like the demo.'],
    ['Екипът е добавил десет функции.', 'The team added ten features.'],
  ],
  pmf2: [
    ['Имаш услуга за еднократно събитие. Кое измерване е по-смислено от седмичното връщане?', 'You offer a service for a one-off event. Which metric is more useful than weekly returns?'],
    ['Колко от клиентите довършват покупката при обявената цена.', 'How many customers complete a purchase at the stated price.'],
    ['Колко пъти екипът си отваря сайта.', 'How often the team opens its own site.'],
    ['Общият брой снимки в сайта.', 'The total number of photos on the site.'],
  ],
  pmf3: [
    ['От осем пробвали четирима ползват една функция всяка седмица. Каква е разумната следваща проверка?', 'Four of eight trial users use one feature each week. What is a reasonable next check?'],
    ['Разбираш какво решават с нея и тестваш същата нужда с още хора от групата.', 'Find out what it helps them do and test the same need with more people in that group.'],
    ['Приемаш, че всички потенциални клиенти са готови да платят.', 'Assume every potential customer is ready to pay.'],
    ['Веднага увеличаваш рекламния бюджет.', 'Immediately increase the advertising budget.'],
  ],
  de1: [
    ['Кое показва екосистема, а не само сбор от екрани?', 'What demonstrates an ecosystem rather than just a collection of screens?'],
    ['Календар, плащане и доставчик работят заедно, за да се потвърди резервация.', 'Calendar, payment and provider work together to confirm a booking.'],
    ['Сайтът има меню с три страници.', 'The site has a three-page menu.'],
    ['Компанията използва три цвята.', 'The company uses three colours.'],
  ],
  de2: [
    ['Външната услуга за плащане спира. Кое е полезно решение?', 'The external payment service goes down. What is a useful response?'],
    ['Показваш статуса честно и предлагаш проверен резервен вариант, без двойно таксуване.', 'Show the true status and offer a tested fallback without charging twice.'],
    ['Потвърждаваш всички поръчки като платени.', 'Confirm all orders as paid.'],
    ['Оставяш клиента да опитва отново, без да знае какво става.', 'Let customers retry without telling them what is happening.'],
  ],
  mf1: [
    ['60 души започват поръчка, 12 плащат. Какво показва конверсията от 20%?', '60 people start checkout and 12 pay. What does 20% conversion tell you?'],
    ['Делът на платилите сред започналите. Причината другите да се откажат не е ясна.', 'The share of starters who paid. It does not explain why the others left.'],
    ['Рекламата е причината за всички откази.', 'Ads caused everyone else to leave.'],
    ['20% от всички посетители на сайта са платили.', '20% of all site visitors paid.'],
  ],
  mf2: [
    ['Кое послание назовава клиент и конкретна полза?', 'Which message names a customer and a specific benefit?'],
    ['Доставка на закуска за малък офис преди първата среща.', 'Breakfast delivered to your small office before the first meeting.'],
    ['Най-съвременното решение за всички.', 'The most modern solution for everyone.'],
    ['Иновативно преживяване без граници.', 'An innovative experience with no limits.'],
  ],
  mf3: [
    ['Какво е разумно първо измерване при тест с офис мениджъри?', 'What is a useful first measure in a test with office managers?'],
    ['Колко от разговарялите правят пробна поръчка при ясни условия.', 'How many people you speak with place a trial order on clear terms.'],
    ['Общият брой импресии на снимката.', 'The total impressions on the photo.'],
    ['Броят на шрифтовете в менюто.', 'The number of fonts on the menu.'],
  ],
  pr1: [
    ['Цена 30 лв., променлив разход 18 лв. Колко остават за постоянни разходи и евентуална печалба?', 'Price €30, variable cost €18. How much is left to cover fixed costs and potential profit?'],
    ['12 лв.', '€12.'], ['18 лв.', '€18.'], ['30 лв.', '€30.'],
  ],
  pr2: [
    ['Кога абонаментът е подходящ за проверка?', 'When is a subscription worth testing?'],
    ['Клиентът получава повтаряща се полза и има причина да остане.', 'Customers get recurring value and have a reason to stay.'],
    ['Услугата е еднократна и приключва още първия ден.', 'The service is one-off and ends on the first day.'],
    ['Екипът иска предвидим приход, независимо от ползата.', 'The team wants predictable revenue regardless of customer value.'],
  ],
  pr3: [
    ['След отстъпка остават 6 лв. на поръчка. Колко поръчки покриват 120 лв. постоянен разход?', 'After a discount, €6 remains per order. How many orders cover €120 in fixed costs?'],
    ['20', '20'], ['10', '10'], ['6', '6'],
  ],
  tr1: [
    ['Кой е най-ясният начин да разпределите интервютата?', 'What is the clearest way to assign interviews?'],
    ['Назовавате кой събира фактите, какво предава и кога обсъждате решението.', 'Name who gathers evidence, what they deliver and when you discuss the decision.'],
    ['Всички са отговорни за всичко.', 'Everyone is responsible for everything.'],
    ['Човекът, който презентира, решава еднолично.', 'The person who presents decides alone.'],
  ],
  tr2: [
    ['Един човек отговаря и за интервютата, и за първата версия. Какво е важно?', 'One person owns both interviews and the first version. What matters?'],
    ['Да са ясни двата резултата, сроковете и кого може да включи.', 'Make both deliverables, their deadlines and who can help clear.'],
    ['Да има две различни длъжности на визитката.', 'Give them two different titles on a business card.'],
    ['Да не споделя наученото, докато първата версия не е готова.', 'Do not share what they learn until the first version is ready.'],
  ],
  tr3: [
    ['Двама души не са съгласни защо клиентите се отказват. Как ще решите?', 'Two teammates disagree about why customers leave. What should the team do?'],
    ['Описвате какво наблюдение би подкрепило всяка причина и определяте кой ще го събере.', 'Agree what evidence would support each cause and assign someone to collect it.'],
    ['Приемате мнението на човека с най-много стаж.', 'Take the view of the person with the most experience.'],
    ['Въвеждате и двете предложени промени наведнъж и обявявате коя е помогнала.', 'Make both changes at once and announce which one worked.'],
  ],
  op1: [
    ['Кухнята прави 12 поръчки на час, опаковането обработва 8. Къде е ограничението?', 'The kitchen makes 12 orders per hour and packing handles eight. Where is the constraint?'],
    ['В опаковането.', 'In packing.'], ['В кухнята.', 'In the kitchen.'], ['Няма ограничение.', 'There is no constraint.'],
  ],
  op2: [
    ['Как ще провериш, че новото опаковане помага на клиента?', 'How would you check whether the new packing process helps customers?'],
    ['Сравняваш времето до предаване и грешките преди и след промяната.', 'Compare time to delivery and errors before and after the change.'],
    ['Измерваш само броя подготвени етикети.', 'Count only the labels printed.'],
    ['Питаш само кой от екипа харесва промяната.', 'Only ask the team who likes the change.'],
  ],
  op3: [
    ['Коя промяна намалява работа, без да маха нещо важно за клиента?', 'Which change reduces work without removing something customers need?'],
    ['Копираш автоматично вече проверения номер на поръчката, вместо да го въвеждаш повторно.', 'Transfer the already verified order number instead of typing it again.'],
    ['Спираш да проверяваш алергените.', 'Stop checking allergens.'],
    ['Удвояваш броя поръчки на опашката.', 'Double the orders waiting in the queue.'],
  ],
  sc1: [
    ['Две оферти имат една и съща цена за брой. Кое още има значение?', 'Two quotes have the same unit price. What else matters?'],
    ['Срок, минимална поръчка, транспорт и дефекти.', 'Lead time, minimum order, shipping and defects.'],
    ['Само дизайнът на офертата.', 'Only the design of the quote.'],
    ['Само азбучният ред на доставчиците.', 'Only the suppliers’ alphabetical order.'],
  ],
  sc2: [
    ['Само един партньор осигурява ключовата част. Кое прави риска ясен?', 'Only one partner supplies a critical part. What makes the risk concrete?'],
    ['Ако закъснее след изчерпване на наличността, не можеш да изпълниш обещаните поръчки.', 'If delivery slips past your remaining stock, you cannot fulfil promised orders.'],
    ['Има списък на още фирми, без да знаеш какво предлагат.', 'There is a list of other firms, but you do not know what they offer.'],
    ['Екипът им изглежда уверен.', 'Their team looks confident.'],
  ],
  sc3: [
    ['Имаш запас за три дни, а забавянето може да е пет. Какво ще сравниш?', 'You have three days of stock, and a delay could last five. What would you compare?'],
    ['Разхода за резервен вариант с риска от неизпълнени поръчки.', 'The cost of a fallback against the risk of unfulfilled orders.'],
    ['Само цената на първата оферта.', 'Only the original quote.'],
    ['Колко последователи имат доставчиците.', 'How many followers the suppliers have.'],
  ],
};
