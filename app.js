// ONETAP — интерактив и анимации.
// Зависимости: Motion (inView/animate) и Lenis (плавная прокрутка).
(function () {
  'use strict';

  document.addEventListener('dragstart', function (event) {
    if (event.target.closest('img, svg, .card, .pair, .preview-card')) event.preventDefault();
  });
  document.querySelectorAll('img').forEach(function (image) { image.draggable = false; });

  var M = window.Motion || null;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };

  function money(value) {
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' сом';
  }

  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch (error) { /* приватный режим или file:// */ }
    return null;
  }

  var I18N = window.ONETAP_I18N || {
    t: function (value) { return value; },
    init: function () {},
    get: function () { return 'ru'; }
  };
  function t(value) { return I18N.t(value); }

  // Исходный HTML заголовков нужен, чтобы пересобрать анимацию слова
  // после смены языка (иначе в split-span попадут уже переведённые слова).
  function captureHeadings() {
    $$('h2').forEach(function (heading) {
      if (!heading.hasAttribute('data-i18n-source')) {
        heading.setAttribute('data-i18n-source', heading.innerHTML);
      }
    });
  }

  function restoreHeadings() {
    $$('h2[data-i18n-source]').forEach(function (heading) {
      heading.innerHTML = heading.getAttribute('data-i18n-source');
      heading.classList.remove('split', 'in');
    });
  }

  captureHeadings();
  I18N.init();

  var toastEl = $('#toast');
  var toastTimer = null;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2600);
  }

  // --- Тема ---------------------------------------------------------------
  var root = document.documentElement;
  var themeButton = $('#theme');
  var themeMeta = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeMeta) themeMeta.setAttribute('content', theme === 'light' ? '#f3f3f5' : '#0a0a0b');
    store('onetap-theme', theme);
  }

  var savedTheme = store('onetap-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') applyTheme(savedTheme);

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      applyTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
    });
  }

  // --- Язык: RU → KY → EN -------------------------------------------------
  var langButton = $('#lang');
  var LANG_ORDER = ['ru', 'ky', 'en'];
  var LANG_LABELS = { ru: 'RU', ky: 'KG', en: 'EN' };

  function updateLangButton() {
    if (!langButton) return;
    var lang = I18N.get();
    langButton.textContent = LANG_LABELS[lang] || 'RU';
    langButton.setAttribute('aria-label', t('Язык') + ': ' + (LANG_LABELS[lang] || 'RU'));
  }

  if (langButton) {
    langButton.addEventListener('click', function () {
      var index = LANG_ORDER.indexOf(I18N.get());
      I18N.set(LANG_ORDER[(index + 1) % LANG_ORDER.length]);
    });
  }
  updateLangButton();

  // --- Шапка, прогресс, мобильное меню ------------------------------------
  var header = $('#hdr');
  var progress = $('#prog');
  var burger = $('#burger');
  var nav = $('#nav');

  function updateScrollUi() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle('sc', y > 24);
    if (progress) progress.style.setProperty('--p', max > 0 ? String(Math.min(1, y / max)) : '0');
  }

  window.addEventListener('scroll', updateScrollUi, { passive: true });
  window.addEventListener('resize', updateScrollUi);
  updateScrollUi();

  function closeMenu() {
    if (nav) nav.classList.remove('open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        burger.focus();
      }
    });
    document.addEventListener('click', function (event) {
      if (!nav.contains(event.target) && !burger.contains(event.target)) closeMenu();
    });
  }

  // --- Плавная прокрутка (Lenis) ------------------------------------------
  var lenis = null;
  if (!reduce && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  $$('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var id = link.getAttribute('href').slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      closeMenu();

      if (lenis) lenis.scrollTo(target, { offset: -78, duration: 1.1 });
      else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

      try { history.replaceState(null, '', '#' + id); } catch (error) { /* ignore */ }
    });
  });

  // --- Появление элементов -------------------------------------------------
  function revealIn(scope) {
    $$('[data-r], .split', scope).forEach(function (element) {
      if (element.classList.contains('in')) return;

      if (!M || !M.inView || reduce) {
        element.classList.add('in');
        return;
      }

      // Если страница перезагружена с прокруткой вниз, элементы выше
      // экрана больше не пересекут вьюпорт — показываем их сразу.
      if (element.getBoundingClientRect().bottom < 0) {
        element.classList.add('in');
        return;
      }

      M.inView(element, function () {
        element.classList.add('in');
        return function () {}; // один раз — затем снимаем наблюдателя
      }, { amount: 0.16, margin: '0px 0px -8% 0px' });
    });
  }

  window.ONETAP = window.ONETAP || {};
  window.ONETAP.revealIn = revealIn;

  function splitHeadings() {
    if (reduce) return;

    $$('h2').forEach(function (heading) {
      if (heading.classList.contains('split')) return;

      var fragment = document.createDocumentFragment();
      var index = 0;

      Array.prototype.slice.call(heading.childNodes).forEach(function (node) {
        if (node.nodeType !== 3) {
          fragment.appendChild(node.cloneNode(true));
          return;
        }

        String(node.textContent).split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            fragment.appendChild(document.createTextNode(part));
            return;
          }

          var word = document.createElement('span');
          word.className = 'w';
          word.style.setProperty('--i', String(index++));
          var inner = document.createElement('span');
          inner.textContent = part;
          word.appendChild(inner);
          fragment.appendChild(word);
        });
      });

      heading.textContent = '';
      heading.appendChild(fragment);
      heading.classList.add('split');
    });
  }

  // Страховка: если IntersectionObserver не сработал (например, в headless),
  // элементы всё равно появятся, когда окажутся в зоне просмотра.
  function isNearViewport(element) {
    var rect = element.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.94 && rect.bottom > -40;
  }

  function revealVisible() {
    $$('[data-r]:not(.in), .split:not(.in)').forEach(function (element) {
      if (isNearViewport(element)) element.classList.add('in');
    });
  }

  document.body.classList.add('js');
  splitHeadings();
  revealIn(document);
  revealVisible();
  setTimeout(revealVisible, 600);
  window.addEventListener('scroll', revealVisible, { passive: true });
  window.addEventListener('resize', revealVisible);

  var catalog = $('#catalog-grid');
  if (catalog && window.MutationObserver) {
    new MutationObserver(function () {
      revealIn(catalog);
      revealVisible();
    }).observe(catalog, { childList: true });
  }

  document.addEventListener('onetap:langprepare', restoreHeadings);
  document.addEventListener('onetap:lang', function () {
    updateLangButton();
    splitHeadings();
    revealIn(document);
    revealVisible();
    updatePreview();
    renderReviews();
  });

  // --- Hero: вход, счётчики, 3D-глубина -----------------------------------
  var hero = $('.hero');
  if (hero) requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('go'); }); });

  $$('[data-count]').forEach(function (element) {
    var target = parseFloat(element.getAttribute('data-count'));
    if (isNaN(target)) return;

    function run() {
      if (!M || !M.animate || reduce) {
        element.textContent = String(target);
        return;
      }
      M.animate(0, target, {
        duration: 1.15,
        ease: [0.2, 0.7, 0.2, 1],
        onUpdate: function (value) { element.textContent = String(Math.round(value)); }
      });
    }

    if (M && M.inView && !reduce) {
      M.inView(element, function () { run(); return function () {}; }, { amount: 1 });
    } else {
      run();
    }
  });

  function bindTilt() {
    if (reduce) return;

    var stage = $('#tilt');
    if (hero && stage) {
      hero.addEventListener('pointermove', function (event) {
        var rect = hero.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        hero.style.setProperty('--hx', (70 + x * 20) + '%');
        hero.style.setProperty('--hy', (45 + y * 20) + '%');
        stage.style.setProperty('--ty', (x * 14) + 'deg');
        stage.style.setProperty('--tx', (-y * 9) + 'deg');
      });

      hero.addEventListener('pointerleave', function () {
        hero.style.setProperty('--hx', '70%');
        hero.style.setProperty('--hy', '45%');
        stage.style.setProperty('--ty', '0deg');
        stage.style.setProperty('--tx', '0deg');
      });
    }

    $$('.pair').forEach(function (pair) {
      var cards = $$('.card', pair);
      pair.addEventListener('pointermove', function (event) {
        var rect = pair.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        cards.forEach(function (card, index) {
          var factor = index === 0 ? 1 : -0.7;
          card.style.transform = 'rotateX(' + (-y * 7 * factor) + 'deg) rotateY(' + (x * 9 * factor) + 'deg)';
        });
      });

      pair.addEventListener('pointerleave', function () {
        cards.forEach(function (card) { card.style.transform = ''; });
      });
    });
  }

  bindTilt();

  // --- Переворот карточки --------------------------------------------------
  var flip = $('#flip');
  if (flip) {
    flip.addEventListener('dragstart', function (event) { event.preventDefault(); });
    $$('img', flip).forEach(function (image) { image.draggable = false; });
    var angle = 0;
    var startX = 0;
    var startY = 0;
    var lastX = 0;
    var dragging = false;
    var moved = false;

    function setAngle(value) {
      angle = value;
      flip.style.setProperty('--ry', angle + 'deg');
      flip.style.setProperty('--rx', '0deg');
    }

    flip.addEventListener('pointerdown', function (event) {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      dragging = true;
      moved = false;
      startX = lastX = event.clientX;
      startY = event.clientY;
      flip.classList.add('drag');
      try { flip.setPointerCapture(event.pointerId); } catch (error) { /* ignore */ }
    });

    flip.addEventListener('pointermove', function (event) {
      if (!dragging) return;
      lastX = event.clientX;
      var dx = lastX - startX;
      var dy = event.clientY - startY;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      if (Math.abs(dx) > Math.abs(dy)) {
        flip.style.setProperty('--ry', (angle + dx * 0.45) + 'deg');
        flip.style.setProperty('--rx', (-dy * 0.1) + 'deg');
      }
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      flip.classList.remove('drag');

      var dx = lastX - startX;
      if (moved && Math.abs(dx) > 28) setAngle(angle + (dx > 0 ? 180 : -180));
      else if (!moved) setAngle(angle + 180);
      else setAngle(angle);
    }

    flip.addEventListener('pointerup', endDrag);
    flip.addEventListener('pointercancel', endDrag);
    flip.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        setAngle(angle + 180);
      }
    });
  }

  // --- Демо «как это работает» --------------------------------------------
  var stepsWrap = $('#steps');
  var scene = $('#scene');
  if (stepsWrap && scene) {
    var buttons = $$('button[data-step]', stepsWrap);
    var current = 0;
    var timer = null;
    var paused = false;

    function scheduleStep() {
      clearTimeout(timer);
      if (paused || !buttons.length) return;
      var duration = parseFloat(getComputedStyle(buttons[current]).getPropertyValue('--sd'));
      if (!duration || isNaN(duration)) duration = 2.8;
      timer = setTimeout(function () { showStep((current + 1) % buttons.length); }, duration * 1000);
    }

    function showStep(index) {
      current = index;
      buttons.forEach(function (button, buttonIndex) {
        button.removeAttribute('aria-current');
        if (buttonIndex === index) {
          void button.offsetWidth; // перезапуск полоски прогресса
          button.setAttribute('aria-current', 'true');
        }
      });
      scene.setAttribute('data-s', String(index));
      scheduleStep();
    }

    buttons.forEach(function (button, index) {
      button.addEventListener('click', function () { showStep(index); });
    });

    function pauseSteps() {
      paused = true;
      stepsWrap.classList.add('paused');
      clearTimeout(timer);
    }

    function resumeSteps() {
      paused = false;
      stepsWrap.classList.remove('paused');
      scheduleStep();
    }

    stepsWrap.addEventListener('mouseenter', pauseSteps);
    stepsWrap.addEventListener('mouseleave', resumeSteps);
    stepsWrap.addEventListener('focusin', pauseSteps);
    stepsWrap.addEventListener('focusout', resumeSteps);

    showStep(0);
  }

  // --- Конструктор ---------------------------------------------------------
  var cName = $('#c-name');
  var cRole = $('#c-role');
  var pName = $('#p-name');
  var pRole = $('#p-role');
  var preview = $('#preview');
  var dark = $('#c-dark');
  var light = $('#c-light');
  var modelSelect = $('#o-model');
  var selectedModel = 'Чёрная карта';
  var customOrder = false;

  function updatePreview() {
    var name = cName && cName.value.trim() ? cName.value.trim() : t('Ваше имя');
    var role = cRole && cRole.value.trim() ? cRole.value.trim() : t('Ваша компания');
    if (name === 'Нурислам') name = t('Нурислам');
    if (role === 'ONETAP · Founder') role = t('ONETAP · Founder');
    if (pName) {
      pName.textContent = name.toUpperCase();
      pName.style.setProperty('--name-scale', String(Math.min(1, 15 / Math.max(1, name.length))));
    }
    if (pRole) pRole.textContent = role;
  }

  function setCardColor(isLight) {
    if (preview) preview.classList.toggle('light', isLight);
    if (dark) dark.setAttribute('aria-pressed', isLight ? 'false' : 'true');
    if (light) light.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    selectedModel = isLight ? 'Белая карта' : 'Чёрная карта';
    if (modelSelect) modelSelect.value = selectedModel;
    store('onetap-model', selectedModel);
  }

  if (cName) cName.addEventListener('input', updatePreview);
  if (cRole) cRole.addEventListener('input', updatePreview);
  if (dark) dark.addEventListener('click', function () { setCardColor(false); });
  if (light) light.addEventListener('click', function () { setCardColor(true); });
  if (modelSelect) modelSelect.addEventListener('change', function () {
    setCardColor(modelSelect.value === 'Белая карта');
  });
  var customOrderLink = $('#c-order');
  if (customOrderLink) customOrderLink.addEventListener('click', function () {
    customOrder = true;
    if (modelSelect) modelSelect.value = selectedModel;
  });

  var savedModel = store('onetap-model');
  setCardColor(savedModel === 'Белая карта');
  updatePreview();

  // --- Заявка --------------------------------------------------------------
  var orderForm = $('#order-form');
  var qtyOutput = $('#o-qty');
  var totalOutput = $('#o-total-value');
  var quantity = 1;

  function setQuantity(value) {
    quantity = Math.max(1, Math.min(99, value));
    if (qtyOutput) qtyOutput.textContent = String(quantity);
    if (totalOutput) totalOutput.textContent = money(quantity * 990);
    if (minus) minus.disabled = quantity === 1;
    if (plus) plus.disabled = quantity === 99;
  }

  var minus = $('#o-minus');
  var plus = $('#o-plus');
  if (minus) minus.addEventListener('click', function () { setQuantity(quantity - 1); });
  if (plus) plus.addEventListener('click', function () { setQuantity(quantity + 1); });
  setQuantity(1);

  if (orderForm) {
    orderForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = ($('#o-name') || {}).value || '';
      var contact = ($('#o-contact') || {}).value || '';
      var note = ($('#o-note') || {}).value || '';
      var model = modelSelect ? modelSelect.value : selectedModel;

      var lines = [
        t('Заявка ONETAP'),
        t('Модель') + ': ' + t(model),
        t('Количество') + ': ' + quantity + ' ' + t('шт.'),
        t('Предварительная сумма') + ': ' + money(quantity * 990)
      ];
      if (name.trim()) lines.push(t('Имя') + ': ' + name.trim());
      if (contact.trim()) lines.push(t('Телефон/ник') + ': ' + contact.trim());
      if (note.trim()) lines.push(t('Комментарий') + ': ' + note.trim());
      if (customOrder) {
        if (cName && cName.value.trim()) lines.push(t('Имя на карточке') + ': ' + cName.value.trim());
        if (cRole && cRole.value.trim()) lines.push(t('Должность или компания') + ': ' + cRole.value.trim());
      }

      var url = 'https://t.me/shaqirovvv?text=' + encodeURIComponent(lines.join('\n'));
      window.location.href = url;
    });
  }

  // Выбор карточки в каталоге
  document.addEventListener('click', function (event) {
    var button = event.target && event.target.closest ? event.target.closest('[data-select-card]') : null;
    if (!button) return;

    var model = button.getAttribute('data-select-card');
    customOrder = false;
    setCardColor(model === 'Белая карта');
    toast(t('Модель выбрана') + ': ' + t(model));

    var order = $('#order');
    if (order) {
      if (lenis) lenis.scrollTo(order, { offset: -78, duration: 1.1 });
      else order.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
  });

  // --- Отзывы --------------------------------------------------------------
  var dialog = $('#review-dialog');
  var reviewForm = $('#review-form');
  var reviewList = $('#rev-list');
  var REVIEW_KEY = 'onetap-reviews';

  function loadReviews() {
    try {
      var parsed = JSON.parse(store(REVIEW_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function renderReviews() {
    if (!reviewList) return;

    $$('[data-local-review]', reviewList).forEach(function (item) {
      item.parentNode.removeChild(item);
    });

    var reviews = loadReviews();
    if (!reviews.length) return;
    var fragment = document.createDocumentFragment();

    reviews.forEach(function (review) {
      var article = document.createElement('article');
      article.className = 'rc';
      article.setAttribute('data-local-review', '');

      var head = document.createElement('div');
      head.className = 'rh';
      var avatar = document.createElement('div');
      avatar.className = 'av';
      avatar.textContent = String(review.name || '?').trim().charAt(0).toUpperCase();
      var identity = document.createElement('div');
      var name = document.createElement('b');
      name.textContent = String(review.name || 'Клиент ONETAP');
      var sub = document.createElement('span');
      sub.textContent = t('Клиент ONETAP');
      identity.appendChild(name);
      identity.appendChild(sub);
      head.appendChild(avatar);
      head.appendChild(identity);

      var rating = Math.max(1, Math.min(5, Number(review.rating) || 5));
      var stars = document.createElement('div');
      stars.className = 'stars';
      stars.setAttribute('aria-label', rating + ' ' + t('из 5'));
      for (var i = 0; i < 5; i++) {
        var star = document.createElement('span');
        star.className = i < rating ? 'on' : '';
        star.textContent = '★';
        stars.appendChild(star);
      }

      var text = document.createElement('p');
      text.textContent = String(review.text || '');

      article.appendChild(head);
      article.appendChild(stars);
      article.appendChild(text);
      fragment.appendChild(article);
    });

    reviewList.insertBefore(fragment, reviewList.firstChild);
  }

  renderReviews();

  if (dialog) {
    var reviewOpen = $('#review-open');
    var reviewClose = $('[data-close]', dialog);

    function openDialog() {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }

    function closeDialog() {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }

    if (reviewOpen) reviewOpen.addEventListener('click', openDialog);
    if (reviewClose) reviewClose.addEventListener('click', closeDialog);
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeDialog();
    });
  }

  if (reviewForm) {
    reviewForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = ($('#r-name') || {}).value || '';
      var text = ($('#r-text') || {}).value || '';
      var rating = $('#r-rating') ? $('#r-rating').value : '5';

      if (!name.trim() || !text.trim()) {
        toast(t('Добавьте имя и текст отзыва'));
        return;
      }

      var reviews = loadReviews();
      reviews.unshift({ name: name.trim(), text: text.trim(), rating: Number(rating) || 5 });
      try { localStorage.setItem(REVIEW_KEY, JSON.stringify(reviews.slice(0, 12))); } catch (error) { /* ignore */ }

      renderReviews();
      reviewForm.reset();
      if (dialog && typeof dialog.close === 'function') dialog.close();
      toast(t('Спасибо! Отзыв добавлен'));
    });
  }

  // --- FAQ: один открытый вопрос за раз ------------------------------------
  var faqItems = $$('.faq details');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
})();
