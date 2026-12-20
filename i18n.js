// ONETAP — лёгкий переключатель языков без зависимостей.
// Ключи — исходные русские строки, значения — ky (кириллица) и en.
(function () {
  'use strict';

  var DICT = {
    'Матовая поверхность и светлый логотип ONETAP.': { ky: 'Жылтырабаган бет жана ачык түстөгү ONETAP логотиби.', en: 'Matte surface with a light ONETAP logo.' },
    'Светлая поверхность и тёмный логотип.': { ky: 'Ачык бет жана кара түстөгү логотип.', en: 'Light surface with a dark logo.' },
    'Индивидуальная печать и NFC-чип внутри.': { ky: 'Жеке басма жана ичиндеги NFC-чип.', en: 'Custom printing and an embedded NFC chip.' },
    // Шапка и навигация
    'Карточка': { ky: 'Карточка', en: 'Card' },
    'Как работает': { ky: 'Кантип иштейт', en: 'How it works' },
    'Каталог': { ky: 'Каталог', en: 'Catalog' },
    'Конструктор': { ky: 'Конструктор', en: 'Designer' },
    'Вопросы': { ky: 'Суроолор', en: 'FAQ' },
    'Заказать →': { ky: 'Заказ берүү →', en: 'Order →' },
    'NFC-визитки ONETAP': { ky: 'ONETAP NFC-визиттиктери', en: 'ONETAP NFC business cards' },
    'Язык': { ky: 'Тил', en: 'Language' },

    // Hero
    'Ваши контакты.': { ky: 'Сиздин байланыш.', en: 'Your contacts.' },
    'Ваши': { ky: 'Сиздин', en: 'Your' },
    'контакты.': { ky: 'байланыш.', en: 'contacts.' },
    'Одно': { ky: 'Бир', en: 'One' },
    'касание.': { ky: 'тийүү.', en: 'tap.' },
    'Поднесите смартфон к карточке — и на экране откроются ваши контакты, соцсети и сайт. Без приложений и ручного ввода номера.': {
      ky: 'Смартфонуңузду картка жакын алып барсаңыз, байланыштарыңыз, социалдык тармактарыңыз жана сайтыңыз экранда ачылат. Колдонмо керек эмес, номерди кол менен териштин да кереги жок.',
      en: 'Hold your phone near the card and your contacts, socials and website open on screen. No apps, no manual number entry.'
    },
    'Выбрать карточку': { ky: 'Карточканы тандоо', en: 'Choose a card' },
    'Как это работает': { ky: 'Кантип иштейт', en: 'How it works' },
    'Без приложений': { ky: 'Колдонмосуз', en: 'No apps' },
    'iPhone и Android': { ky: 'iPhone жана Android', en: 'iPhone and Android' },
    'Изготовление 2–5 дней': { ky: 'Жасоо 2–5 күн', en: 'Made in 2–5 days' },
    'Больше, чем просто контакт': { ky: 'Жөн гана байланыштан да көп', en: 'More than just a contact' },
    '↻ Переверните карточку': { ky: '↻ Карточканы оодарыңыз', en: '↻ Flip the card' },
    'или потяните её': { ky: 'же аны тартыңыз', en: 'or drag it' },
    'Листайте вниз': { ky: 'Ылдый жылдырыңыз', en: 'Scroll down' },
    'ВИЗИТКИ': { ky: 'ВИЗИТТИКТЕР', en: 'CARDS' },

    // Карточка
    'Визитка,': { ky: 'Визиттик,', en: 'A card' },
    'которую запоминают': { ky: 'эсте калат', en: 'people remember' },
    'Формат банковской карты, минималистичный дизайн и NFC-чип внутри. Её не выбрасывают после встречи — её показывают друзьям.': {
      ky: 'Банк картасынын форматы, минималисттик дизайн жана ичинде NFC чип. Аны жолугушуудан кийин ташташпайт — досторуна көрсөтүшөт.',
      en: 'Bank-card format, minimalist design and an NFC chip inside. People don’t throw it away after a meeting — they show it to friends.'
    },
    'Лицевая сторона': { ky: 'Алдыңкы тарабы', en: 'Front side' },
    'Логотип ONETAP и знак касания.': { ky: 'ONETAP логотипи жана тийүү белгиси.', en: 'ONETAP logo and the tap mark.' },
    'Обратная сторона': { ky: 'Арткы тарабы', en: 'Back side' },
    'Слоган «Больше, чем просто контакт».': { ky: '«Жөн гана байланыштан да көп» деген ураан.', en: 'The slogan “More than just a contact”.' },
    'NFC-чип внутри': { ky: 'Ичинде NFC чип', en: 'NFC chip inside' },
    'Ссылка на ваши контакты, соцсети или сайт.': { ky: 'Байланыштарыңызга, соцтармактарга же сайтка шилтеме.', en: 'A link to your contacts, socials or website.' },
    'Формат 85 × 54 мм': { ky: 'Формат 85 × 54 мм', en: '85 × 54 mm format' },
    'Помещается в кошелёк, картхолдер и чехол.': { ky: 'Капчыкка, картхолдерге жана телефон кабына батат.', en: 'Fits in a wallet, card holder or phone case.' },

    // Как работает
    'Четыре секунды': { ky: 'Төрт секунд', en: 'Four seconds' },
    'до нового контакта': { ky: 'жаңы байланышка чейин', en: 'to a new contact' },
    'Одно движение — и человек уже на вашей странице. Никаких кнопок «нажмите сюда».': {
      ky: 'Бир кыймыл — адам сиздин баракчаңызда. «Бул жерге басыңыз» деген баскычтар жок.',
      en: 'One motion — and the person is on your page. No “tap here” buttons.'
    },
    'Приложите карточку': { ky: 'Карточканы тийгизиңиз', en: 'Tap the card' },
    'Нурислам': { ky: 'Нурислам', en: 'Nurislam' },
    'Основатель · ONETAP': { ky: 'Негиздөөчү · ONETAP', en: 'Founder · ONETAP' },
    'Позвонить': { ky: 'Чакыруу', en: 'Call' },
    'Позвонить: +996 220 233 693': { ky: 'Чакыруу: +996 220 233 693', en: 'Call: +996 220 233 693' },
    'Контакт сохранён ✓': { ky: 'Байланыш сакталды ✓', en: 'Contact saved ✓' },
    'Вы вручаете карточку': { ky: 'Карточканы тапшырасыз', en: 'You hand over the card' },
    'Собеседник держит в руках вашу NFC-визитку.': { ky: 'Каршы тарап NFC-визиттикти колунда кармап турат.', en: 'The other person holds your NFC card.' },
    'Он подносит телефон': { ky: 'Ал телефонун жакын алып барат', en: 'They bring their phone closer' },
    'Достаточно коснуться карточки верхней частью смартфона.': { ky: 'Смартфондун үстүнкү бөлүгүн картка тийгизүү жетиштүү.', en: 'Just touch the top of the phone to the card.' },
    'Открывается страница': { ky: 'Баракча ачылат', en: 'The page opens' },
    'Без приложений: ссылка сразу появляется на экране.': { ky: 'Колдонмосуз: шилтеме дароо экранда пайда болот.', en: 'No apps: the link appears instantly.' },
    'Контакт сохранён': { ky: 'Байланыш сакталды', en: 'Contact saved' },
    'Позвонить, написать, перейти в соцсети или сохранить номер.': { ky: 'Чакырыңыз, жазыңыз, соцтармакка өтүңүз же номерди сактаңыз.', en: 'Call, message, open socials or save the number.' },
    'Работает на смартфонах с NFC: iPhone XS и новее, большинство Android. На Android NFC иногда нужно включить в настройках.': {
      ky: 'NFC бар смартфондордо иштейт: iPhone XS жана андан жаңыраак, көпчүлүк Android. Androidде NFC кээде жөндөөлөрдөн күйгүзүү керек.',
      en: 'Works on NFC-enabled phones: iPhone XS or newer and most Android devices. On Android you may need to enable NFC in settings.'
    },

    // Статистика
    'касание, чтобы передать контакты': { ky: 'тийүү — байланыштарды өткөрүү үчүн', en: 'tap to share your contacts' },
    'приложений нужно установить': { ky: 'колдонмо орнотуу керек эмес', en: 'apps to install' },
    'дней на изготовление': { ky: 'күн жасоого', en: 'days to make' },
    'касаний: одна карта вместо тиража бумажных визиток': { ky: 'тийүү: бир карта кагаз визиттиктердин ордуна', en: 'taps: one card instead of a stack of paper cards' },

    // Каталог
    'Выберите': { ky: 'Тандаңыз', en: 'Choose' },
    'свою карту': { ky: 'өз картаңызды', en: 'your card' },
    'Чёрная из матового пластика и чистая белая. Обе — с NFC-чипом внутри и вашей страницей-визиткой.': {
      ky: 'Мат пластиктен жасалган кара жана таза ак карта. Экөөндө тең NFC чип жана сиздин визит-баракчаңыз бар.',
      en: 'Matte black and clean white. Both with an NFC chip and your own contact page.'
    },
    'Изображения карточек — визуальные концепты. Готовое изделие может немного отличаться.': {
      ky: 'Карточкалардын сүрөттөрү — визуалдык концепт. Даяр буюм бир аз айырмаланышы мүмкүн.',
      en: 'Card images are visual concepts. The finished product may differ slightly.'
    },
    'Фото из каталога ONETAP. Индивидуальная печать и NFC-чип внутри.': {
      ky: 'ONETAP каталогунун сүрөтү. Жеке басма жана ичинде NFC чип.',
      en: 'A photo from the ONETAP catalog. Custom print and an NFC chip inside.'
    },
    'Чёрная карта': { ky: 'Кара карта', en: 'Black card' },
    'Белая карта': { ky: 'Ак карта', en: 'White card' },
    'Выбрать': { ky: 'Тандоо', en: 'Select' },
    'Модель выбрана': { ky: 'Модель тандалды', en: 'Model selected' },

    // Для кого
    'Для кого': { ky: 'Кимдер үчүн', en: 'Who it’s for' },
    'Там, где важно': { ky: 'Биринчи таасир', en: 'Where the first' },
    'первое впечатление': { ky: 'маанилүү болгон жерде', en: 'impression matters' },
    'Деловые встречи': { ky: 'Иш жолугушуулары', en: 'Business meetings' },
    'Партнёр получает все ваши контакты, пока вы пожимаете руку.': { ky: 'Кол алышып жатканда өнөктөш бардык байланыштарыңызды алат.', en: 'Your partner gets all your contacts while you shake hands.' },
    'Бизнес': { ky: 'Бизнес', en: 'Business' },
    'Мероприятия': { ky: 'Иш-чаралар', en: 'Events' },
    'На форумах и выставках не нужно носить пачку визиток.': { ky: 'Форумдарда жана көргөзмөлөрдө визиттиктердин топтомун алып жүрүүнүн кереги жок.', en: 'No need to carry a stack of cards at forums and exhibitions.' },
    'Events': { ky: 'Иш-чара', en: 'Events' },
    'Продажи': { ky: 'Сатуу', en: 'Sales' },
    'Риелторы, автодилеры, менеджеры: клиент сохраняет номер сразу.': { ky: 'Риелторлор, автосалондор, менеджерлер: кардар номерди дароо сактайт.', en: 'Realtors, car dealers, managers: clients save the number instantly.' },
    'Sales': { ky: 'Сатуу', en: 'Sales' },
    'Блогеры': { ky: 'Блогерлер', en: 'Creators' },
    'Одно касание — и человек уже на вашей странице в Instagram.': { ky: 'Бир тийүү — адам Instagramдагы баракчаңызда.', en: 'One tap — and the person is on your Instagram page.' },
    'Social': { ky: 'Соцтармак', en: 'Social' },

    // Конструктор
    'Соберите': { ky: 'Жасаңыз', en: 'Build' },
    'свою карточку': { ky: 'өз картаңызды', en: 'your card' },
    'Введите имя и должность, выберите цвет — и посмотрите, как будет выглядеть ваша карта.': {
      ky: 'Атыңызды жана кызматыңызды жазып, түстү тандаңыз — картаңыз кандай болорун көрүңүз.',
      en: 'Enter your name and role, pick a colour — and see how your card will look.'
    },
    'Имя на карточке': { ky: 'Картадагы ат', en: 'Name on card' },
    'Должность или компания': { ky: 'Кызмат же компания', en: 'Role or company' },
    'Цвет карточки': { ky: 'Картанын түсү', en: 'Card colour' },
    'Чёрная': { ky: 'Кара', en: 'Black' },
    'Белая': { ky: 'Ак', en: 'White' },
    'за карточку': { ky: 'карта үчүн', en: 'per card' },
    'Заказать с этим дизайном': { ky: 'Бул дизайн менен заказ кылуу', en: 'Order this design' },
    'НУРИСЛАМ': { ky: 'НУРИСЛАМ', en: 'NURISLAM' },
    'ONETAP · Founder': { ky: 'ONETAP · Негиздөөчү', en: 'ONETAP · Founder' },
    'Ваше имя': { ky: 'Атыңыз', en: 'Your name' },
    'Ваша компания': { ky: 'Компанияңыз', en: 'Your company' },

    // Отзывы
    'Отзывы': { ky: 'Пикирлер', en: 'Reviews' },
    'Что говорят': { ky: 'Кардарлар', en: 'What clients' },
    'клиенты': { ky: 'эмне дейт', en: 'are saying' },
    'Оставить отзыв': { ky: 'Пикир калтыруу', en: 'Leave a review' },
    'Айгуль': { ky: 'Айгүл', en: 'Aigul' },
    'Тимур': { ky: 'Тимур', en: 'Timur' },
    'Никита': { ky: 'Никита', en: 'Nikita' },
    'Клиент ONETAP': { ky: 'ONETAP кардары', en: 'ONETAP customer' },
    'Удобно: на встрече просто прикладываю карточку — контакты сразу у человека в телефоне. Больше не ношу пачку визиток.': {
      ky: 'Ыңгайлуу: жолугушууда картаны эле тийгизем — байланыштар дароо телефондо болот. Визиттиктердин топтомун алып жүрбөйм.',
      en: 'Handy: at a meeting I just tap the card — contacts appear on the phone right away. No more carrying paper cards.'
    },
    'Выглядит дорого и минималистично. Люди часто спрашивают, где я такую взял — это хороший повод завязать разговор.': {
      ky: 'Кымбат жана минималисттик көрүнөт. Адамдар кайдан алганымды сурашат — сүйлөшүү баштоого жакшы себеп.',
      en: 'Looks premium and minimal. People often ask where I got it — a great conversation starter.'
    },
    'Сменил номер — обновил страницу по ссылке, а не перепечатывал тираж. Для меня это главное.': {
      ky: 'Номерди алмаштырдым — шилтемедеги баракчаны жаңырттым, тиражды кайра бастырган жокмун. Мен үчүн бул эң маанилүү.',
      en: 'Changed my number — updated the page, didn’t reprint cards. That matters most to me.'
    },
    'Добавьте имя и текст отзыва': { ky: 'Ат менен пикир текстин кошуңуз', en: 'Add a name and review text' },
    'Спасибо! Отзыв добавлен': { ky: 'Рахмат! Пикир кошулду', en: 'Thanks! Review added' },
    'из 5': { ky: '5тен', en: 'out of 5' },

    // FAQ
    'Частые': { ky: 'Көп берилүүчү', en: 'Frequently' },
    'вопросы': { ky: 'суроолор', en: 'asked questions' },
    'Нужно ли приложение, чтобы открыть визитку?': { ky: 'Визиттикти ачуу үчүн колдонмо керекпи?', en: 'Do I need an app to open the card?' },
    'Нет. Достаточно поднести смартфон с NFC к карточке — ссылка откроется в обычном браузере.': { ky: 'Жок. NFC бар смартфонду картка жакын алып барсаңыз, шилтеме кадимки браузерде ачылат.', en: 'No. Just bring an NFC phone near the card — the link opens in a regular browser.' },
    'Работает ли с iPhone?': { ky: 'iPhone менен иштейби?', en: 'Does it work with iPhone?' },
    'Да. iPhone XS и новее считывают NFC-метки без приложений. На Android NFC должен быть включён в настройках.': { ky: 'Ооба. iPhone XS жана андан жаңыраактар NFCди колдонмосуз окушат. Androidде NFC жөндөөдө күйүк болушу керек.', en: 'Yes. iPhone XS and newer read NFC tags without apps. On Android, NFC must be enabled in settings.' },
    'Что можно записать в карточку?': { ky: 'Картага эмнени жазууга болот?', en: 'What can I put on the card?' },
    'Ссылку на вашу страницу-визитку с телефоном, WhatsApp, Telegram, Instagram, сайтом и любой другой информацией.': { ky: 'Телефон, WhatsApp, Telegram, Instagram, сайт жана башка маалыматтар камтылган визит-баракчаңызга шилтеме.', en: 'A link to your contact page with phone, WhatsApp, Telegram, Instagram, website and any other info.' },
    'Что делать, если контакты изменятся?': { ky: 'Байланыштар өзгөрсө эмне кылуу керек?', en: 'What if my contacts change?' },
    'Меняете данные на странице по ссылке — карточку переделывать не нужно.': { ky: 'Шилтемедеги баракчадагы маалыматты өзгөртөсүз — картаны кайра жасоонун кереги жок.', en: 'Update the data on your page — no need to reprint the card.' },
    'Сколько времени занимает изготовление?': { ky: 'Жасоо канча убакыт алат?', en: 'How long does production take?' },
    'Обычно 2–5 дней после согласования деталей заказа.': { ky: 'Адатта заказ деталдары макулдашылгандан кийин 2–5 күн.', en: 'Usually 2–5 days after the order details are confirmed.' },
    'Можно ли заказать карточки для всей команды?': { ky: 'Бүт команда үчүн карта заказ кылса болобу?', en: 'Can I order cards for the whole team?' },
    'Да, напишите нам количество и данные сотрудников — рассчитаем стоимость для команды.': { ky: 'Ооба, санын жана кызматкерлердин маалыматтарын жазыңыз — команда үчүн бааны эсептейбиз.', en: 'Yes, send us the quantity and staff details — we’ll calculate a team price.' },
    'Как оплатить и получить заказ?': { ky: 'Заказды кантип төлөп алуу керек?', en: 'How do I pay and receive the order?' },
    'Подтверждаем детали в переписке, затем оплачиваем удобным способом. Отправляем готовые карточки или передаём лично.': { ky: 'Деталдарды жазышууда ырастайбыз, андан кийин ыңгайлуу жол менен төлөйбүз. Даяр карталарды жөнөтөбүз же өзүбүз тапшырабыз.', en: 'We confirm details in chat, then you pay however is convenient. We ship the finished cards or hand them over in person.' },

    // Заказ
    'Заказ': { ky: 'Заказ', en: 'Order' },
    'Оформить': { ky: 'Заказды', en: 'Place an' },
    'заявку': { ky: 'тапшырыңыз', en: 'order' },
    'Выберите модель и количество — мы подготовим заявку и отправим её в Telegram. Ответим, уточним детали и сроки.': {
      ky: 'Модельди жана санын тандаңыз — заявканы даярдап Telegramге жөнөтөбүз. Жооп берип, деталдарды жана мөөнөттү тактайбыз.',
      en: 'Choose a model and quantity — we’ll prepare the request and send it to Telegram. We’ll reply and confirm details and timing.'
    },
    'Написать в Telegram': { ky: 'Telegramга жазуу', en: 'Message on Telegram' },
    'Написать в WhatsApp': { ky: 'WhatsAppка жазуу', en: 'Message on WhatsApp' },
    'Модель': { ky: 'Модель', en: 'Model' },
    'Количество': { ky: 'Саны', en: 'Quantity' },
    'Телефон или ник': { ky: 'Телефон же ник', en: 'Phone or handle' },
    'Комментарий (необязательно)': { ky: 'Комментарий (милдеттүү эмес)', en: 'Comment (optional)' },
    'Цена за штуку': { ky: 'Бир картанын баасы', en: 'Price per card' },
    'Изготовление': { ky: 'Жасоо', en: 'Production' },
    '2–5 дней': { ky: '2–5 күн', en: '2–5 days' },
    'Итого': { ky: 'Жыйынтык', en: 'Total' },
    'Отправить заявку в Telegram': { ky: 'Заявканы Telegramгө жөнөтүү', en: 'Send request to Telegram' },
    'Предварительная сумма по ценам каталога. Точную стоимость подтвердим в переписке. Нажимая кнопку, вы откроете чат с готовым текстом заявки — отправьте его вручную.': {
      ky: 'Алдын ала сумма каталог баасы боюнча. Так бааны жазышууда ырастайбыз. Баскычты басканда даяр текст менен чат ачылат — аны өзүңүз жөнөтүңүз.',
      en: 'Estimated total uses catalogue prices. We’ll confirm the exact cost in chat. The button opens Telegram with a ready message — send it manually.'
    },
    'Заявка ONETAP': { ky: 'ONETAP заявкасы', en: 'ONETAP request' },
    'шт.': { ky: 'даана', en: 'pcs.' },
    'Предварительная сумма': { ky: 'Алдын ала сумма', en: 'Estimated total' },
    'Телефон/ник': { ky: 'Телефон/ник', en: 'Phone/handle' },
    'Комментарий': { ky: 'Комментарий', en: 'Comment' },
    'Чат открыт — отправьте текст заявки': { ky: 'Чат ачылды — заявка текстин жөнөтүңүз', en: 'Chat opened — send the request text' },

    // Подвал и диалог
    'Навигация': { ky: 'Навигация', en: 'Navigation' },
    'Контакты': { ky: 'Байланыштар', en: 'Contacts' },
    'Соцсети': { ky: 'Соцтармактар', en: 'Social' },
    'Оформить заказ': { ky: 'Заказ кылуу', en: 'Place an order' },
    '© 2026 ONETAP. Одно касание — и вас уже запомнили.': { ky: '© 2026 ONETAP. Бир тийүү — жана сизди эстеп калышат.', en: '© 2026 ONETAP. One tap — and they remember you.' },
    'Отзыв сохранится в этом браузере и появится на странице.': { ky: 'Пикир бул браузерде сакталып, баракчада пайда болот.', en: 'Your review is saved in this browser and appears on the page.' },
    'Имя': { ky: 'Ат', en: 'Name' },
    'Оценка': { ky: 'Баа', en: 'Rating' },
    'Отзыв': { ky: 'Пикир', en: 'Review' },
    'Опубликовать': { ky: 'Жарыялоо', en: 'Publish' },

    // Атрибуты и служебные строки
    'ONETAP — на главную': { ky: 'ONETAP — башкы бетке', en: 'ONETAP — home' },
    'Основная навигация': { ky: 'Негизги навигация', en: 'Main navigation' },
    'Сменить тему': { ky: 'Теманы алмаштыруу', en: 'Toggle theme' },
    'Меню': { ky: 'Меню', en: 'Menu' },
    'Перевернуть карточку': { ky: 'Карточканы оодаруу', en: 'Flip the card' },
    'Нажмите или потяните, чтобы перевернуть карточку': { ky: 'Оодаруу үчүн басыңыз же тартыңыз', en: 'Click or drag to flip the card' },
    'Преимущества': { ky: 'Артыкчылыктар', en: 'Benefits' },
    '5 из 5': { ky: '5тен 5', en: '5 out of 5' },
    'Уменьшить': { ky: 'Азайтуу', en: 'Decrease' },
    'Увеличить': { ky: 'Көбөйтүү', en: 'Increase' },
    'Как к вам обращаться': { ky: 'Кандай кайрылуу керек', en: 'How should we address you' },
    '+996 ... или @username': { ky: '+996 ... же @username', en: '+996 ... or @username' },
    'Например: нужно 5 карточек для команды': { ky: 'Мисалы: командага 5 карта керек', en: 'E.g. I need 5 cards for my team' },
    'Закрыть': { ky: 'Жабуу', en: 'Close' },
    'Расскажите, как пользуетесь карточкой': { ky: 'Картаны кантип колдоноруңузду айтыңыз', en: 'Tell us how you use the card' },
    'Лицевая сторона NFC-карточки ONETAP': { ky: 'ONETAP NFC-картасынын алдыңкы тарабы', en: 'Front of the ONETAP NFC card' },
    'Лицевая сторона карточки ONETAP': { ky: 'ONETAP картасынын алдыңкы тарабы', en: 'Front of the ONETAP card' },
    'Обратная сторона карточки ONETAP': { ky: 'ONETAP картасынын арткы тарабы', en: 'Back of the ONETAP card' },
    'NFC-карточка ONETAP': { ky: 'ONETAP NFC-картасы', en: 'ONETAP NFC card' },
    'ONETAP — NFC-визитки, ваши контакты одним касанием': { ky: 'ONETAP — NFC-визиттиктер, байланыштарыңыз бир тийүүдө', en: 'ONETAP — NFC business cards, your contacts in one tap' },
    'NFC-визитки ONETAP: приложите смартфон, и ваши контакты, соцсети и сайт откроются на экране. Без приложений. Изготовление 2–5 дней.': {
      ky: 'ONETAP NFC-визиттиктери: смартфонду тийгизсеңиз, байланыштарыңыз, соцтармактарыңыз жана сайтыңыз экранда ачылат. Колдонмосуз. 2–5 күндө даяр.',
      en: 'ONETAP NFC business cards: tap your phone and your contacts, socials and website open on screen. No apps. Made in 2–5 days.'
    }
  };

  var LANGS = ['ru', 'ky', 'en'];
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'content'];
  var current = 'ru';
  var originalTitle = document.title;

  function t(value, lang) {
    if (value === undefined || value === null) return value;
    lang = lang || current;
    var key = String(value).trim();
    var row = DICT[key];
    if (row && row[lang]) return row[lang];
    return value;
  }

  function walk(root, lang) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentNode;
      if (!parent || parent.nodeName === 'SCRIPT' || parent.nodeName === 'STYLE') continue;
      var original = node.nodeValue;
      var trimmed = original.trim();
      if (!trimmed) continue;
      if (node.__ruText === undefined) node.__ruText = trimmed;
      var translated = lang === 'ru' ? node.__ruText : t(node.__ruText, lang);
      if (translated !== trimmed) node.nodeValue = original.replace(trimmed, translated);
    }

    var elements = root.querySelectorAll ? root.querySelectorAll('*') : [];
    Array.prototype.forEach.call(elements, function (element) {
      if (element.__ruAttrs === undefined) element.__ruAttrs = {};
      ATTRS.forEach(function (attr) {
        var value = element.getAttribute(attr);
        if (!value) return;
        if (element.__ruAttrs[attr] === undefined) element.__ruAttrs[attr] = value;
        var source = element.__ruAttrs[attr];
        var translated = lang === 'ru' ? source : t(source, lang);
        if (translated !== value) element.setAttribute(attr, translated);
      });
    });
  }

  function apply(lang) {
    current = lang;
    document.documentElement.lang = lang === 'ky' ? 'ky' : lang === 'en' ? 'en' : 'ru';
    walk(document.head, lang);
    walk(document.body, lang);
    document.title = lang === 'ru' ? originalTitle : t(originalTitle, lang);
  }

  function event(name, lang) {
    try {
      document.dispatchEvent(new CustomEvent(name, { detail: { lang: lang } }));
    } catch (error) {
      /* старые браузеры — без события */
    }
  }

  function set(lang) {
    if (LANGS.indexOf(lang) === -1) lang = 'ru';
    current = lang;
    try { localStorage.setItem('onetap-lang', lang); } catch (error) { /* ignore */ }
    event('onetap:langprepare', lang);
    apply(lang);
    event('onetap:lang', lang);
  }

  function init() {
    var saved = null;
    try { saved = localStorage.getItem('onetap-lang'); } catch (error) { /* ignore */ }
    set(LANGS.indexOf(saved) !== -1 ? saved : 'ru');
  }

  window.ONETAP_I18N = {
    t: t,
    apply: apply,
    set: set,
    init: init,
    get: function () { return current; },
    langs: LANGS
  };
})();
