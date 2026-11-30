/* Thousands-separated money inputs.
 * Usage:
 *   x-money="model.path"                 -> 10.000
 *   x-money.decimal="model.path"         -> 10.000,50
 *   x-money.negative="model.path"        -> -10.000
 *   x-money.decimal.negative="model.path"-> -10.000,50
 * For computed values without a writable model path:
 *   x-money="getter(expr)" x-money-set="setter(expr, $value)"
 */
(function () {
  'use strict';

  var formatterInteger = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });
  var formatterDecimal = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function formatMoney(value, decimal) {
    var number = Number(value);
    if (!Number.isFinite(number)) number = 0;
    return decimal ? formatterDecimal.format(number) : formatterInteger.format(number);
  }

  function parseMoney(text, decimal, allowNegative) {
    var raw = String(text == null ? '' : text).replace(/[^\d,-]/g, '');
    if (allowNegative) raw = raw.replace(/(?!^)-/g, '');
    else raw = raw.replace(/-/g, '');
    if (decimal) {
      raw = raw.replace(/\./g, '').replace(',', '.');
      var number = Number(raw);
      if (!Number.isFinite(number)) return 0;
      return Math.round(number * 100) / 100;
    }
    var integerPart = raw.split(',')[0].replace(/\D/g, '');
    var integer = Number(integerPart);
    return Number.isFinite(integer) ? Math.round(integer) : 0;
  }

  function formatEditing(text, decimal, allowNegative) {
    var raw = String(text == null ? '' : text).replace(/[^\d,-]/g, '');
    if (allowNegative) raw = raw.replace(/(?!^)-/g, '');
    else raw = raw.replace(/-/g, '');
    var negative = raw.charAt(0) === '-';
    raw = raw.replace(/-/g, '');
    var parts = raw.split(',');
    var integer = (parts[0] || '').replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    var hasDecimal = decimal && parts.length > 1;
    var fraction = hasDecimal ? parts.slice(1).join('').replace(/\D/g, '').slice(0, 2) : '';
    if (!integer && hasDecimal) integer = '0';
    var grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (negative ? '-' : '') + grouped + (hasDecimal ? ',' + fraction : '');
  }

  function digitCountBefore(text, caret) {
    return (String(text).slice(0, caret).match(/\d/g) || []).length;
  }

  function setCaret(el, count) {
    var text = el.value;
    var pos = 0;
    var seen = 0;
    while (pos < text.length && seen < count) {
      if (/\d/.test(text[pos])) seen += 1;
      pos += 1;
    }
    while (pos < text.length && !/\d/.test(text[pos])) pos += 1;
    try { el.setSelectionRange(pos, pos); } catch (e) {}
  }

  document.addEventListener('alpine:init', function () {
    Alpine.directive('money', function (el, helpers) {
      var expression = helpers.expression;
      var modifiers = helpers.modifiers || [];
      var decimal = modifiers.indexOf('decimal') !== -1;
      var allowNegative = modifiers.indexOf('negative') !== -1;
      var setter = el.getAttribute('x-money-set') || '';

      function read() {
        var value = Alpine.evaluate(el, expression);
        return Number(value) || 0;
      }

      function write(value) {
        if (setter) {
          Alpine.evaluate(el, setter.replace(/\$value/g, String(value)));
        } else {
          Alpine.evaluate(el, expression + ' = ' + value);
        }
      }

      el.type = 'text';
      el.setAttribute('inputmode', decimal ? 'decimal' : 'numeric');
      el.setAttribute('autocomplete', 'off');
      el.value = formatMoney(read(), decimal);

      if (typeof Alpine.effect === 'function') {
        Alpine.effect(function () {
          var value = read();
          if (document.activeElement !== el) el.value = formatMoney(value, decimal);
        });
      }

      el.addEventListener('input', function () {
        var raw = el.value;
        var caret = el.selectionStart == null ? raw.length : el.selectionStart;
        var digits = digitCountBefore(raw, caret);
        var value = parseMoney(raw, decimal, allowNegative);
        write(value);
        queueMicrotask(function () {
          if (document.activeElement !== el) return;
          if (raw.trim() === '' || (allowNegative && raw.trim() === '-')) {
            el.value = raw.trim() === '-' ? '-' : '';
            return;
          }
          var actual = read();
          if (Math.abs(actual - value) > 0.0001) {
            el.value = formatMoney(actual, decimal);
            return;
          }
          el.value = formatEditing(raw, decimal, allowNegative);
          setCaret(el, digits);
        });
      });

      el.addEventListener('blur', function () {
        el.value = formatMoney(read(), decimal);
      });
    });
  });
})();
