/* Synchronizes <meta name="color-scheme">, CSS color-scheme, and data-theme
   across tabs and system preference changes (two-state toggle with system revert). */
(function () {
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="color-scheme"]');
  var mq = matchMedia("(prefers-color-scheme: dark)");

  function getSaved() {
    try {
      var v = localStorage.getItem("ebb-theme");
      return v === "dark" || v === "light" ? v : null;
    } catch (e) {
      return null;
    }
  }

  function apply(saved) {
    if (meta) meta.content = saved || "light dark";
    var resolved = saved || (mq.matches ? "dark" : "light");
    root.dataset.theme = resolved;
  }

  var btn = document.getElementById("themeBtn");
  if (btn) {
    btn.addEventListener("click", function () {
      var current = root.dataset.theme === "dark" ? "dark" : "light";
      var target = current === "dark" ? "light" : "dark";
      var sys = mq.matches ? "dark" : "light";
      var nextSaved = target === sys ? null : target;
      try {
        if (nextSaved) localStorage.setItem("ebb-theme", nextSaved);
        else localStorage.removeItem("ebb-theme");
      } catch (e) {}
      apply(nextSaved);
    });
  }

  mq.addEventListener("change", function () {
    if (!getSaved()) apply(null);
  });

  window.addEventListener("storage", function (e) {
    if (e.key === "ebb-theme" || e.key === null) apply(getSaved());
  });
})();
