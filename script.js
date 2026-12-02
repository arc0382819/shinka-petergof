// Шиномонтаж в Петергофе — демо. Выбор радиуса в прайсе и статус «открыто / закрыто».

// Прайс: кнопки радиусов и типов машин переключают одну карточку с ценами
(function () {
  var root = document.querySelector('[data-pl]');
  if (!root) return;
  var chips = Array.prototype.slice.call(root.querySelectorAll('.chip'));

  function select(chip) {
    chips.forEach(function (c) {
      var on = c === chip;
      c.setAttribute('aria-selected', on ? 'true' : 'false');
      c.tabIndex = on ? 0 : -1;
      document.getElementById(c.getAttribute('aria-controls')).hidden = !on;
    });
  }

  chips.forEach(function (chip, i) {
    chip.tabIndex = chip.getAttribute('aria-selected') === 'true' ? 0 : -1;
    chip.addEventListener('click', function () { select(chip); });
    chip.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = chips[(i + 1) % chips.length];
      if (e.key === 'ArrowLeft') next = chips[(i - 1 + chips.length) % chips.length];
      if (next) { e.preventDefault(); select(next); next.focus(); }
    });
  });
})();

// Открыто ли сейчас по Москве (UTC+3): пн–пт 9:00–19:00, сб–вс 9:00–18:00
(function () {
  var now = new Date(Date.now() + 3 * 3600 * 1000);
  var day = now.getUTCDay(); // 0 — воскресенье
  var min = now.getUTCHours() * 60 + now.getUTCMinutes();
  var weekend = day === 0 || day === 6;
  var close = weekend ? 18 : 19;
  var open = min >= 9 * 60 && min < close * 60;
  var text = open ? 'Сейчас открыто, до ' + close + ':00' : 'Сейчас закрыто, откроемся в 9:00';
  document.querySelectorAll('[data-open-status]').forEach(function (el) {
    el.textContent = text;
    el.classList.add(open ? 'is-open' : 'is-closed');
  });
})();
