/* NimblCut shared script: skip/nav/download modal. No tracking. */
(function () {
  var APP = "https://apps.apple.com/app/id6843826535";
  var base = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/site\.js(\?.*)?$/, "") : "assets/";

  function isMobile() {
    var ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod|Android/i.test(ua)) return true;
    if (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) return true; /* iPadOS */
    return window.matchMedia && window.matchMedia("(max-width: 767px)").matches;
  }

  /* ----- Mobile primary nav ----- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  function setNav(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setNav(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 768px)").matches) setNav(false);
    });
  }

  /* ----- Download modal ----- */
  var modal, lastFocus, closeBtn;
  function focusables() {
    if (!modal) return [];
    return [].slice.call(modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(function (el) { return el.offsetParent !== null || el === closeBtn; });
  }
  function setPageInert(on) {
    ["header", "main", "footer", ".skip-link"].forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        if (on) el.setAttribute("inert", "");
        else el.removeAttribute("inert");
      });
    });
  }
  function build() {
    modal = document.createElement("div");
    modal.className = "dl-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "dl-title");
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML =
      '<div class="dl-card">' +
      '<button class="dl-close" type="button" aria-label="Close download dialog">&times;</button>' +
      '<h2 id="dl-title">Get NimblCut</h2>' +
      '<p>Scan with your iPhone or iPad camera.</p>' +
      '<img class="dl-qr" src="' + base + 'img/qr-appstore.svg" width="210" height="210" alt="QR code that opens NimblCut on the App Store">' +
      '<a class="btn-pill lg" href="' + APP + '" target="_blank" rel="noopener noreferrer">Open in the App Store<span class="sr-only"> (opens in a new tab)</span></a>' +
      '<p class="dl-fine">Free to download. NimblCut Pro is a $9.99 one-time unlock.</p>' +
      '</div>';
    document.body.appendChild(modal);
    closeBtn = modal.querySelector(".dl-close");
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    closeBtn.addEventListener("click", close);
  }
  function open() {
    if (!modal) build();
    lastFocus = document.activeElement;
    modal.setAttribute("aria-hidden", "false");
    modal.classList.add("open");
    setPageInert(true);
    closeBtn.focus();
  }
  function close() {
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    setPageInert(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("keydown", function (e) {
    if (!modal || !modal.classList.contains("open")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== "Tab") return;
    var list = focusables();
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-download]");
    if (!a) return;
    if (isMobile()) { a.setAttribute("href", APP); return; } /* phones and tablets go straight to the App Store */
    e.preventDefault();
    open();
  });
  window.nimblDownload = { open: open, close: close };
})();
