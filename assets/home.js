/* NimblCut home: scroll reveal, scroll-linked hero video, sound toggle. No tracking. */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* Reveal on scroll */
  var items = [].slice.call(document.querySelectorAll(".reveal"));
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* Scroll-linked hero video */
  var section = document.getElementById("video-scroll");
  var stage = section && section.querySelector(".video-stage");
  var video = document.getElementById("hero-video");
  var pill = document.getElementById("sound-pill");
  var ticking = false;
  function update() {
    ticking = false;
    if (!section || reduce) return;
    var r = section.getBoundingClientRect();
    var vh = window.innerHeight;
    var total = r.height - vh;
    var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    /* ease so it settles gently */
    var e = p * p * (3 - 2 * p);
    section.style.setProperty("--p", e.toFixed(4));
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();

  /* Play only while visible */
  if (video) {
    if (reduce) {
      video.removeAttribute("autoplay"); video.pause();
      video.setAttribute("controls", "");
    } else if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { var pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); }
          else video.pause();
        });
      }, { threshold: 0.05 }).observe(video);
    }
  }
  if (pill && video) {
    pill.addEventListener("click", function () {
      var willUnmute = video.muted;
      video.muted = !willUnmute;
      if (willUnmute) { video.volume = 0.9; var pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); }
      pill.setAttribute("aria-pressed", willUnmute ? "true" : "false");
      pill.querySelector(".label").textContent = willUnmute ? "Sound on" : "Sound off";
    });
  }

  /* Gentle parallax on phones */
  var par = [].slice.call(document.querySelectorAll("[data-parallax]"));
  if (par.length && !reduce) {
    var pt = false;
    var run = function () {
      pt = false;
      var vh = window.innerHeight;
      par.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var k = parseFloat(el.getAttribute("data-parallax")) || 0.06;
        var off = ((r.top + r.height / 2) - vh / 2) * k;
        el.style.translate = "0 " + off.toFixed(1) + "px";
      });
    };
    window.addEventListener("scroll", function () { if (!pt) { pt = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }
})();
