/* Shared by the legal/support pages. The no-flash "which theme" decision
   itself stays inline in each page's <head> (must run before first paint);
   this just wires the toggle button and the system-preference listener,
   same behavior as index.html's. */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("themeBtn");
  if (btn) {
    btn.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("ebb-theme", next); } catch (e) {}
    });
  }
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
    var saved = null;
    try { saved = localStorage.getItem("ebb-theme"); } catch (x) {}
    if (!saved) root.dataset.theme = e.matches ? "dark" : "light";
  });
})();
