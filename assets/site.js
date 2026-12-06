// Ink / paper switch. The choice is remembered between visits.
(function () {
  var root = document.documentElement;
  var sw = document.querySelector(".switch");
  var meta = document.querySelector('meta[name="theme-color"]');
  if (!sw) return;

  function apply(theme) {
    root.dataset.theme = theme;
    sw.setAttribute("aria-checked", theme === "paper" ? "true" : "false");
    if (meta) meta.setAttribute("content", theme === "paper" ? "#ece8e0" : "#0d0d0e");
  }

  apply(root.dataset.theme === "paper" ? "paper" : "ink");

  sw.addEventListener("click", function () {
    var next = root.dataset.theme === "paper" ? "ink" : "paper";
    apply(next);
    try { localStorage.setItem("ww-theme", next); } catch (e) {}
  });
})();
