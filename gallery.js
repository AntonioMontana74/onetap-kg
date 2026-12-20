// Каталог карточек: только чёрная и белая модели.
// Работает и через file:// (локальные фото), и с локальным сервером (листинг cards/).
(function () {
  'use strict';

  var FOLDER = 'cards/';
  var IMAGE_RE = /\.(jpe?g|png|webp|gif|avif|bmp|svg)$/i;
  var PRICE = '<s>1 990 сом</s> 990 сом';

  var FALLBACK = [
    { name: 'card-black.svg', title: 'Чёрная карта', model: 'Чёрная карта' },
    { name: 'card-white.svg', title: 'Белая карта', model: 'Белая карта' }
  ];

  var grid = document.getElementById('catalog-grid');
  if (!grid) return;

  function T(value) {
    return window.ONETAP_I18N ? window.ONETAP_I18N.t(value) : value;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  function modelFor(name) {
    if (/white|light|бел|card-3/i.test(name)) return 'Белая карта';
    return 'Чёрная карта';
  }

  function infoFor(file, index) {
    var known = FALLBACK.filter(function (item) { return item.name === file.name; })[0];
    if (known) return known;
    var model = file.model || modelFor(file.name);
    return { name: file.name, title: model, model: model, index: index };
  }

  var currentFiles = FALLBACK.slice();

  function cardHtml(file, index) {
    var info = infoFor(file, index);
    var url = FOLDER + info.name.split('/').pop().split('\\').pop();
    var title = T(info.title);
    var model = T(info.model);
    var alt = T('NFC-карточка ONETAP') + ' — ' + title;

    return '' +
      '<article class="item" data-r>' +
        '<div class="cw"><img src="' + escapeHtml(url) + '" alt="' + escapeHtml(alt) + '" loading="lazy" decoding="async"></div>' +
        '<h3>' + escapeHtml(title) + '</h3>' +
        '<p class="desc">' + escapeHtml(T('Индивидуальная печать и NFC-чип внутри.')) + '</p>' +
        '<div class="meta"><span class="price">' + PRICE + '</span><span class="tag">' + escapeHtml(model) + '</span></div>' +
        '<button class="btn sm pick" type="button" data-select-card="' + escapeHtml(info.model) + '">' + escapeHtml(T('Выбрать')) + ' <span class="ar">→</span></button>' +
      '</article>';
  }

  function render(files) {
    currentFiles = files;
    if (!files.length) return;
    grid.innerHTML = files.map(cardHtml).join('');
    if (window.ONETAP && typeof window.ONETAP.revealIn === 'function') {
      window.ONETAP.revealIn(grid);
    }
  }

  render(FALLBACK);

  document.addEventListener('onetap:lang', function () {
    render(currentFiles);
  });
})();
