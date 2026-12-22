// Forwards visitors of the GitHub Pages copy to the canonical site.
// Keeps path, language parameter and anchor; does nothing on any other host.
(function () {
  if (window.location.hostname !== "schatzl.github.io") { return; }
  window.location.replace("https://schatzl.work" + window.location.pathname + window.location.search + window.location.hash);
})();
