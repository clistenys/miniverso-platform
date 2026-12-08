(function () {
  !(function () {
    var d = document.getElementById("catalogo");
    if (!d || !d.showModal) return;
    var v = d.querySelector("video");
    var Y = 0;
    function keep() {
      window.scrollTo({ top: Y, left: 0, behavior: "instant" });
    }
    function open(e) {
      e && e.preventDefault();
      Y = window.scrollY;
      if (!v.src) v.src = v.getAttribute("data-src");
      d.showModal();
      keep();
      requestAnimationFrame(keep);
      document.documentElement.classList.add("lp-lock");
      v.currentTime = 0;
      v.play().catch(function () {});
    }
    function close() {
      d.close();
    }
    d.addEventListener("close", function () {
      v.pause();
      document.documentElement.classList.remove("lp-lock");
      if (!d._go) keep();
      d._go = 0;
    });
    document.querySelectorAll('a[href="#catalogo"]').forEach(function (a) {
      a.addEventListener("click", open);
    });
    d.querySelector(".lp-modal-x").addEventListener("click", close);
    d.addEventListener("click", function (e) {
      e.target === d && close();
    });
    d.querySelector(".lp-modal-cta").addEventListener("click", function () {
      close();
    });
  })();
})();
