/* Sons de Houriaa : survol (ordinateur) ou appui (mobile) sur certaines zones.
   Pour changer une zone : modifier le sélecteur CSS en face du son. */
(function () {
  var ZONES = [
    ['audio/sfx/sous-cote.mp3',     '.nav-logo'],
    ['audio/sfx/niak.mp3',          '#contact a[href*="instagram.com"]'],
    ['audio/sfx/laisse-tomber.mp3', 'a[href*="open.spotify.com"], iframe[src*="open.spotify.com"]'],
    ['audio/sfx/merci.mp3',         'a.btn[href*="helloasso.com"]'],
    ['audio/sfx/hiii.mp3',          '.nav-links a[href="#live"]'],
    ['audio/sfx/aouh.mp3',          '.sfx-mj, .gallery-item:has(img[src*="zenith_6"]), img[src*="zenith_6"]'],
    ['audio/sfx/hey.mp3',           '.hero-buttons a[href="#live"]']
  ];
  var hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var current = null;

  function play(a) {
    if (current && current !== a) { current.pause(); current.currentTime = 0; }
    current = a;
    try { a.currentTime = 0; } catch (e) {}
    var p = a.play();
    if (p && p.catch) p.catch(function () {}); // bloqué tant que le visiteur n'a pas cliqué une 1re fois
  }

  ZONES.forEach(function (z) {
    var els;
    try { els = document.querySelectorAll(z[1]); } catch (e) {
      els = document.querySelectorAll(z[1].split(',').filter(function (s) { return s.indexOf(':has(') < 0; }).join(','));
    }
    if (!els.length) return;
    var a = new Audio(z[0]); a.preload = 'auto'; a.volume = 0.85;
    var seen = [];
    els.forEach(function (el) {
      if (seen.indexOf(el) >= 0) return; seen.push(el);
      if (hover) el.addEventListener('mouseenter', function () { play(a); });
      else el.addEventListener('click', function () { play(a); });
    });
  });
})();
