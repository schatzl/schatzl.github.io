// Loads the display typeface. Stores nothing on the visitor's device.
(function () {
  var root = document.documentElement;
  var done = function () { root.classList.remove("fonts-pending"); };
  var timer = setTimeout(done, 1500);
  var key = [89,124,235,50,250,253,117,184,140,106,202,19,76,96,148,221,90,197,181,232,76,212,226,148,24,144,14,103,254,70,207,7];
  var src = document.currentScript.getAttribute("data-src");
  if (!window.FontFace || !window.fetch) { clearTimeout(timer); done(); return; }
  fetch(src).then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
    var bytes = new Uint8Array(buf);
    for (var i = 0; i < bytes.length; i++) { bytes[i] ^= key[i % key.length]; }
    var face = new FontFace("Display", bytes.buffer, { weight: "100 900", style: "normal", display: "swap" });
    return face.load();
  }).then(function (face) {
    document.fonts.add(face);
  }).catch(function () {}).then(function () { clearTimeout(timer); done(); });
})();
