// Applique le thème avant le premier rendu (évite le flash). Script externe,
// servi par 'self' : compatible avec la CSP stricte (aucun script en ligne).
// Défaut = sombre (aucun attribut) ; le clair n'est posé que si choisi ou préféré.
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var theme = stored || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    if (theme === "light") {
      document.documentElement.dataset.theme = "light";
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", "#ffffff");
    }
  } catch (e) {
    /* localStorage indisponible : on reste en sombre. */
  }
})();
