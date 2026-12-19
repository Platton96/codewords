(function () {
  'use strict';

  (function () {
    var probe = document.createElement('i');
    if (!probe.classList) return;
    probe.classList.toggle('x', false);
    if (!probe.classList.contains('x')) return;
    var toggle = DOMTokenList.prototype.toggle;
    DOMTokenList.prototype.toggle = function (name, force) {
      if (arguments.length < 2) return toggle.call(this, name);
      if (force) this.add(name); else this.remove(name);
      return !!force;
    };
  })();
  var requestFrame = window.requestAnimationFrame || window.webkitRequestAnimationFrame || function (callback) { return setTimeout(function () { callback(Date.now()); }, 33); };

  var ICONS = {
    check: '<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>',
    refresh: '<svg viewBox="0 0 24 24"><path d="M17.65 6.35c-1.63-1.63-3.94-2.57-6.48-2.31-3.67.37-6.69 3.35-7.1 7.02C3.52 15.91 7.27 20 12 20c3.19 0 5.93-1.87 7.21-4.56.32-.67-.16-1.44-.9-1.44-.37 0-.72.2-.88.53-1.13 2.43-3.84 3.97-6.8 3.31-2.22-.49-4.01-2.3-4.48-4.52C5.31 9.44 8.26 6 12 6c1.66 0 3.14.69 4.22 1.78l-1.51 1.51c-.63.63-.19 1.71.7 1.71H19c.55 0 1-.45 1-1V6.41c0-.89-1.08-1.34-1.71-.71l-.64.65z"/></svg>',
    settings: '<svg viewBox="0 0 24 24"><path d="M19.43 12.98c.04-.32.07-.64.07-.98 0-.34-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.09-.16-.26-.25-.44-.25-.06 0-.12.01-.17.03l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.06-.02-.12-.03-.18-.03-.17 0-.34.09-.43.25l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98 0 .33.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.09.16.26.25.44.25.06 0 .12-.01.17-.03l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.06.02.12.03.18.03.17 0 .34-.09.43-.25l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zm-1.98-1.71c.04.31.05.52.05.73 0 .21-.02.43-.05.73l-.14 1.13.89.7 1.08.84-.7 1.21-1.27-.51-1.04-.42-.9.68c-.43.32-.84.56-1.25.73l-1.06.43-.16 1.13-.2 1.35h-1.4l-.19-1.35-.16-1.13-1.06-.43c-.43-.18-.83-.41-1.23-.71l-.91-.7-1.06.43-1.27.51-.7-1.21 1.08-.84.89-.7-.14-1.13c-.03-.31-.05-.54-.05-.74s.02-.43.05-.73l.14-1.13-.89-.7-1.08-.84.7-1.21 1.27.51 1.04.42.9-.68c.43-.32.84-.56 1.25-.73l1.06-.43.16-1.13.2-1.35h1.39l.19 1.35.16 1.13 1.06.43c.43.18.83.41 1.23.71l.91.7 1.06-.43 1.27-.51.7 1.21-1.07.85-.89.7.14 1.13zM12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M19 11H7.83l4.88-4.88c.39-.39.39-1.03 0-1.42-.39-.39-1.02-.39-1.41 0l-6.59 6.59c-.39.39-.39 1.02 0 1.41l6.59 6.59c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L7.83 13H19c.55 0 1-.45 1-1s-.45-1-1-1z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 6.82v10.36c0 .79.87 1.27 1.54.84l8.14-5.18c.62-.39.62-1.29 0-1.69L9.54 5.98C8.87 5.55 8 6.03 8 6.82z"/></svg>',
    game: '<svg viewBox="0 0 24 24"><path d="M5 11h4c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2zm0 10h4c1.1 0 2-.9 2-2v-4c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2zM13 5v4c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2zm2 16h4c1.1 0 2-.9 2-2v-4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2z"/></svg>',
    sound: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm7-.17v6.34L7.83 13H5v-2h2.83L10 8.83zM16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77 0-4.28-2.99-7.86-7-8.77z"/></svg>',
    rules: '<svg viewBox="0 0 24 24"><path d="M17.5,4.5c-1.95,0-4.05,0.4-5.5,1.5c-1.45-1.1-3.55-1.5-5.5-1.5c-1.45,0-2.99,0.22-4.28,0.79C1.49,5.62,1,6.33,1,7.14 l0,11.28c0,1.3,1.22,2.26,2.48,1.94C4.46,20.11,5.5,20,6.5,20c1.56,0,3.22,0.26,4.56,0.92c0.6,0.3,1.28,0.3,1.87,0 c1.34-0.67,3-0.92,4.56-0.92c1,0,2.04,0.11,3.02,0.36c1.26,0.33,2.48-0.63,2.48-1.94l0-11.28c0-0.81-0.49-1.52-1.22-1.85 C20.49,4.72,18.95,4.5,17.5,4.5z M21,17.23c0,0.63-0.58,1.09-1.2,0.98c-0.75-0.14-1.53-0.2-2.3-0.2c-1.7,0-4.15,0.65-5.5,1.5V8 c1.35-0.85,3.8-1.5,5.5-1.5c0.92,0,1.83,0.09,2.7,0.28c0.46,0.1,0.8,0.51,0.8,0.98V17.23z"/><path d="M13.98,11.01c-0.32,0-0.61-0.2-0.71-0.52c-0.13-0.39,0.09-0.82,0.48-0.94c1.54-0.5,3.53-0.66,5.36-0.45 c0.41,0.05,0.71,0.42,0.66,0.83c-0.05,0.41-0.42,0.71-0.83,0.66c-1.62-0.19-3.39-0.04-4.73,0.39 C14.13,10.99,14.05,11.01,13.98,11.01z"/><path d="M13.98,13.67c-0.32,0-0.61-0.2-0.71-0.52c-0.13-0.39,0.09-0.82,0.48-0.94c1.53-0.5,3.53-0.66,5.36-0.45 c0.41,0.05,0.71,0.42,0.66,0.83c-0.05,0.41-0.42,0.71-0.83,0.66c-1.62-0.19-3.39-0.04-4.73,0.39 C14.13,13.66,14.05,13.67,13.98,13.67z"/><path d="M13.98,16.33c-0.32,0-0.61-0.2-0.71-0.52c-0.13-0.39,0.09-0.82,0.48-0.94c1.53-0.5,3.53-0.66,5.36-0.45 c0.41,0.05,0.71,0.42,0.66,0.83c-0.05,0.41-0.42,0.7-0.83,0.66c-1.62-0.19-3.39-0.04-4.73,0.39 C14.13,16.32,14.05,16.33,13.98,16.33z"/></svg>',
    feedback: '<svg viewBox="0 0 24 24"><path d="M20 4v12H5.17L4 17.17V4h16m0-2H4c-1.1 0-2 .9-2 2v15.59c0 .89 1.08 1.34 1.71.71L6 18h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>',
    privacy: '<svg viewBox="0 0 24 24"><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm6 9.09c0 4-2.55 7.7-6 8.83-3.45-1.13-6-4.82-6-8.83v-4.7l6-2.25 6 2.25v4.7z"/></svg>'
  };

  var PREFIX = 'codewords.tv.';
  var PICTURES_URL = 'https://codewordparty.com/codewords-pictures/';
  var CAPTAIN_URL = 'https://codewordparty.com/c';
  var FEEDBACK_LINK = 'mailto:kulapps96@gmail.com';
  var PRIVACY_URL = 'https://codewordparty.com/privacy/';
  var MEASUREMENT_ID = 'G-CK59GN9QYL';
  var SPLASH_HOLD = 2600;
  var FLIP_DURATION = 850;
  var WARNING_SECONDS = 10;
  var GAMES_BEFORE_FIRST_AD = 4;

  var OPTIONS = {
    language: ['russian', 'english'],
    boardSize: ['fourByFour', 'fiveByFive'],
    gameMode: ['teams', 'couple'],
    cardContent: ['words', 'pictures'],
    coupleDifficulty: ['warmUp', 'easy', 'normal', 'hard'],
    turnTimer: ['off', 'threeMinutes', 'fiveMinutes', 'sevenMinutes'],
    isSoundOn: [true, false],
    isHolidayModeOn: [true, false],
    isReducedMotion: [false, true]
  };
  var DEFAULTS = {
    language: 'russian', boardSize: 'fourByFour', gameMode: 'teams', cardContent: 'words',
    coupleDifficulty: 'normal', turnTimer: 'off', isSoundOn: true, isHolidayModeOn: true, isReducedMotion: false
  };
  var TIMER_MINUTES = { off: 0, threeMinutes: 3, fiveMinutes: 5, sevenMinutes: 7 };
  var SIDE = { fourByFour: 4, fiveByFive: 5 };
  var COMPOSITION = {
    fourByFour: [['r', 6], ['b', 5], ['n', 4], ['k', 1]],
    fiveByFive: [['r', 9], ['b', 8], ['n', 7], ['k', 1]]
  };
  var COUPLE_QUOTAS = {
    fourByFour: [['g', 'g', 2], ['g', 'n', 3], ['g', 'k', 1], ['n', 'g', 3], ['k', 'g', 1], ['n', 'n', 5], ['k', 'k', 1]],
    fiveByFive: [['g', 'g', 3], ['g', 'n', 5], ['g', 'k', 1], ['n', 'g', 5], ['k', 'g', 1], ['n', 'n', 7], ['n', 'k', 1], ['k', 'n', 1], ['k', 'k', 1]]
  };
  var COUPLE_TURNS = {
    fourByFour: { warmUp: 10, easy: 7, normal: 6, hard: 5 },
    fiveByFive: { warmUp: 15, easy: 11, normal: 9, hard: 7 }
  };
  var OTHER = { red: 'blue', blue: 'red' };
  var TEAM_CODE = { red: 'r', blue: 'b' };
  var SWATCHES = {
    r: ['#D4483F', '#F08A82'], b: ['#3F7ED4', '#8FB8EF'], n: ['#B3AEA6', '#CFCAC2'],
    k: ['#0D0A10', '#4A4152'], g: ['#3E9F5E', '#86D19D']
  };

  function $(id) { return document.getElementById(id); }
  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }
  function escapeHtml(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function shuffled(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var item = copy[i]; copy[i] = copy[j]; copy[j] = item;
    }
    return copy;
  }
  function range(count) { var out = []; for (var i = 0; i < count; i++) out.push(i); return out; }

  var storage = {
    get: function (key) {
      try { var raw = window.localStorage.getItem(PREFIX + key); return raw == null ? null : JSON.parse(raw); } catch (e) { return null; }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) {}
    }
  };

  var settings = {};
  Object.keys(DEFAULTS).forEach(function (key) {
    var stored = storage.get(key);
    settings[key] = OPTIONS[key].indexOf(stored) >= 0 ? stored : DEFAULTS[key];
  });
  function saveSetting(key, value) { settings[key] = value; storage.set(key, value); }

  function languageCode() { return settings.language === 'english' ? 'en' : 'ru'; }
  function t(key, params) {
    var text = STRINGS[languageCode()][key];
    if (text == null) text = STRINGS.ru[key] || key;
    if (params) Object.keys(params).forEach(function (name) { text = text.split('{' + name + '}').join(params[name]); });
    return text;
  }
  function tx(key, params) { return escapeHtml(t(key, params)); }

  var analytics = (function () {
    var isReady = false;
    try {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', MEASUREMENT_ID, { app_variant: 'html_tv' });
      var script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
      document.head.appendChild(script);
      isReady = true;
    } catch (e) {}
    return function (name, parameters) {
      if (!isReady) return;
      try { parameters.app_variant = 'html_tv'; window.gtag('event', name, parameters); } catch (e) {}
    };
  })();
  var reportedErrors = 0;
  function reportError(message, where) {
    if (reportedErrors >= 5) return;
    reportedErrors++;
    var userAgent = navigator.userAgent;
    analytics('app_error', {
      message: String(message).slice(0, 100), where: String(where || '').slice(0, 100),
      user_agent_start: userAgent.slice(0, 100), user_agent_end: userAgent.slice(100, 200)
    });
    if (/[?&]debug/.test(location.search)) {
      var box = document.getElementById('debugErrors') || document.body.appendChild(el('div', 'debug-errors'));
      box.id = 'debugErrors';
      box.appendChild(el('div', '', escapeHtml(message + ' @ ' + where)));
    }
  }
  window.onerror = function (message, source, line, column) {
    reportError(message, String(source).split('/').pop() + ':' + line + ':' + column);
  };

  var audio = { context: null, buffers: {}, raw: {} };
  ['hit', 'miss', 'black_word', 'victory'].forEach(function (name) {
    if (!window.fetch) return;
    fetch('sounds/' + name + '.wav').then(function (response) { return response.arrayBuffer(); })
      .then(function (buffer) { audio.raw[name] = buffer; decodeSound(name); }).catch(function () {});
  });
  function decodeSound(name) {
    if (!audio.context || !audio.raw[name] || audio.buffers[name]) return;
    var raw = audio.raw[name];
    audio.raw[name] = null;
    try { audio.context.decodeAudioData(raw, function (buffer) { audio.buffers[name] = buffer; }, function () {}); } catch (e) {}
  }
  function unlockAudio() {
    try {
      if (audio.context) { if (audio.context.state === 'suspended') audio.context.resume(); return; }
      var Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) return;
      audio.context = new Context();
      Object.keys(audio.raw).forEach(decodeSound);
    } catch (e) {}
  }
  function playEffect(name) {
    if (!settings.isSoundOn) return;
    try {
      var buffer = audio.buffers[name];
      if (!audio.context || !buffer) return;
      var source = audio.context.createBufferSource();
      source.buffer = buffer;
      source.connect(audio.context.destination);
      source.start(0);
    } catch (e) {}
  }

  function encodePayload(codes, values) {
    var binary = unescape(encodeURIComponent(codes.join('') + '|' + values.join('|')));
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
  }
  function qrSvg(text) {
    if (typeof qrcode !== 'function') return '';
    var qr = qrcode(0, 'L');
    qr.addData(text, 'Byte');
    qr.make();
    var count = qr.getModuleCount(), path = '';
    for (var row = 0; row < count; row++) {
      for (var column = 0; column < count; column++) {
        if (!qr.isDark(row, column)) continue;
        var start = column;
        while (column + 1 < count && qr.isDark(row, column + 1)) column++;
        path += 'M' + start + ' ' + row + 'h' + (column - start + 1) + 'v1h-' + (column - start + 1) + 'z';
      }
    }
    return '<svg viewBox="0 0 ' + count + ' ' + count + '" shape-rendering="crispEdges"><rect width="' + count + '" height="' + count + '" fill="#E8DDC8"/><path fill="#17111B" d="' + path + '"/></svg>';
  }
  function qrBlock(link) { return '<div class="qr"><div class="qr-box">' + qrSvg(link) + '</div></div>'; }
  function qrButton(link, title) {
    return '<div class="qr ring lift-btn" data-qr="' + escapeHtml(link) + '" data-qr-title="' + escapeHtml(title) + '"><div class="qr-box">' + qrSvg(link) + '</div></div>';
  }
  function bindQrButtons(root) {
    var nodes = root.querySelectorAll('[data-qr]');
    for (var i = 0; i < nodes.length; i++) {
      (function (node) {
        focusable(node, function () { expandedQrDialog(node.getAttribute('data-qr'), node.getAttribute('data-qr-title')); });
      })(nodes[i]);
    }
  }
  function expandedQrDialog(link, title) {
    var scope = openDialog(
      '<div class="qr-dialog-title">' + escapeHtml(title) + '</div>' + qrBlock(link) + dialogButton(t('commonClose'), 'qr-close', 'close'),
      'qr-dialog',
      function () {},
      'close',
      { close: function (s) { s.close(); } }
    );
    return scope;
  }

  function bezier(x1, y1, x2, y2) {
    function a(p1, p2) { return 1 - 3 * p2 + 3 * p1; }
    function b(p1, p2) { return 3 * p2 - 6 * p1; }
    function c(p1) { return 3 * p1; }
    function calc(t, p1, p2) { return ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t; }
    function slope(t, p1, p2) { return 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1); }
    return function (x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      var t = x;
      for (var i = 0; i < 8; i++) {
        var s = slope(t, x1, x2);
        if (Math.abs(s) < 1e-6) break;
        t -= (calc(t, x1, x2) - x) / s;
      }
      return calc(t, y1, y2);
    };
  }
  var flipCurve = bezier(0.3, 0.7, 0.4, 1);
  function keyframeValue(values, t) {
    var weights = [0.55, 0.25, 0.2], start = 0;
    for (var i = 0; i < 3; i++) {
      var end = start + weights[i];
      if (t <= end || i === 2) {
        var local = (t - start) / weights[i];
        return values[i] + (values[i + 1] - values[i]) * flipCurve(Math.max(0, Math.min(1, local)));
      }
      start = end;
    }
    return values[3];
  }
  var FLIP_FRAMES = range(41).map(function (i) {
    var t = i / 40, rotation = keyframeValue([90, -10, 4, 0], t), scale = keyframeValue([0.94, 1.05, 0.99, 1], t);
    return { offset: t, transform: 'scale(' + (scale * Math.cos(rotation * Math.PI / 180)).toFixed(4) + ',' + scale.toFixed(4) + ')' };
  });
  var DIM_FRAMES = [{ offset: 0, opacity: 1 }, { offset: 0.6, opacity: 1, easing: 'ease' }, { offset: 1, opacity: 0.72 }];

  var stage = $('stage');
  function fitStage() {
    var width = window.innerWidth, height = window.innerHeight, scale = Math.min(width / 1920, height / 1080);
    var transform = 'translate(' + ((width - 1920 * scale) / 2) + 'px,' + ((height - 1080 * scale) / 2) + 'px) scale(' + scale + ')';
    stage.style.webkitTransform = transform;
    stage.style.transform = transform;
  }
  fitStage();
  window.addEventListener('resize', fitStage);
  function applyMotion() { document.body.classList.toggle('reduced', settings.isReducedMotion); }
  applyMotion();
  function isAnimated() { return !settings.isReducedMotion; }

  var scopes = [];
  function currentScope() { return scopes[scopes.length - 1] || null; }
  function pushScope(scope) {
    scope.focused = null;
    scope.last = null;
    scopes.push(scope);
    onCoveredChanged();
    return scope;
  }
  function removeScope(scope) {
    var index = scopes.indexOf(scope);
    if (index >= 0) scopes.splice(index, 1);
    var top = currentScope();
    if (top) {
      if (top.focused && !isFocusable(top.focused, top)) { top.focused.classList.remove('focused'); top.focused = null; }
      if (!top.focused) setFocus(top.defaultFocus ? top.defaultFocus() : focusables(top)[0], top);
    }
    onCoveredChanged();
  }
  function isFocusable(node, scope) { return focusables(scope).indexOf(node) >= 0; }
  function focusables(scope) {
    var list = scope.root.querySelectorAll('[data-f]'), out = [];
    for (var i = 0; i < list.length; i++) if (list[i].offsetParent !== null) out.push(list[i]);
    return out;
  }
  function setFocus(node, scope) {
    scope = scope || currentScope();
    if (!scope || scope.focused === node) return;
    if (scope.focused) scope.focused.classList.remove('focused');
    scope.focused = node || null;
    if (node) node.classList.add('focused');
    if (node && node._onFocus) node._onFocus();
    if (scope.onFocusChanged) scope.onFocusChanged();
  }
  function plainRect(node) {
    var wasFocused = node.classList.contains('focused');
    if (wasFocused) {
      var transition = node.style.transition;
      node.style.transition = 'none';
      node.classList.remove('focused');
      var rect = node.getBoundingClientRect();
      node.classList.add('focused');
      void node.offsetWidth;
      node.style.transition = transition;
      return rect;
    }
    return node.getBoundingClientRect();
  }
  var OPPOSITE = { left: 'right', right: 'left', up: 'down', down: 'up' };
  function nearest(current, items, direction, filter) {
    var c = plainRect(current), vertical = direction === 'up' || direction === 'down', best = null, bestScore = null;
    var ccx = (c.left + c.right) / 2, ccy = (c.top + c.bottom) / 2;
    items.forEach(function (node) {
      if (node === current || (filter && !filter(node))) return;
      var r = plainRect(node), cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
      var isAhead = direction === 'up' ? cy <= c.top + 1 : direction === 'down' ? cy >= c.bottom - 1 : direction === 'left' ? cx <= c.left + 1 : cx >= c.right - 1;
      if (!isAhead) return;
      var isInBand = vertical ? (r.left < c.right && r.right > c.left) : (r.top < c.bottom && r.bottom > c.top);
      var axis = direction === 'up' ? c.top - r.bottom : direction === 'down' ? r.top - c.bottom : direction === 'left' ? c.left - r.right : r.left - c.right;
      var cross = vertical ? Math.abs(cx - ccx) : Math.abs(cy - ccy);
      var score = isInBand ? [0, axis, cross] : [1, Math.sqrt((cx - ccx) * (cx - ccx) + (cy - ccy) * (cy - ccy)), 0];
      if (!bestScore || score[0] < bestScore[0] || (score[0] === bestScore[0] && (score[1] < bestScore[1] - 0.5 || (Math.abs(score[1] - bestScore[1]) <= 0.5 && score[2] < bestScore[2])))) {
        best = node;
        bestScore = score;
      }
    });
    return best;
  }
  function move(direction) {
    var scope = currentScope();
    if (!scope) return;
    var current = scope.focused, items = focusables(scope);
    if (!current || items.indexOf(current) < 0) { setFocus(items[0], scope); return; }
    var last = scope.last;
    if (last && last.direction === OPPOSITE[direction] && last.target === current && last.origin !== current && items.indexOf(last.origin) >= 0) {
      scope.last = { origin: current, target: last.origin, direction: direction };
      setFocus(last.origin, scope);
      return;
    }
    var target = scope.moveOverride ? scope.moveOverride(current, direction, items) : null;
    if (!target) target = nearest(current, items, direction);
    if (target) {
      scope.last = { origin: current, target: target, direction: direction };
      setFocus(target, scope);
    }
  }
  function activate(node) { if (node && node._activate) node._activate(); }
  function focusable(node, onActivate, onFocus) {
    node.setAttribute('data-f', '');
    node._activate = onActivate;
    if (onFocus) node._onFocus = onFocus;
    return node;
  }

  function openDialog(html, className, onClose, autofocusAction, handlers) {
    var backdrop = el('div', 'backdrop', '<div class="dialog ' + className + '">' + html + '</div>');
    stage.appendChild(backdrop);
    var scope = {
      root: backdrop,
      isDialog: true,
      back: function () { scope.close(scope.backValue); },
      close: function (value) {
        if (scope.isClosed) return;
        scope.isClosed = true;
        backdrop.classList.remove('open');
        setTimeout(function () { if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop); }, isAnimated() ? 300 : 0);
        removeScope(scope);
        onClose(value);
      }
    };
    pushScope(scope);
    var buttons = backdrop.querySelectorAll('[data-act]');
    for (var i = 0; i < buttons.length; i++) {
      (function (button) {
        focusable(button, function () { handlers[button.getAttribute('data-act')](scope); });
      })(buttons[i]);
    }
    void backdrop.offsetWidth;
    backdrop.classList.add('open');
    setFocus(backdrop.querySelector('[data-act="' + autofocusAction + '"]'), scope);
    return scope;
  }
  function dialogButton(label, classes, action) {
    return '<button class="btv ring lift-btn ' + classes + '" data-act="' + action + '">' + escapeHtml(label) + '</button>';
  }
  function dialogOption(label, action, dotColor) {
    return '<button class="btv ring lift-flat opt" data-act="' + action + '">' +
      (dotColor ? '<i class="opt-dot" style="background:' + dotColor + '"></i>' : '') + '<span>' + escapeHtml(label) + '</span></button>';
  }
  function confirmDialog(options, onConfirm) {
    var scope = openDialog(
      '<div class="cf-title">' + escapeHtml(options.title) + '</div><div class="cf-body">' + escapeHtml(options.body) + '</div><div class="dlg-list">' +
        dialogOption(options.cancel, 'cancel') + dialogOption(options.confirm, 'ok') + '</div>',
      'confirm',
      function (isConfirmed) { if (isConfirmed) onConfirm(); },
      'cancel',
      { ok: function (s) { s.close(true); }, cancel: function (s) { s.close(false); } }
    );
    scope.backValue = false;
    return scope;
  }
  function resultDialog(content, onClose) {
    var cards = '<i class="tilt-a" style="background:' + content.cardColor + '"></i><i class="tilt-b" style="background:' + content.cardColor + '"></i><i class="tilt-c" style="background:' + content.cardColor + '"></i>';
    var scope = openDialog(
      '<div class="tilted">' + cards + '</div><div class="res-kicker">' + tx('boardGameOver') + '</div>' +
        '<div class="res-title" style="color:' + content.titleColor + '">' + escapeHtml(content.title) + '</div>' +
        '<div class="res-reason" style="background:' + content.reasonFill + '">' + escapeHtml(content.reason) + '</div>' +
        '<div class="dlg-list">' + dialogOption(t('boardNewGame'), 'new', content.team ? (content.team === 'red' ? '#D4483F' : '#3F7ED4') : null) +
        dialogOption(t('boardViewBoard'), 'view') + '</div>',
      'result',
      onClose,
      'new',
      { 'new': function (s) { s.close(true); }, view: function (s) { s.close(false); } }
    );
    scope.backValue = false;
    return scope;
  }

  var game = null;
  var gameScope = null;
  var ticker = null;

  function wordValue(word) {
    if (game.content === 'pictures') return word.picture;
    return word.pair[languageCode() === 'en' ? 1 : 0];
  }
  function pictureUrlOf(word) { return game.content === 'pictures' ? PICTURES_URL + word.picture + '.webp' : null; }
  function contentParameter() { return game.content === 'pictures' ? '&pic=1' : ''; }
  function dealWords(count, side) {
    var isHoliday = settings.isHolidayModeOn;
    var pairs = isHoliday
      ? shuffled(shuffled(HOLIDAY_WORDS).slice(0, side).concat(shuffled(WORDS).slice(0, count - side)))
      : shuffled(WORDS).slice(0, count);
    var pictures = [];
    if (settings.cardContent === 'pictures') {
      if (isHoliday) {
        var holidayIds = shuffled(HOLIDAY_PICTURE_IDS).slice(0, side);
        var regularIds = shuffled(PICTURE_IDS.filter(function (id) { return HOLIDAY_PICTURE_IDS.indexOf(id) < 0; }));
        pictures = shuffled(holidayIds.concat(regularIds.slice(0, count - holidayIds.length)));
      } else {
        pictures = shuffled(PICTURE_IDS).slice(0, count);
      }
    }
    return pairs.map(function (pair, position) { return { pair: pair, picture: pictures[position] }; });
  }

  function dealTeams() {
    var side = SIDE[settings.boardSize], count = side * side, types = [];
    COMPOSITION[settings.boardSize].forEach(function (entry) { for (var i = 0; i < entry[1]; i++) types.push(entry[0]); });
    types = shuffled(types);
    var words = dealWords(count, side);
    words.forEach(function (word, index) { word.type = types[index]; });
    game = {
      mode: 'teams', size: settings.boardSize, side: side, content: settings.cardContent, words: words,
      revealed: {}, revealedCount: 0, turn: 'red', result: null, isResultDismissed: false, turnReveals: 0,
      timer: settings.turnTimer, secondsLeft: TIMER_MINUTES[settings.turnTimer] * 60, startedAt: Date.now()
    };
    analytics('game_started', { board_size: game.size, card_content: game.content, turn_timer: game.timer });
  }
  function dealCouple() {
    var side = SIDE[settings.boardSize], count = side * side, keys = [];
    COUPLE_QUOTAS[settings.boardSize].forEach(function (quota) { for (var i = 0; i < quota[2]; i++) keys.push([quota[0], quota[1]]); });
    keys = shuffled(keys);
    var words = dealWords(count, side);
    words.forEach(function (word, index) { word.keys = { 1: keys[index][0], 2: keys[index][1] }; });
    game = {
      mode: 'couple', size: settings.boardSize, side: side, content: settings.cardContent, difficulty: settings.coupleDifficulty,
      words: words, found: {}, misses: { 1: {}, 2: {} }, clueGiver: 1, turnsLeft: COUPLE_TURNS[settings.boardSize][settings.coupleDifficulty],
      result: null, isResultDismissed: false, turnReveals: 0, startedAt: Date.now()
    };
    analytics('couple_game_started', { board_size: game.size, difficulty: game.difficulty, card_content: game.content });
  }
  function deal() { if (settings.gameMode === 'couple') dealCouple(); else dealTeams(); }

  function isGameOver() { return game.result != null; }
  function isBoardExposed() { return isGameOver() && game.isResultDismissed; }
  function teamWordsLeft(team) {
    var count = 0;
    game.words.forEach(function (word, index) { if (word.type === TEAM_CODE[team] && !game.revealed[index]) count++; });
    return count;
  }
  function isAgent(word) { return word.keys[1] === 'g' || word.keys[2] === 'g'; }
  function isAssassin(word) { return word.keys[1] === 'k' || word.keys[2] === 'k'; }
  function agentsLeft() {
    var count = 0;
    game.words.forEach(function (word, index) { if (isAgent(word) && !game.found[index]) count++; });
    return count;
  }
  function agentsLeftOf(player) {
    var count = 0;
    game.words.forEach(function (word, index) { if (word.keys[player] === 'g' && !game.found[index]) count++; });
    return count;
  }
  function isSuddenDeath() { return game.turnsLeft === 0 && !isGameOver(); }
  function isBothMissed(index) { return !!game.misses[1][index] && !!game.misses[2][index]; }
  function isRedealConfirmNeeded() {
    if (!game || isGameOver()) return false;
    if (game.mode === 'teams') return game.revealedCount > 0;
    return Object.keys(game.found).length > 0 || Object.keys(game.misses[1]).length > 0 || Object.keys(game.misses[2]).length > 0;
  }
  function isEndTurnConfirmNeeded() {
    if (game.mode === 'teams') return !isGameOver() && game.turnReveals === 0;
    return !isGameOver() && !isSuddenDeath() && game.turnReveals === 0;
  }
  function linkOfTeams() {
    var codes = game.words.map(function (word) { return word.type; });
    return CAPTAIN_URL + '#g=' + encodePayload(codes, game.words.map(wordValue)) + '&loc=' + languageCode() + contentParameter();
  }
  function linkOfPlayer(player) {
    var codes = game.words.map(function (word) { return word.keys[player]; });
    return CAPTAIN_URL + '#d=' + encodePayload(codes, game.words.map(wordValue)) + '&p=' + player + '&loc=' + languageCode() + contentParameter();
  }

  function cardViewOf(index) {
    var word = game.words[index];
    if (game.mode === 'teams') {
      return { isUp: isBoardExposed() || !!game.revealed[index], isDimmed: !!game.revealed[index], face: word.type, marker: null };
    }
    var exposed = isBoardExposed(), bothMissed = isBothMissed(index), isFound = !!game.found[index];
    var isUp = exposed || isFound || bothMissed;
    var isDimmed = isFound || bothMissed || (!isGameOver() && !isSuddenDeath() && !!game.misses[game.clueGiver][index]);
    var face = isFound ? 'g' : exposed && isAgent(word) ? 'g' : exposed && isAssassin(word) ? 'k' : 'n';
    var marker = null;
    if (!isUp && !bothMissed) {
      if (game.misses[1][index]) marker = 1;
      else if (game.misses[2][index]) marker = 2;
    }
    return { isUp: isUp, isDimmed: isDimmed, face: face, marker: marker };
  }

  var view = null;

  function buildGameScreen() {
    if (view) {
      if (view.root.parentNode) view.root.parentNode.removeChild(view.root);
      var index = scopes.indexOf(gameScope);
      if (index >= 0) scopes.splice(index, 1);
    }
    var isTeams = game.mode === 'teams';
    var root = el('div', 'screen game');
    root.innerHTML =
      (isTeams ? '<div class="amb red" id="ambRed"></div><div class="amb blue" id="ambBlue"></div>' : '') +
      '<div class="decor" id="decor"></div>' +
      '<div class="layout">' +
        '<div class="header">' +
          '<button class="btv ring lift-btn" id="redeal">' + ICONS.refresh + '<span id="redealLabel"></span></button>' +
          '<div class="status" id="status"></div>' +
          '<button class="btv ring lift-btn icon-only" id="openSettings">' + ICONS.settings + '</button>' +
        '</div>' +
        '<div class="main"><div class="grid" id="grid"></div><div class="aside" id="aside"></div></div>' +
      '</div>';
    stage.insertBefore(root, stage.firstChild);
    view = { root: root, mode: game.mode, cards: [], side: 0, lastActive: null, garlandTeam: undefined };
    buildDecor($('decor'), false);
    focusable($('redeal'), redeal);
    focusable($('openSettings'), openSettings);
    if (isTeams) {
      $('status').innerHTML =
        '<div class="scoreboard">' +
          '<div class="chip-outer" id="chipRed"><div><div class="chip red"><div class="stack"><i class="mini back"></i><i class="mini front"></i></div><div class="val" id="redLeft"></div></div></div></div>' +
          '<div class="vs" id="versus"></div>' +
          '<div class="chip-outer" id="chipBlue"><div><div class="chip blue"><div class="stack"><i class="mini back"></i><i class="mini front"></i></div><div class="val" id="blueLeft"></div></div></div></div>' +
          '<div class="bar-track red" id="barTrack"><div class="bar"></div></div>' +
        '</div>';
      $('aside').innerHTML =
        '<div class="panel captains"><div class="cap-title" id="capTitle"></div><div id="capQr"></div><div class="cap-hint" id="capHint"></div></div>' +
        '<div id="turnPanel"><div class="turn-label" id="turnLabel"></div><div class="countdown hidden" id="countdown"></div>' +
          '<button class="btv ring lift-btn accent end-turn" id="endTurn"><span id="endTurnLabel"></span></button>' +
          '<div class="remote"><div class="key">' + ICONS.play + '</div><span id="remoteHint"></span></div></div>' +
        '<div class="note hidden" id="notePanel"><div class="note-title" id="noteTitle"></div><div class="note-body" id="noteBody"></div></div>';
    } else {
      $('status').innerHTML =
        '<div class="couple-status"><div class="cs-chip agents"><div class="cs-label" id="agentsLabel"></div><div class="cs-value" id="agentsValue"></div></div>' +
        '<div class="cs-chip turns" id="turnsChip"><div class="cs-label" id="turnsLabel"></div><div class="cs-value" id="turnsValue"></div></div></div>';
      $('aside').innerHTML =
        '<div class="panel keys" id="keysPanel"></div>' +
        '<div id="turnPanel"><div class="turn-label" id="turnLabel" style="color:#E3B23C"></div>' +
          '<button class="btv ring lift-btn accent end-turn" id="endTurn"><span id="endTurnLabel"></span></button>' +
          '<div class="remote"><div class="key">' + ICONS.play + '</div><span id="remoteHint"></span></div></div>' +
        '<div class="note hidden" id="notePanel"><div class="note-title" id="noteTitle"></div><div class="note-body" id="noteBody"></div></div>';
    }
    focusable($('endTurn'), endTurn);
    gameScope = {
      root: root,
      back: confirmExit,
      defaultFocus: function () { return view.cards.length ? view.cards[0].root : null; },
      moveOverride: function (current, direction) {
        if (direction !== 'right' || !current._cardIndex && current._cardIndex !== 0) return null;
        if (current._cardIndex % view.side !== view.side - 1) return null;
        var aside = $('aside'), origin = plainRect(current), originY = (origin.top + origin.bottom) / 2, best = null, bestGap = 0;
        focusables(gameScope).forEach(function (node) {
          if (!aside.contains(node)) return;
          var rect = plainRect(node), gap = Math.abs((rect.top + rect.bottom) / 2 - originY);
          if (!best || gap < bestGap) { best = node; bestGap = gap; }
        });
        return best;
      },
      onFocusChanged: function () { view.cards.forEach(applyDim); }
    };
    scopes.unshift(gameScope);
    gameScope.focused = null;
    gameScope.last = null;
  }

  function buildGrid() {
    var grid = $('grid'), side = game.side, count = side * side;
    grid.className = 'grid s' + side;
    grid.innerHTML = '';
    view.cards = [];
    view.side = side;
    for (var i = 0; i < count; i++) {
      var root = el('div', 'card ring lift-card', '<div class="flip"><div class="face"><div class="content"></div></div></div>');
      var flip = root.firstChild, face = flip.firstChild, content = face.firstChild;
      root._cardIndex = i;
      (function (index) { focusable(root, function () { tapCard(index); }); })(i);
      grid.appendChild(root);
      view.cards.push({ root: root, flip: flip, face: face, content: content, isUp: false, isDimmed: false, animations: null, value: null, pictureUrl: null, marker: null });
    }
    layoutGrid();
  }
  function layoutGrid() {
    var grid = $('grid'), side = view.side, gap = side === 5 ? 22 : 28;
    var width = (grid.clientWidth - gap * (side - 1)) / side, height = (grid.clientHeight - gap * (side - 1)) / side;
    view.cards.forEach(function (card, index) {
      var style = card.root.style, column = index % side, row = Math.floor(index / side);
      style.left = (column * (width + gap)) + 'px';
      style.top = (row * (height + gap)) + 'px';
      style.width = width + 'px';
      style.height = height + 'px';
    });
  }

  function applyDim(card) {
    card.flip.style.opacity = card.isDimmed && !card.root.classList.contains('focused') ? '0.72' : '';
  }

  function renderCards(isFlipAllowed) {
    var fontSize = game.side === 5 ? 26 : 34, needsFit = false;
    view.cards.forEach(function (card, index) {
      var word = game.words[index], state = cardViewOf(index), value = wordValue(word), pictureUrl = pictureUrlOf(word);
      if (card.value !== value || card.pictureUrl !== pictureUrl) {
        card.value = value;
        card.pictureUrl = pictureUrl;
        card.content.innerHTML = pictureUrl
          ? '<img class="pic" alt="" src="' + pictureUrl + '" onerror="this.style.visibility=\'hidden\'">'
          : '<div class="plate"><span class="word" style="font-size:' + fontSize + 'px">' + escapeHtml(value) + '</span></div>';
        card.marker = null;
        needsFit = true;
      }
      if (card.marker !== state.marker) {
        var existing = card.content.querySelector('.marker');
        if (existing) existing.parentNode.removeChild(existing);
        if (state.marker) card.content.appendChild(el('div', 'marker', String(state.marker)));
        card.marker = state.marker;
      }
      card.face.className = 'face t-' + state.face + (state.isUp ? ' up' : '');
      if (card.animations && !state.isUp) { card.animations.forEach(function (animation) { animation.cancel(); }); card.animations = null; }
      if (state.isUp && !card.isUp && isFlipAllowed && isAnimated() && card.flip.animate) {
        card.animations = [card.flip.animate(FLIP_FRAMES, { duration: FLIP_DURATION })];
        if (state.isDimmed && !card.root.classList.contains('focused')) card.animations.push(card.flip.animate(DIM_FRAMES, { duration: FLIP_DURATION }));
      }
      card.isUp = state.isUp;
      card.isDimmed = state.isDimmed;
      applyDim(card);
    });
    if (needsFit) fitWords();
  }

  function fitWords() {
    if (!view) return;
    var base = game.side === 5 ? 26 : 34, plates = [];
    view.cards.forEach(function (card) {
      var word = card.content.querySelector('.word');
      if (word) { word.style.fontSize = base + 'px'; plates.push({ word: word, plate: word.parentNode }); }
    });
    var sizes = plates.map(function (entry) { return { width: entry.word.offsetWidth, available: entry.plate.clientWidth - 12 }; });
    plates.forEach(function (entry, index) {
      var size = sizes[index];
      if (size.width > size.available && size.width > 0) entry.word.style.fontSize = (base * size.available / size.width) + 'px';
    });
  }

  function renderTeamsStatus() {
    var active = game.result ? game.result.winner : game.turn;
    $('ambRed').classList.toggle('on', active === 'red');
    $('ambBlue').classList.toggle('on', active === 'blue');
    ['red', 'blue'].forEach(function (team) {
      var outer = $(team === 'red' ? 'chipRed' : 'chipBlue'), isActive = team === active;
      outer.classList.toggle('active', isActive);
      if (isActive && view.lastActive && view.lastActive !== team && isAnimated() && outer.firstChild.animate) {
        outer.firstChild.animate([
          { offset: 0, transform: 'scale(0.8)', easing: 'cubic-bezier(0.3,1.4,0.5,1)' },
          { offset: 0.6, transform: 'scale(1.12)', easing: 'cubic-bezier(0.3,1.4,0.5,1)' },
          { offset: 1, transform: 'scale(1)' }
        ], { duration: 700 });
      }
    });
    view.lastActive = active;
    renderGarland(active);
    $('barTrack').className = 'bar-track ' + active;
    $('redLeft').textContent = teamWordsLeft('red');
    $('blueLeft').textContent = teamWordsLeft('blue');
    $('versus').textContent = t('boardVersus');
  }
  function renderCoupleStatus() {
    var isSudden = isSuddenDeath();
    $('agentsLabel').textContent = t('coupleAgentsLeft');
    $('agentsValue').textContent = agentsLeft();
    $('turnsChip').classList.toggle('sudden', isSudden);
    $('turnsLabel').textContent = t(isSudden ? 'coupleSuddenDeath' : 'coupleTurnsLeft');
    $('turnsValue').textContent = game.turnsLeft;
  }
  function renderTimer() {
    var countdown = $('countdown');
    if (!countdown) return;
    var isShown = TIMER_MINUTES[game.timer] > 0 && !isGameOver();
    countdown.classList.toggle('hidden', !isShown);
    if (!isShown) return;
    var seconds = game.secondsLeft;
    countdown.textContent = t('boardTurnClock', { minutes: Math.floor(seconds / 60), seconds: (seconds % 60 < 10 ? '0' : '') + (seconds % 60) });
    countdown.style.color = seconds <= WARNING_SECONDS ? '#E3B23C' : (game.turn === 'red' ? '#F2B8B3' : '#B3CEF2');
  }
  function renderAside() {
    var over = isGameOver(), endTurnButton = $('endTurn');
    $('endTurnLabel').textContent = t('boardEndTurn');
    $('remoteHint').textContent = t('tvRemoteHint');
    var note = $('notePanel');
    note.className = 'note';
    if (game.mode === 'teams') {
      $('capTitle').textContent = t('boardCaptainsTitle');
      $('capHint').textContent = t('tvCaptainsHint');
      var link = linkOfTeams();
      if (view.link !== link) { view.link = link; $('capQr').innerHTML = qrButton(link, t('boardCaptainsTitle')); bindQrButtons($('capQr')); }
      $('turnLabel').textContent = t(game.turn === 'red' ? 'boardTurnRed' : 'boardTurnBlue');
      $('turnLabel').style.color = game.turn === 'red' ? '#D4483F' : '#3F7ED4';
      endTurnButton.classList.toggle('team-red', game.turn === 'red');
      endTurnButton.classList.toggle('team-blue', game.turn === 'blue');
      $('turnPanel').classList.toggle('hidden', over);
      note.classList.toggle('hidden', !over);
      $('noteTitle').textContent = t('boardGameOver');
      $('noteBody').textContent = t(contentKey('tvGameOverHint'));
      renderTimer();
    } else {
      var links = linkOfPlayer(1) + ' ' + linkOfPlayer(2);
      if (view.link !== links) {
        view.link = links;
        $('keysPanel').innerHTML =
          [1, 2].map(function (player) { return '<div class="keys-label">' + tx('couplePlayerKey', { number: player }) + '</div>' + qrButton(linkOfPlayer(player), t('couplePlayerKey', { number: player })); }).join('') +
          '<div class="keys-hint">' + tx('tvKeysHint') + '</div>';
        bindQrButtons($('keysPanel'));
      }
      var isSudden = isSuddenDeath();
      $('turnLabel').textContent = t('coupleClueGiver', { number: game.clueGiver });
      $('turnPanel').classList.toggle('hidden', over || isSudden);
      note.classList.toggle('hidden', !over && !isSudden);
      note.classList.toggle('danger', !over && isSudden);
      $('noteTitle').classList.toggle('hidden', !over);
      $('noteTitle').textContent = t('boardGameOver');
      $('noteBody').textContent = over ? t(contentKey('tvGameOverHint')) : t('coupleSuddenDeathHint');
    }
    fitPanel();
    var top = gameScope.focused;
    if (top && top.offsetParent === null) setFocus(view.cards[0].root, gameScope);
  }
  function fitPanel() {
    var panel = view && view.root.querySelector('.panel');
    if (!panel) return;
    var aside = panel.parentNode, used = 0;
    for (var child = aside.firstChild; child; child = child.nextSibling) {
      if (child !== panel && child.offsetParent !== null) used += child.offsetHeight;
    }
    panel.style.height = Math.max(0, aside.clientHeight - used - 24) + 'px';
    var codes = panel.querySelectorAll('.qr');
    for (var i = 0; i < codes.length; i++) codes[i].style.zoom = '';
    if (!codes.length) return;
    var natural = codes[0].offsetHeight, zoom = 1;
    for (var attempt = 0; attempt < 4; attempt++) {
      var overflow = panel.scrollHeight - panel.clientHeight;
      if (overflow <= 0) return;
      zoom = Math.max(0.3, zoom - (overflow + 1) / codes.length / natural);
      for (var j = 0; j < codes.length; j++) codes[j].style.zoom = String(zoom);
    }
  }
  function contentKey(key) { return game.content === 'pictures' ? key + 'Pictures' : key; }
  function render(isFlipAllowed) {
    $('redealLabel').textContent = t(contentKey('boardRedeal'));
    if (game.mode === 'teams') renderTeamsStatus(); else renderCoupleStatus();
    renderAside();
    renderCards(isFlipAllowed);
  }

  function startGame() {
    var needsLayout = !view || view.mode !== settings.gameMode;
    deal();
    if (needsLayout) buildGameScreen();
    view.link = null;
    if (view.side !== game.side || needsLayout) buildGrid();
    render(false);
    if (needsLayout || !gameScope.focused || gameScope.focused.offsetParent === null) setFocus(view.cards[0].root, gameScope);
    syncTicker();
  }

  function finishGame(result, effect) {
    game.result = result;
    playEffect(effect);
    storage.set('finished_games_count', (storage.get('finished_games_count') || 0) + 1);
    var durationSeconds = Math.floor((Date.now() - game.startedAt) / 1000);
    if (game.mode === 'teams') {
      analytics('game_finished', {
        winner: result.winner, reason: result.reason, board_size: game.size, card_content: game.content,
        turn_timer: game.timer, revealed_count: game.revealedCount, duration_seconds: durationSeconds
      });
    } else {
      analytics('couple_game_finished', {
        result: result, board_size: game.size, difficulty: game.difficulty, card_content: game.content,
        turns_left: game.turnsLeft, found_count: Object.keys(game.found).length, duration_seconds: durationSeconds
      });
    }
  }

  function tapCard(index) {
    if (game.mode === 'teams') tapTeamsCard(index); else tapCoupleCard(index);
  }
  function tapTeamsCard(index) {
    if (isGameOver() || game.revealed[index]) return;
    var type = game.words[index].type, team = game.turn;
    game.revealed[index] = true;
    game.revealedCount++;
    if (type === 'k') {
      finishGame({ winner: OTHER[team], reason: 'blackWordRevealed' }, 'black_word');
    } else {
      var owner = type === 'r' ? 'red' : type === 'b' ? 'blue' : null;
      if (owner && teamWordsLeft(owner) === 0) {
        finishGame({ winner: owner, reason: 'allWordsRevealed' }, 'victory');
      } else {
        var isHit = type === TEAM_CODE[team];
        playEffect(isHit ? 'hit' : 'miss');
        if (isHit) {
          game.turnReveals++;
        } else {
          game.turn = OTHER[team];
          game.turnReveals = 0;
          game.secondsLeft = TIMER_MINUTES[game.timer] * 60;
        }
      }
    }
    render(true);
    if (isGameOver()) showResult();
  }
  function passCoupleTurn() {
    game.turnsLeft--;
    var partner = game.clueGiver === 1 ? 2 : 1;
    game.clueGiver = agentsLeftOf(partner) > 0 ? partner : game.clueGiver;
    game.turnReveals = 0;
  }
  function tapCoupleCard(index) {
    if (isGameOver() || game.found[index] || isBothMissed(index)) return;
    var sudden = isSuddenDeath();
    if (!sudden && game.misses[game.clueGiver][index]) return;
    var word = game.words[index];
    var key = sudden ? (isAgent(word) ? 'g' : 'k') : word.keys[game.clueGiver];
    if (key === 'k') {
      finishGame(sudden ? 'suddenDeathMiss' : 'assassinRevealed', 'black_word');
    } else if (key === 'g') {
      game.found[index] = true;
      game.turnReveals++;
      if (agentsLeft() === 0) {
        finishGame('allAgentsFound', 'victory');
      } else {
        playEffect('hit');
        if (!isSuddenDeath() && agentsLeftOf(game.clueGiver) === 0) passCoupleTurn();
      }
    } else {
      playEffect('miss');
      game.misses[game.clueGiver][index] = true;
      passCoupleTurn();
    }
    render(true);
    if (isGameOver()) showResult();
  }

  function showResult() {
    var content;
    if (game.mode === 'teams') {
      var winner = game.result.winner;
      content = {
        title: t(winner === 'red' ? 'boardRedWins' : 'boardBlueWins'),
        reason: t(game.result.reason === 'allWordsRevealed' ? 'boardWinByAllWords' : 'boardWinByBlackWord'),
        cardColor: winner === 'red' ? '#D4483F' : '#3F7ED4',
        titleColor: winner === 'red' ? '#F2B8B3' : '#B3CEF2',
        reasonFill: winner === 'red' ? 'rgba(212,72,63,.122)' : 'rgba(63,126,212,.122)',
        team: winner
      };
    } else {
      var isWin = game.result === 'allAgentsFound';
      content = {
        title: t(isWin ? 'coupleVictory' : 'coupleDefeat'),
        reason: t(game.result === 'allAgentsFound' ? 'coupleResultAllAgents' : game.result === 'assassinRevealed' ? 'coupleResultAssassin' : 'coupleResultSuddenDeath'),
        cardColor: isWin ? '#3E9F5E' : '#4A4152',
        titleColor: isWin ? '#B5E6C3' : '#F4EEF7',
        reasonFill: isWin ? 'rgba(62,159,94,.122)' : 'rgba(255,255,255,.051)',
        team: null
      };
    }
    resultDialog(content, function (isNewGame) {
      if (isNewGame) {
        newWords();
      } else {
        game.isResultDismissed = true;
        analytics('board_exposed', { mode: game.mode });
        render(true);
      }
    });
  }

  function newWords() {
    analytics('new_words', {
      mode: game.mode, board_size: game.size, is_game_over: String(isGameOver()),
      revealed_count: game.mode === 'teams' ? game.revealedCount : Object.keys(game.found).length
    });
    startGame();
  }
  function redeal() {
    if (isRedealConfirmNeeded()) {
      confirmDialog({ title: t('boardRedealConfirmTitle'), body: t('boardRedealConfirmBody'), confirm: t(contentKey('boardRedealConfirm')), cancel: t('boardRedealCancel') }, newWords);
    } else {
      newWords();
    }
  }
  function passTeamsTurn() {
    game.turn = OTHER[game.turn];
    game.turnReveals = 0;
    game.secondsLeft = TIMER_MINUTES[game.timer] * 60;
  }
  function endTurn() {
    if (currentScope() !== gameScope || isGameOver()) return;
    if (game.mode === 'couple' && isSuddenDeath()) return;
    var pass = function () {
      if (isGameOver()) return;
      analytics('turn_ended', { mode: game.mode, revealed_count: game.turnReveals });
      if (game.mode === 'teams') passTeamsTurn(); else passCoupleTurn();
      render(true);
    };
    if (isEndTurnConfirmNeeded()) {
      confirmDialog({ title: t('boardEndTurnConfirmTitle'), body: t('boardEndTurnConfirmBody'), confirm: t('boardEndTurnConfirm'), cancel: t('boardEndTurnCancel') }, pass);
    } else {
      pass();
    }
  }

  function isCovered() { return currentScope() !== gameScope; }
  function onCoveredChanged() {}
  function syncTicker() {
    if (ticker) { clearInterval(ticker); ticker = null; }
    if (game.mode === 'teams' && TIMER_MINUTES[game.timer] > 0) ticker = setInterval(tick, 1000);
  }
  function tick() {
    if (game.mode !== 'teams' || isGameOver() || isCovered() || !TIMER_MINUTES[game.timer]) return;
    if (game.secondsLeft > 1) {
      game.secondsLeft--;
      renderTimer();
      return;
    }
    analytics('turn_timed_out', { turn_timer: game.timer, revealed_count: game.turnReveals });
    playEffect('miss');
    passTeamsTurn();
    render(true);
  }

  var leaving = false;
  function confirmExit() {
    confirmDialog({ title: t('tvExitTitle'), body: t('tvExitBody'), confirm: t('tvExitConfirm'), cancel: t('tvExitCancel') }, function () {
      leaving = true;
      try { history.go(-2); } catch (e) {}
      setTimeout(function () { try { window.close(); } catch (e) {} leaving = false; }, 600);
    });
  }

  function applySettingsToGame(changed) {
    if (changed === 'gameMode') { startGame(); return; }
    if (changed === 'boardSize' || changed === 'cardContent' || changed === 'coupleDifficulty') {
      if (changed === 'coupleDifficulty' && game.mode !== 'couple') return;
      startGame();
      return;
    }
    if (changed === 'language') {
      view.link = null;
      render(false);
      fitWords();
      return;
    }
    if (changed === 'turnTimer' && game.mode === 'teams' && game.timer !== settings.turnTimer) {
      game.timer = settings.turnTimer;
      game.secondsLeft = TIMER_MINUTES[game.timer] * 60;
      syncTicker();
      renderTimer();
    }
  }

  var TABS = ['game', 'sound', 'rules', 'feedback', 'privacy'];
  var TAB_LABELS = { game: 'tvSettingsGameTab', sound: 'tvSettingsSoundTab', rules: 'settingsRules', feedback: 'settingsFeedback', privacy: 'tvSettingsPrivacyTab' };
  var settingsView = null;

  function openSettings() {
    if (settingsView) return;
    analytics('settings_opened', { mode: settings.gameMode });
    var root = el('div', 'screen settings');
    root.innerHTML =
      '<div class="st-side" id="stSide"><div class="st-title" id="stTitle"></div>' +
        TABS.map(function (tab) { return '<div class="tab ring lift-flat" data-tab="' + tab + '">' + ICONS[tab] + '<span></span></div>'; }).join('') +
        '<div class="st-spacer"></div><button class="btv ring lift-btn st-back" id="stBack">' + ICONS.back + '<span></span></button>' +
        '<div class="st-version" id="stVersion"></div></div>' +
      '<div class="st-panel" id="stPanel"></div>';
    stage.appendChild(root);
    settingsView = { root: root, tab: 'game', rulesMode: settings.gameMode, tabs: {} };
    var tabNodes = root.querySelectorAll('[data-tab]');
    for (var i = 0; i < tabNodes.length; i++) {
      (function (node) {
        var tab = node.getAttribute('data-tab');
        settingsView.tabs[tab] = node;
        focusable(node, focusFirstContent, function () { selectTab(tab); });
      })(tabNodes[i]);
    }
    focusable($('stBack'), closeSettings);
    var scope = {
      root: root,
      back: function () {
        if ($('stPanel').contains(scope.focused)) setFocus(settingsView.tabs[settingsView.tab], scope);
        else closeSettings();
      },
      moveOverride: function (current, direction, items) {
        var panel = $('stPanel');
        if (direction !== 'left' || !panel.contains(current)) return null;
        var hasLeft = nearest(current, items, 'left', function (node) {
          if (!panel.contains(node)) return false;
          var a = plainRect(node), b = plainRect(current);
          return a.right <= b.left + 1 && a.top < b.bottom && a.bottom > b.top;
        });
        return hasLeft ? null : settingsView.tabs[settingsView.tab];
      }
    };
    settingsView.scope = scope;
    pushScope(scope);
    renderSettings();
    setFocus(settingsView.tabs.game, scope);
    void root.offsetWidth;
    root.classList.add('open');
  }
  function closeSettings() {
    if (!settingsView) return;
    var root = settingsView.root, scope = settingsView.scope;
    settingsView = null;
    root.classList.remove('open');
    setTimeout(function () { if (root.parentNode) root.parentNode.removeChild(root); }, isAnimated() ? 300 : 0);
    removeScope(scope);
    if (scope.focused) scope.focused.classList.remove('focused');
  }
  function focusFirstContent() {
    var scope = settingsView.scope, panel = $('stPanel');
    var first = focusables(scope).filter(function (node) { return panel.contains(node); })[0];
    if (first) { scope.last = null; setFocus(first, scope); }
  }
  function selectTab(tab) {
    if (!settingsView || settingsView.tab === tab) return;
    settingsView.tab = tab;
    analytics('settings_section_opened', { section: tab });
    if (tab === 'rules') settingsView.rulesMode = settings.gameMode;
    renderSettings();
  }
  function renderSettings() {
    var sv = settingsView;
    $('stTitle').textContent = t('settingsTitle');
    TABS.forEach(function (tab) {
      sv.tabs[tab].lastChild.textContent = t(TAB_LABELS[tab]);
      sv.tabs[tab].classList.toggle('current', tab === sv.tab);
    });
    $('stBack').lastChild.textContent = t('tvSettingsBackToGame');
    $('stVersion').textContent = t('settingsVersion');
    renderSettingsPanel();
  }

  function segmented(id, options, selected, labelOf, onSelect, extraClass) {
    return {
      html: '<div class="segs ' + (extraClass || '') + '">' + options.map(function (option, index) {
        return '<div class="seg ring lift-flat' + (option === selected ? ' selected' : '') + '" data-seg="' + id + ':' + index + '">' +
          (option === selected ? ICONS.check : '') + '<span>' + escapeHtml(labelOf(option)) + '</span></div>';
      }).join('') + '</div>',
      bind: function (root) {
        options.forEach(function (option, index) {
          var node = root.querySelector('[data-seg="' + id + ':' + index + '"]');
          if (node) focusable(node, function () { onSelect(option); });
        });
      }
    };
  }
  function section(label, caption, control) {
    return '<div class="sec"><div class="sec-label">' + escapeHtml(label) + '</div>' + control.html + '<div class="sec-caption">' + escapeHtml(caption) + '</div></div>';
  }
  function changeSetting(key, value, confirmLabel) {
    if (settings[key] === value) return;
    var apply = function () {
      saveSetting(key, value);
      if (key === 'isReducedMotion') applyMotion();
      if (key === 'language') { document.documentElement.lang = languageCode(); analytics('language_changed', { language: languageCode() }); }
      if (key === 'boardSize') analytics('board_size_changed', { board_size: value });
      if (key === 'gameMode') analytics('game_mode_changed', { mode: value });
      if (key === 'cardContent') analytics('card_content_changed', { card_content: value });
      if (key === 'coupleDifficulty') analytics('couple_difficulty_changed', { difficulty: value });
      if (key === 'turnTimer') analytics('turn_timer_changed', { turn_timer: value });
      if (key === 'isSoundOn') analytics('sound_toggled', { is_on: String(value) });
      if (key === 'isReducedMotion') analytics('reduced_motion_toggled', { is_on: String(value) });
      if (key === 'isHolidayModeOn') analytics('holiday_mode_toggled', { is_on: String(value) });
      if (key === 'isReducedMotion') syncSnow();
      applySettingsToGame(key);
      if (settingsView) renderSettings();
    };
    if (confirmLabel && isRedealConfirmNeeded()) {
      confirmDialog({ title: t('boardRedealConfirmTitle'), body: t('boardRedealConfirmBody'), confirm: confirmLabel, cancel: t('boardRedealCancel') }, apply);
    } else {
      apply();
    }
  }

  function renderSettingsPanel() {
    var sv = settingsView, panel = $('stPanel'), scope = sv.scope;
    var focusKey = scope.focused && panel.contains(scope.focused) ? scope.focused.getAttribute('data-seg') : null;
    var controls = [], html = '';
    function add(control) { controls.push(control); return control; }
    var tab = sv.tab;
    if (tab !== 'rules') html += '<div class="st-panel-title">' + tx(TAB_LABELS[tab]) + '</div>';
    if (tab === 'game') {
      var mode = add(segmented('mode', OPTIONS.gameMode, settings.gameMode, function (o) { return t(o === 'teams' ? 'settingsGameModeTeams' : 'settingsGameModeCouple'); },
        function (o) { changeSetting('gameMode', o, t('boardModeChangeConfirm')); }));
      var content = add(segmented('content', OPTIONS.cardContent, settings.cardContent, function (o) { return t(o === 'words' ? 'settingsCardContentWords' : 'settingsCardContentPictures'); },
        function (o) { changeSetting('cardContent', o, t('boardModeChangeConfirm')); }));
      var size = add(segmented('size', OPTIONS.boardSize, settings.boardSize, function (o) { return t(o === 'fourByFour' ? 'settingsBoardSizeFour' : 'settingsBoardSizeFive'); },
        function (o) { changeSetting('boardSize', o, t('boardResizeConfirm')); }, 'numeric'));
      html += '<div class="st-body">' +
        section(t('settingsGameMode'), t(settings.gameMode === 'teams' ? 'tvModeTeamsCaption' : 'tvModeCoupleCaption'), mode) +
        '<div class="sec-row">' +
          section(t('settingsCardContent'), t(settings.cardContent === 'words' ? 'tvCardContentWordsCaption' : 'tvCardContentPicturesCaption'), content) +
          section(t('settingsBoardSize'), t(settings.boardSize === 'fourByFour' ? 'tvSizeFourCaption' : 'tvSizeFiveCaption'), size) +
        '</div>';
      if (settings.gameMode === 'couple') {
        var difficultyKeys = { warmUp: 'WarmUp', easy: 'Easy', normal: 'Normal', hard: 'Hard' };
        var difficulty = add(segmented('difficulty', OPTIONS.coupleDifficulty, settings.coupleDifficulty, function (o) { return t('settingsCoupleDifficulty' + difficultyKeys[o]); },
          function (o) { changeSetting('coupleDifficulty', o, t('settingsCoupleDifficultyConfirm')); }));
        html += section(t('settingsCoupleDifficulty'), t('tvCoupleDifficulty' + difficultyKeys[settings.coupleDifficulty] + 'Caption'), difficulty);
      } else {
        var timer = add(segmented('timer', OPTIONS.turnTimer, settings.turnTimer, function (o) { return o === 'off' ? t('settingsTurnTimerOff') : t('settingsTurnTimerMinutes', { minutes: TIMER_MINUTES[o] }); },
          function (o) { changeSetting('turnTimer', o); }, 'small'));
        html += section(t('settingsTurnTimer'), t('tvTurnTimerCaption'), timer);
      }
      html += '<div class="st-note">' + tx('tvRedealNote') + '</div></div>';
    } else if (tab === 'sound') {
      var language = add(segmented('language', OPTIONS.language, settings.language, function (o) { return t(o === 'russian' ? 'settingsLanguageRussian' : 'settingsLanguageEnglish'); },
        function (o) { changeSetting('language', o); }));
      var sound = add(segmented('sound', OPTIONS.isSoundOn, settings.isSoundOn, function (o) { return t(o ? 'settingsSoundOn' : 'settingsSoundOff'); },
        function (o) { changeSetting('isSoundOn', o); }));
      var holiday = add(segmented('holiday', OPTIONS.isHolidayModeOn, settings.isHolidayModeOn, function (o) { return t(o ? 'settingsHolidayOn' : 'settingsHolidayOff'); },
        function (o) { changeSetting('isHolidayModeOn', o); }));
      var motion = add(segmented('motion', OPTIONS.isReducedMotion, settings.isReducedMotion, function (o) { return t(o ? 'tvMotionReduced' : 'tvMotionFull'); },
        function (o) { changeSetting('isReducedMotion', o); }));
      html += '<div class="st-body">' +
        section(t('settingsLanguage'), t('tvLanguageCaption'), language) +
        '<div class="sec-row">' +
          section(t('tvSettingsSound'), t('tvSoundCaption'), sound) +
          section(t('settingsHoliday'), t('settingsHolidayCaption'), holiday) +
        '</div>' +
        section(t('tvSettingsMotion'), t('tvMotionCaption'), motion) + '</div>';
    } else if (tab === 'rules') {
      var rulesMode = add(segmented('rules', OPTIONS.gameMode, sv.rulesMode, function (o) { return t(o === 'teams' ? 'settingsGameModeTeams' : 'settingsGameModeCouple'); },
        function (o) { sv.rulesMode = o; renderSettingsPanel(); }));
      html += '<div class="rules-head"><div class="st-panel-title">' + tx('settingsRules') + '</div>' + rulesMode.html + '</div>' + rulesHtml(sv.rulesMode);
    } else {
      var isFeedback = tab === 'feedback';
      html += '<div class="qr-tab">' + qrBlock(isFeedback ? FEEDBACK_LINK : PRIVACY_URL + '#' + languageCode()) +
        '<div class="qr-text"><div class="qr-intro">' + tx(isFeedback ? 'tvFeedbackIntro' : 'tvPrivacyIntro') + '</div>' +
        '<div class="qr-hint">' + tx(isFeedback ? 'tvFeedbackHow' : 'tvPrivacyHow') + '</div></div></div>';
    }
    panel.innerHTML = html;
    controls.forEach(function (control) { control.bind(panel); });
    if (focusKey) {
      var restored = panel.querySelector('[data-seg="' + focusKey + '"]');
      scope.focused = null;
      if (restored) setFocus(restored, scope);
      else focusFirstContent();
    }
  }

  function rulesHtml(mode) {
    var rules = mode === 'teams'
      ? [['rulesTeamsTitle', 'rulesTeamsBody'], ['rulesKeyTitle', 'rulesKeyBody'], ['rulesClueTitle', 'rulesClueBody'],
        ['rulesGuessTitle', 'tvRulesGuessBody'], ['rulesEndTurnTitle', 'tvRulesEndTurnBody'], ['rulesVictoryTitle', 'rulesVictoryBody']]
      : [['rulesCoupleTeamTitle', 'tvRulesCoupleTeamBody'], ['rulesCoupleKeysTitle', 'tvRulesCoupleKeysBody'], ['rulesCoupleClueTitle', 'tvRulesCoupleClueBody'],
        ['rulesCoupleGuessTitle', 'tvRulesCoupleGuessBody'], ['rulesCoupleTimerTitle', 'tvRulesCoupleTimerBody'], ['rulesCoupleVictoryTitle', 'tvRulesCoupleVictoryBody']];
    var rows = '';
    for (var row = 0; row < 2; row++) {
      rows += '<div class="rules-row">';
      for (var column = 0; column < 3; column++) {
        var number = row * 3 + column, rule = rules[number];
        rows += '<div class="rule"><div class="rule-num">' + (number + 1) + '</div><div><div class="rule-title">' + tx(rule[0]) + '</div><div class="rule-body">' + tx(rule[1]) + '</div></div></div>';
      }
      rows += '</div>';
    }
    var legend = mode === 'teams'
      ? [['r', 'rulesLegendRed', 'rulesLegendRedHint'], ['b', 'rulesLegendBlue', 'rulesLegendBlueHint'], ['n', 'rulesLegendNeutral', 'rulesLegendNeutralHint'], ['k', 'rulesLegendBlack', 'rulesLegendBlackHint']]
      : [['g', 'coupleLegendAgent', 'coupleLegendAgentHint'], ['n', 'coupleLegendBystander', 'coupleLegendBystanderHint'], ['k', 'coupleLegendAssassin', 'coupleLegendAssassinHint']];
    return '<div class="rules">' + rows + '</div><div class="legend"><div class="sec-label">' + tx('rulesLegendTitle') + '</div><div class="legend-row">' +
      legend.map(function (entry) {
        var colors = SWATCHES[entry[0]];
        return '<div class="legend-item"><div class="swatch" style="background:' + colors[0] + ';border-color:' + colors[1] + '"></div><div><div class="legend-name">' + tx(entry[1]) + '</div><div class="legend-hint">' + tx(entry[2]) + '</div></div></div>';
      }).join('') + '</div></div>';
  }

  function back() {
    var scope = currentScope();
    if (scope && scope.back) scope.back();
  }

  var KEYS = { 37: 'left', 38: 'up', 39: 'right', 40: 'down' };
  var ARROW_KEYS = { ArrowLeft: 'left', ArrowUp: 'up', ArrowRight: 'right', ArrowDown: 'down', Left: 'left', Up: 'up', Right: 'right', Down: 'down' };
  var SELECT = { 13: 1, 32: 1, 29443: 1 };
  var BACK = { 8: 1, 27: 1, 10009: 1, 461: 1, 166: 1 };
  var PLAY = { 415: 1, 19: 1, 10252: 1, 179: 1, 250: 1 };
  var isSplash = true;
  document.addEventListener('keydown', function (event) {
    unlockAudio();
    var code = event.keyCode, key = event.key;
    var direction = KEYS[code] || ARROW_KEYS[key];
    var isSelect = SELECT[code] || key === 'Enter';
    var isBack = BACK[code] || key === 'Escape' || key === 'GoBack' || key === 'BrowserBack' || key === 'Backspace';
    var isPlay = PLAY[code] || key === 'MediaPlayPause' || key === 'MediaPlay' || key === 'MediaPause';
    if (!direction && !isSelect && !isBack && !isPlay) return;
    event.preventDefault();
    if (isSplash) return;
    if (direction) { move(direction); return; }
    if (event.repeat) return;
    var scope = currentScope();
    if (isSelect) activate(scope && scope.focused);
    else if (isBack) back();
    else if (isPlay && scope === gameScope) endTurn();
  }, true);

  function focusableFrom(target) {
    while (target && target !== document) {
      if (target.hasAttribute && target.hasAttribute('data-f')) return target;
      target = target.parentNode;
    }
    return null;
  }
  function pointerFocus(event) {
    var node = focusableFrom(event.target), scope = currentScope();
    if (node && scope && scope.root.contains(node)) setFocus(node, scope);
  }
  document.addEventListener('mousemove', pointerFocus);
  document.addEventListener(window.PointerEvent ? 'pointerdown' : 'mousedown', function (event) { unlockAudio(); pointerFocus(event); });
  document.addEventListener('click', function (event) {
    var node = focusableFrom(event.target), scope = currentScope();
    if (node && scope && scope.root.contains(node)) activate(node);
  });

  try {
    history.pushState({ game: 1 }, '');
    window.addEventListener('popstate', function () {
      if (leaving) return;
      history.pushState({ game: 1 }, '');
      if (!isSplash) back();
    });
  } catch (e) {}
  try {
    if (window.tizen && tizen.tvinputdevice) {
      ['MediaPlayPause', 'MediaPlay', 'MediaPause'].forEach(function (name) { try { tizen.tvinputdevice.registerKey(name); } catch (e) {} });
    }
  } catch (e) {}

  var BULBS = [
    { color: [255, 107, 94], glow: 'rgba(255,107,94,.549)', blur: 14, spread: 4, team: 'red' },
    { color: [255, 211, 107], glow: 'rgba(255,211,107,.451)', blur: 12, spread: 3, team: null },
    { color: [111, 166, 255], glow: 'rgba(111,166,255,.549)', blur: 14, spread: 4, team: 'blue' },
    { color: [123, 216, 154], glow: 'rgba(123,216,154,.4)', blur: 12, spread: 3, team: null }
  ];
  var DECOR_SCALE = 1.4;
  function bulbPath(left, top, width, height) {
    var right = left + width, middle = top + height * 0.4, rx = width / 2;
    return 'M' + left + ' ' + middle + 'A' + rx + ' ' + (height * 0.4) + ' 0 0 1 ' + right + ' ' + middle +
      'A' + rx + ' ' + (height * 0.6) + ' 0 0 1 ' + left + ' ' + middle + 'Z';
  }
  function garlandSvg(activeTeam) {
    var k = DECOR_SCALE, width = 1920, pinSpacing = 197 * k, firstPin = -10 * k, top = 8 * k, sag = 44 * k;
    var wire = 'M' + firstPin + ' ' + top;
    for (var pin = firstPin; pin < width; pin += pinSpacing) wire += 'Q' + (pin + pinSpacing / 2) + ' ' + sag + ' ' + (pin + pinSpacing) + ' ' + top;
    var glows = '', bodies = '', bulbWidth = 12 * k, bulbHeight = 18 * k, index = 0;
    for (var x = 18 * k; x < width - 9 * k; x += 49 * k) {
      var progress = ((x - firstPin) % pinSpacing) / pinSpacing;
      var y = (1 - progress) * (1 - progress) * top + 2 * (1 - progress) * progress * sag + progress * progress * top;
      var bulb = BULBS[index % BULBS.length], isLit = !bulb.team || !activeTeam || bulb.team === activeTeam;
      var brightness = isLit && index % 2 === 0 ? 0.6 : 1, opacity = isLit ? 1 : 0.45;
      var color = 'rgb(' + bulb.color.map(function (c) { return Math.round(c * brightness); }).join(',') + ')';
      if (isLit) {
        var spread = bulb.spread * k;
        glows += '<path filter="url(#glow' + bulb.blur + ')" fill="' + bulb.glow + '" opacity="' + brightness + '" d="' +
          bulbPath(x - bulbWidth / 2 - spread, y - spread, bulbWidth + 2 * spread, bulbHeight + 2 * spread) + '"/>';
      }
      bodies += '<path fill="' + color + '" opacity="' + opacity + '" d="' + bulbPath(x - bulbWidth / 2, y, bulbWidth, bulbHeight) + '"/>' +
        '<rect x="' + (x - 3 * k) + '" y="' + (y - 4 * k) + '" width="' + (6 * k) + '" height="' + (5 * k) + '" rx="' + k + '" fill="#3B3046" opacity="' + opacity + '"/>';
      index++;
    }
    var filters = [12, 14].map(function (blur) {
      return '<filter id="glow' + blur + '" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="' + (blur * k * 0.57735 + 0.5).toFixed(2) + '"/></filter>';
    }).join('');
    return '<svg class="garland" width="1920" height="' + Math.round(60 * k) + '" viewBox="0 0 1920 ' + Math.round(60 * k) + '"><defs>' + filters + '</defs>' +
      '<path d="' + wire + '" fill="none" stroke="#2E5A3C" stroke-width="' + (2.5 * k) + '"/>' + glows + bodies + '</svg>';
  }
  function buildDecor(root, hasBottomGarland) {
    root.innerHTML = '<canvas class="snow" width="1920" height="1080"></canvas><div class="garland-top"></div>' +
      (hasBottomGarland ? '<div class="garland-bottom" style="top:' + Math.round(1080 * 640 / 820) + 'px">' + garlandSvg(null) + '</div>' : '');
    root.querySelector('.garland-top').innerHTML = garlandSvg(null);
    syncSnow();
  }
  function renderGarland(activeTeam) {
    if (!view || view.garlandTeam === activeTeam) return;
    view.garlandTeam = activeTeam;
    var holder = view.root.querySelector('.garland-top');
    if (holder) holder.innerHTML = garlandSvg(activeTeam);
  }

  var FLAKE = [[0, -9, 0, 9], [-7.8, -4.5, 7.8, 4.5], [-7.8, 4.5, 7.8, -4.5]];
  var FLAKE_TIPS = [[-2.5, -7, 0, -5, 2.5, -7], [-2.5, 7, 0, 5, 2.5, 7]];
  var snowParticles = range(28).map(function (index) {
    var isFlake = index >= 18;
    return {
      left: Math.random(), top: Math.random(), fallSeconds: 12 + Math.random() * 10,
      driftAmplitude: 6 + Math.random() * 14, driftSeconds: 4 + Math.random() * 4, driftPhase: Math.random() * 2 * Math.PI,
      opacity: 0.3 + Math.random() * 0.3, size: isFlake ? 12 + Math.random() * 6 : 1.6 + Math.random() * 0.8, isFlake: isFlake
    };
  });
  var snowStartedAt = Date.now(), isSnowRunning = false;
  function drawSnow(canvas, seconds) {
    var context = canvas.getContext && canvas.getContext('2d');
    if (!context) return;
    var k = DECOR_SCALE, margin = 20, travel = 1080 + 2 * margin;
    context.clearRect(0, 0, 1920, 1080);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    snowParticles.forEach(function (particle) {
      var fall = (particle.top + seconds / particle.fallSeconds) % 1;
      var drift = Math.sin(2 * Math.PI * seconds / particle.driftSeconds + particle.driftPhase);
      var x = particle.left * 1920 + drift * particle.driftAmplitude * k, y = fall * travel - margin;
      var color = 'rgba(244,238,247,' + particle.opacity.toFixed(3) + ')';
      if (particle.isFlake) {
        var unit = particle.size * k / 18;
        context.strokeStyle = color;
        context.lineWidth = 1.6 * k;
        context.beginPath();
        FLAKE.forEach(function (line) { context.moveTo(x + line[0] * unit, y + line[1] * unit); context.lineTo(x + line[2] * unit, y + line[3] * unit); });
        FLAKE_TIPS.forEach(function (tip) {
          context.moveTo(x + tip[0] * unit, y + tip[1] * unit);
          context.lineTo(x + tip[2] * unit, y + tip[3] * unit);
          context.lineTo(x + tip[4] * unit, y + tip[5] * unit);
        });
        context.stroke();
      } else {
        context.fillStyle = color;
        context.beginPath();
        context.arc(x, y, particle.size * k, 0, 2 * Math.PI);
        context.fill();
      }
    });
  }
  function snowCanvases() { return stage.querySelectorAll('canvas.snow'); }
  function syncSnow() {
    var canvases = snowCanvases(), isShown = isAnimated();
    for (var i = 0; i < canvases.length; i++) canvases[i].style.display = isShown ? '' : 'none';
    if (!isShown || isSnowRunning || !canvases.length) return;
    isSnowRunning = true;
    requestFrame(snowFrame);
  }
  function snowFrame() {
    var canvases = snowCanvases();
    if (!isAnimated() || !canvases.length) { isSnowRunning = false; return; }
    var seconds = (Date.now() - snowStartedAt) / 1000;
    for (var i = 0; i < canvases.length; i++) drawSnow(canvases[i], seconds);
    requestFrame(snowFrame);
  }

  function showSplash() {
    document.documentElement.lang = languageCode();
    var root = el('div', 'screen splash',
      '<div class="pulse p1"></div><div class="pulse p2"></div>' +
      '<div class="splash-content"><div class="splash-cards"><i class="tilt-a" style="background:#D4483F"></i><i class="tilt-b" style="background:#E8DDC8"></i><i class="tilt-c" style="background:#3F7ED4"></i></div>' +
      '<div class="splash-title">' + tx('splashTitleFirstLine') + '<br><span class="second">' + tx('splashTitleSecondLine') + '</span></div>' +
      '<div class="splash-subtitle">' + escapeHtml(t('splashSubtitle').toUpperCase()) + '</div></div>');
    var decor = el('div', 'decor');
    root.insertBefore(decor, root.querySelector('.splash-content'));
    stage.appendChild(root);
    buildDecor(decor, true);
    var rings = root.querySelectorAll('.pulse'), content = root.querySelector('.splash-content');
    var animations = [];
    if (isAnimated() && content.animate) {
      [0, 0.178].forEach(function (phase, index) {
        animations.push(rings[index].animate([
          { offset: 0, opacity: 0.35, transform: 'scale(1)' },
          { offset: 0.5, opacity: 0.9, transform: 'scale(1.06)' },
          { offset: 1, opacity: 0.35, transform: 'scale(1)' }
        ], { duration: 4500, iterations: Infinity, delay: -phase * 4500, easing: 'linear' }));
      });
      content.animate([
        { opacity: 0, transform: 'translateY(32px)', easing: 'ease-out' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 800 });
    } else {
      rings[1].style.opacity = '0.546';
      rings[1].style.transform = 'scale(1.0214)';
      rings[0].style.opacity = '0.35';
    }
    setTimeout(function () {
      animations.forEach(function (animation) { animation.cancel(); });
      isSplash = false;
      if (root.parentNode) root.parentNode.removeChild(root);
      try { startGame(); } catch (e) { reportError(e && e.message || e, 'startGame'); }
      syncSnow();
    }, SPLASH_HOLD);
  }

  var fontsReady = document.fonts && document.fonts.load
    ? Promise.all(['700 34px Unbounded', '900 96px Unbounded', '400 20px "Golos Text"', '500 20px "Golos Text"', '600 20px "Golos Text"', '700 20px "Golos Text"'].map(function (font) {
      return document.fonts.load(font).catch(function () {});
    }))
    : null;
  if (fontsReady) {
    var isStarted = false;
    var start = function () { if (!isStarted) { isStarted = true; showSplash(); } };
    fontsReady.then(start);
    setTimeout(start, 1500);
    document.fonts.ready.then(function () { if (view) { fitWords(); fitPanel(); } });
  } else {
    showSplash();
  }
})();
