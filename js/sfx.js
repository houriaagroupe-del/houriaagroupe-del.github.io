/* Sons de Houriaa : survol (ordinateur) ou appui (mobile) sur certaines zones.
   Pour changer une zone : modifier le sélecteur CSS en face du son.
   Note : les navigateurs n'autorisent le son qu'après un premier geste du visiteur
   (clic, appui, touche) ; le son est débloqué dès ce premier geste. */
(function () {
  var ZONES = [
    ['audio/sfx/sous-cote.mp3',     '.nav-logo'],
    ['audio/sfx/niak.mp3',          '#contact a[href*="instagram.com"]'],
    ['audio/sfx/laisse-tomber.mp3', '#contact a[href*="open.spotify.com"], .sfx-party'],
    ['audio/sfx/merci.mp3',         'a.btn[href*="helloasso.com"]'],
    ['audio/sfx/hiii.mp3',          '.nav-links a[href="#live"]'],
    ['audio/sfx/aouh.mp3',          '.sfx-mj, .sfx-aouh'],
    ['audio/sfx/hey.mp3',           '.hero-buttons a[href="#live"]'],
    ['audio/sfx/nathan-basse.mp3',  '.sfx-nathan'],
    ['audio/sfx/diamant-brut.mp3',  '.sfx-diams']
  ];
  var hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = AC ? new AC() : null, current = null, buffers = {}, els = {};

  function load(url) {
    if (ctx) {
      fetch(url).then(function (r) { return r.arrayBuffer(); })
        .then(function (b) { return new Promise(function (ok, ko) { ctx.decodeAudioData(b, ok, ko); }); })
        .then(function (buf) { buffers[url] = buf; }).catch(function () {});
    }
    var a = new Audio(url); a.preload = 'auto'; a.volume = 0.85; els[url] = a;
  }
  function play(url) {
    if (current) { try { current.stop ? current.stop() : (current.pause(), current.currentTime = 0); } catch (e) {} }
    if (ctx && buffers[url] && ctx.state === 'running') {
      var s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = 0.85;
      s.buffer = buffers[url]; s.connect(g); g.connect(ctx.destination); s.start(0); current = s; return;
    }
    var a = els[url]; current = a;
    try { a.currentTime = 0; } catch (e) {}
    var p = a.play(); if (p && p.catch) p.catch(function () {});
  }
  /* déblocage au tout premier geste */
  function unlock() {
    if (ctx && ctx.state !== 'running') ctx.resume();
    ['pointerdown', 'touchend', 'keydown', 'click'].forEach(function (t) { window.removeEventListener(t, unlock, true); });
  }
  ['pointerdown', 'touchend', 'keydown', 'click'].forEach(function (t) { window.addEventListener(t, unlock, true); });

  ZONES.forEach(function (z) {
    var nodes = document.querySelectorAll(z[1]); if (!nodes.length) return;
    load(z[0]);
    nodes.forEach(function (el) {
      if (hover) el.addEventListener('mouseenter', function () { play(z[0]); });
      else el.addEventListener('click', function () { if (ctx && ctx.state !== 'running') ctx.resume().then(function () { play(z[0]); }); else play(z[0]); });
    });
  });
})();
