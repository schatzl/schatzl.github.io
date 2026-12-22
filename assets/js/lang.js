// Language switch: shows the blocks for the language given in ?lang=, default German.
// Stores nothing on the visitor's device.
(function () {
  var supported = ["de", "en"];
  var param = new URLSearchParams(window.location.search).get("lang");
  var lang = supported.indexOf(param) >= 0 ? param : "de";

  document.documentElement.lang = lang;

  var blocks = document.querySelectorAll("[data-lang-block]");
  for (var i = 0; i < blocks.length; i++) {
    blocks[i].hidden = blocks[i].getAttribute("data-lang-block") !== lang;
  }

  var toggles = document.querySelectorAll("[data-lang-link]");
  for (var j = 0; j < toggles.length; j++) {
    var target = toggles[j].getAttribute("data-lang-link");
    toggles[j].setAttribute("aria-current", target === lang ? "true" : "false");
  }

  // Keep the chosen language on internal links.
  if (lang !== "de") {
    var links = document.querySelectorAll("a[data-keep-lang]");
    for (var k = 0; k < links.length; k++) {
      var href = links[k].getAttribute("href");
      var hash = "";
      var hashIndex = href.indexOf("#");
      if (hashIndex >= 0) { hash = href.slice(hashIndex); href = href.slice(0, hashIndex); }
      links[k].setAttribute("href", href + (href.indexOf("?") >= 0 ? "&" : "?") + "lang=" + lang + hash);
    }
  }

  var title = document.querySelector("meta[name='title-" + lang + "']");
  if (title) { document.title = title.getAttribute("content"); }
})();
