ONETAP WEB — лендинг NFC-карточек (чёрно-белый минимализм)

Актуальная инструкция, стек, библиотеки и дизайн-рекомендации: README.md

Запуск:
  cd "C:\Users\NnN\Desktop\OneTap\OneTap WEB"
  node serve.js
  http://localhost:8000

Карточки и фон:
  cards\card-1.jpeg — чёрная карта
  cards\card-3.jpeg — белая карта
  Третью карточку не используем.
  assets\background.jpeg — отдельное фото, светится на фоне сайта,
  не выводится карточкой. Источник: папка "background photo".

Акция:
  1 990 сом зачёркнуто, везде показано 990 сом.
  Расчёт: 990 в index.html, gallery.js и app.js.

Языки:
  Кнопка RU в шапке переключает RU -> KG -> EN.
  Кыргызский — кириллицей. Выбор сохраняется в localStorage.

Файлы:
  index.html   — сайт, стили, все секции
  app.js       — тема, язык, анимации, демо, конструктор, заказ, отзывы
  gallery.js   — каталог из двух карточек
  i18n.js      — словарь и переключение RU/KY/EN
  serve.js     — локальный сервер без зависимостей
  assets\      — шрифт, favicon, фон, локальные библиотеки Motion и Lenis
  cards\       — только card-1.jpeg и card-3.jpeg

Проверено: desktop 1440 px и mobile 390 px, без ошибок и горизонтального
скролла; prefers-reduced-motion отключает анимации и Lenis.
