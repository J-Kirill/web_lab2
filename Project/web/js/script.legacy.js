'use strict';

function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
var API_URL = '/fcgi-bin/Lab2-1.0.jar';
var MAX_ROWS = 128; // столько записей отдаёт сервер в снимке
var POLL_MS = 5000; // период опроса, пока вкладка видна
var POLL_HIDDEN_MS = 60000; // период опроса, пока вкладка скрыта

var form = document.getElementById('point-form');
var yInput = document.getElementById('y-input');
var rInput = document.getElementById('r-input');
var errorBox = document.getElementById('error');
var tbody = document.getElementById('results-body');
var canvas = document.getElementById('graph');
var ctx = canvas.getContext('2d');
var xButtons = document.querySelectorAll('.x-btn');
var key = "Lab2-key";
var keyX = key + "-Stored-X";
var keyY = key + "-Stored-Y";
var keyR = key + "-Stored-R";
var selectedX = null;
var records = []; // показанные записи, от старых к новым
var state = {
  epoch: null,
  version: 0
}; // что клиент знает о состоянии сервера
var etag = null;
xButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    selectedX = btn.value;
    xButtons.forEach(function (b) {
      return b.classList.remove('selected');
    });
    btn.classList.add('selected');
    localStorage.setItem(keyX, selectedX);
  });
});
function parseDecimal(str) {
  var clean = str.trim().replace(',', '.');
  var regex = /^(?!-0(\.0+)?$)-?(0|[1-9]\d*)(\.\d+)?$/;
  return regex.test(clean) ? Number(clean) : null;
}
function validateX(xStr) {
  if (xStr === null) return {
    error: 'Выберите X'
  };
  return {
    value: Number(xStr)
  };
}
function validateY(yStr) {
  var y = parseDecimal(yStr);
  if (y === null) return {
    error: 'Y должен быть числом (например, 1.5)'
  };
  if (!(y > -5 && y < 3)) return {
    error: 'Y должен быть в диапазоне от -5 до 3'
  };
  return {
    value: y
  };
}
function validateR(rStr) {
  var r = parseDecimal(rStr);
  if (r === null) return {
    error: 'R должен быть числом (например, 1.5)'
  };
  if (!(r > 1 && r < 4)) return {
    error: 'R должен быть в диапазоне от 1 до 4'
  };
  return {
    value: r
  };
}

// Возвращает { error } или { x, y, r }
function validate(xStr, yStr, rStr) {
  var x = validateX(xStr),
    y = validateY(yStr),
    r = validateR(rStr);
  var bad = [x, y, r].find(function (v) {
    return v.error;
  });
  return bad ? {
    error: bad.error
  } : {
    x: x.value,
    y: y.value,
    r: r.value
  };
}
function currentR() {
  var r = validateR(rInput.value);
  return r.error ? null : r.value;
}
function showError(text) {
  errorBox.textContent = text;
}
function formatDate(ts) {
  return new Date(ts).toLocaleString('ru-RU');
}
function formatDuration(ns) {
  return (ns / 1e6).toFixed(3) + ' мс';
}
function addRow(rec) {
  var tr = document.createElement('tr');
  var cells = [rec.x, rec.y, rec.r, rec.hit ? 'Попал' : 'Не попал', formatDate(rec.time), formatDuration(rec.duration)];
  cells.forEach(function (text, i) {
    var td = document.createElement('td');
    td.textContent = text;
    if (i === 3) td.className = rec.hit ? 'hit' : 'miss';
    tr.appendChild(td);
  });
  tbody.prepend(tr);
}

//Полная замена записей
function renderAll(list) {
  records = list.slice();
  tbody.replaceChildren();
  records.forEach(addRow);
  redraw();
}

//Добавление записи
function addRecord(rec) {
  records.push(rec);
  addRow(rec);
  if (records.length > MAX_ROWS) {
    records.shift();
    tbody.lastElementChild.remove();
  }
  redraw();
}
function getCssColor(className) {
  var el = document.createElement('span');
  el.className = className;
  el.style.display = 'none';
  document.body.appendChild(el);
  var color = getComputedStyle(el).color;
  document.body.removeChild(el);
  return color;
}
function drawPoints(r) {
  if (!r) return;
  var cx = canvas.width / 2,
    cy = canvas.height / 2;
  var R = 150;
  var hitColor = getCssColor('hit');
  var missColor = getCssColor('miss');
  records.filter(function (p) {
    return p.r === r;
  }).forEach(function (p) {
    var px = cx + p.x / r * R;
    var py = cy - p.y / r * R;
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fillStyle = p.hit ? hitColor : missColor;
    ctx.fill();
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1;
    ctx.stroke();
  });
}
function drawGraph(r) {
  var W = canvas.width,
    H = canvas.height;
  var cx = W / 2,
    cy = H / 2;
  var R = 150;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#3399ff';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, R / 2, Math.PI * (3 / 2), Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - R / 2, cy);
  ctx.lineTo(cx, cy - R);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(cx - R, cy, R, R);

  // оси
  ctx.strokeStyle = '#000';
  ctx.beginPath();
  ctx.moveTo(10, cy);
  ctx.lineTo(W - 10, cy);
  ctx.moveTo(cx, 10);
  ctx.lineTo(cx, H - 10);
  ctx.stroke();

  // подписи
  ctx.fillStyle = '#000';
  var label = r === null ? 'R' : String(r);
  var half = r === null ? 'R/2' : String(r / 2);
  ctx.fillText(label, cx + R - 4, cy - 6);
  ctx.fillText('-' + label, cx - R - 4, cy - 6);
  ctx.fillText(half, cx + 6, cy - R / 2);
  ctx.fillText('-' + label, cx + 6, cy + R);
  drawPoints(r);
}
function redraw() {
  drawGraph(currentR());
}
yInput.addEventListener('input', function () {
  localStorage.setItem(keyY, yInput.value);
});
rInput.addEventListener('input', function () {
  redraw();
  localStorage.setItem(keyR, rInput.value);
});
function applySnapshot(data) {
  if (data.epoch === state.epoch && data.version <= state.version) return;
  state = {
    epoch: data.epoch,
    version: data.version
  };
  renderAll(data.records);
}
function refreshHistory() {
  return _refreshHistory.apply(this, arguments);
}
function _refreshHistory() {
  _refreshHistory = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
    var headers, response, _t2;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          headers = {};
          if (etag) {
            headers['If-None-Match'] = etag;
          }
          _context3.n = 1;
          return fetch(API_URL + '?action=history', {
            cache: 'no-store',
            headers: headers
          });
        case 1:
          response = _context3.v;
          if (!(response.status === 304)) {
            _context3.n = 2;
            break;
          }
          return _context3.a(2);
        case 2:
          if (response.ok) {
            _context3.n = 3;
            break;
          }
          throw new Error('HTTP ' + response.status);
        case 3:
          etag = response.headers.get('ETag');
          _t2 = applySnapshot;
          _context3.n = 4;
          return response.json();
        case 4:
          _t2(_context3.v);
        case 5:
          return _context3.a(2);
      }
    }, _callee3);
  }));
  return _refreshHistory.apply(this, arguments);
}
var inFlight = false;
var failures = 0;
var pollTimer = null;
function pollOnce() {
  return _pollOnce.apply(this, arguments);
}
function _pollOnce() {
  _pollOnce = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
    var _t3;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          if (!inFlight) {
            _context4.n = 1;
            break;
          }
          return _context4.a(2);
        case 1:
          // запросы не накапливаются
          inFlight = true;
          _context4.p = 2;
          _context4.n = 3;
          return refreshHistory();
        case 3:
          failures = 0;
          _context4.n = 5;
          break;
        case 4:
          _context4.p = 4;
          _t3 = _context4.v;
          failures++;
        case 5:
          _context4.p = 5;
          inFlight = false;
          return _context4.f(5);
        case 6:
          return _context4.a(2);
      }
    }, _callee4, null, [[2, 4, 5, 6]]);
  }));
  return _pollOnce.apply(this, arguments);
}
function schedule() {
  clearTimeout(pollTimer);
  var base = document.hidden ? POLL_HIDDEN_MS : POLL_MS;
  var delay = base * Math.min(Math.pow(2, failures), 8);
  pollTimer = setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _context.n = 1;
          return pollOnce();
        case 1:
          schedule();
        case 2:
          return _context.a(2);
      }
    }, _callee);
  })), delay);
}
document.addEventListener('visibilitychange', function () {
  if (!document.hidden) {
    pollOnce();
    schedule();
  }
});
form.addEventListener('submit', /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(event) {
    var v, params, response, data, _t;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          event.preventDefault();
          v = validate(selectedX, yInput.value, rInput.value);
          if (!v.error) {
            _context2.n = 1;
            break;
          }
          showError(v.error);
          return _context2.a(2);
        case 1:
          showError('');
          params = new URLSearchParams({
            x: v.x,
            y: v.y,
            r: v.r
          });
          _context2.p = 2;
          _context2.n = 3;
          return fetch(API_URL + '?' + params, {
            cache: 'no-store'
          });
        case 3:
          response = _context2.v;
          _context2.n = 4;
          return response.json().catch(function () {
            return null;
          });
        case 4:
          data = _context2.v;
          if (response.ok) {
            _context2.n = 5;
            break;
          }
          showError(data && data.error ? data.error : 'Ошибка сервера (' + response.status + ')');
          return _context2.a(2);
        case 5:
          if (!(data.epoch === state.epoch)) {
            _context2.n = 7;
            break;
          }
          if (!(state.version >= data.version)) {
            _context2.n = 6;
            break;
          }
          return _context2.a(2);
        case 6:
          if (!(state.version === data.base)) {
            _context2.n = 7;
            break;
          }
          // ровно следующая запись: безопасно добавить
          addRecord(data.record);
          state.version = data.version;
          return _context2.a(2);
        case 7:
          _context2.n = 8;
          return refreshHistory();
        case 8:
          _context2.n = 10;
          break;
        case 9:
          _context2.p = 9;
          _t = _context2.v;
          showError('Сервер недоступен');
        case 10:
          return _context2.a(2);
      }
    }, _callee2, null, [[2, 9]]);
  }));
  return function (_x) {
    return _ref2.apply(this, arguments);
  };
}());
window.addEventListener('DOMContentLoaded', function () {
  if (localStorage.getItem(keyY)) {
    yInput.value = localStorage.getItem(keyY);
  }
  if (localStorage.getItem(keyR)) {
    rInput.value = localStorage.getItem(keyR);
  }
  var savedX = localStorage.getItem(keyX);
  if (savedX !== null) {
    selectedX = savedX;
    xButtons.forEach(function (b) {
      if (b.value === selectedX) {
        b.classList.add('selected');
      }
    });
  }
});
redraw();
pollOnce();
schedule();
