/* NimblCut shared script: Download button behavior (QR on desktop, direct App Store link on phones/tablets). No tracking. */
(function () {
  var APP = "https://apps.apple.com/app/id6843826535";
  var base = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/site\.js(\?.*)?$/, "") : "assets/";
  function isMobile() {
    var ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod|Android/i.test(ua)) return true;
    if (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) return true; /* iPadOS */
    return window.matchMedia && window.matchMedia("(max-width: 767px)").matches;
  }
  var modal, lastFocus;
  function build() {
    modal = document.createElement("div");
    modal.className = "dl-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "dl-title");
    modal.innerHTML =
      '<div class="dl-card">' +
      '<button class="dl-close" type="button" aria-label="Close">&times;</button>' +
      '<h2 id="dl-title">Get NimblCut</h2>' +
      '<p>Scan with your iPhone or iPad camera.</p>' +
      '<img class="dl-qr" src="' + base + 'img/qr-appstore.svg" width="210" height="210" alt="QR code that opens NimblCut on the App Store">' +
      '<a class="btn-pill lg" href="' + APP + '" target="_blank" rel="noopener">Open in the App Store</a>' +
      '<p class="dl-fine">Free to download. NimblCut Pro is a $9.99 one-time unlock.</p>' +
      '</div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    modal.querySelector(".dl-close").addEventListener("click", close);
  }
  function open() {
    if (!modal) build();
    lastFocus = document.activeElement;
    requestAnimationFrame(function () { modal.classList.add("open"); });
    modal.querySelector(".dl-close").focus();
  }
  function close() {
    if (!modal) return;
    modal.classList.remove("open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-download]");
    if (!a) return;
    if (isMobile()) { a.setAttribute("href", APP); return; } /* phones and tablets go straight to the App Store */
    e.preventDefault();
    open();
  });
  window.nimblDownload = { open: open, close: close };
})();
