/* Responsive site navigation: a single semantic <nav> that shows inline links
   when they fit and a native Popover API menu when they don't. Browsers without
   the Popover API get the same menu through the hidden attribute. */
(function () {
  var header = document.querySelector("header.bar");
  if (!header) return;
  var inner = header.querySelector(".wrap");
  var menu = header.querySelector(".site-menu");
  var button = header.querySelector(".menu-button");
  if (!inner || !menu || !button) return;

  var native = "popover" in HTMLElement.prototype;
  var lastCollapsedWidth = 0;

  function isOpen() {
    return native ? menu.hasAttribute("popover") && menu.matches(":popover-open") : !menu.hidden;
  }

  function collapse(open) {
    if (native) {
      menu.setAttribute("popover", "auto");
      if (open) menu.showPopover();
    } else {
      menu.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
    }
  }

  function close() {
    if (header.classList.contains("is-wide") || !isOpen()) return;
    if (native) menu.hidePopover();
    else collapse(false);
  }

  function measure() {
    var wasOpen = !header.classList.contains("is-wide") && isOpen();
    header.classList.add("is-measuring", "is-wide");
    menu.removeAttribute("popover");
    menu.hidden = false;
    if (inner.scrollWidth <= inner.clientWidth) {
      lastCollapsedWidth = 0;
    } else {
      header.classList.remove("is-wide");
      lastCollapsedWidth = header.clientWidth;
      collapse(wasOpen);
    }
    requestAnimationFrame(function () {
      header.classList.remove("is-measuring");
    });
  }

  menu.addEventListener("click", function (e) {
    if (e.target.closest("a[href*='#']")) close();
  });

  if (!native) {
    menu.hidden = true;
    button.addEventListener("click", function () { collapse(!isOpen()); });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".site-nav")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  if (typeof ResizeObserver === "function") {
    var ro = new ResizeObserver(function () {
      if (header.classList.contains("is-wide") || header.clientWidth > lastCollapsedWidth) measure();
    });
    ro.observe(header);
    ro.observe(menu);
  } else {
    window.addEventListener("resize", measure);
  }

  measure();
})();
