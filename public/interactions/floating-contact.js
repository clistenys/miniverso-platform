(function () {
  !(function () {
    var b = document.getElementById("waFloat"),
      h = document.getElementById("hero");
    if (!b || !h || !("IntersectionObserver" in window)) return;
    var out = !1,
      end = new Set();
    function u() {
      b.classList.toggle("on", out && !end.size);
    }
    new IntersectionObserver(
      function (e) {
        out = !e[0].isIntersecting;
        u();
      },
      { threshold: 0.25 },
    ).observe(h);
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        x.isIntersecting ? end.add(x.target) : end.delete(x.target);
      });
      u();
    });
    ["contato", "formulario"].forEach(function (i) {
      var el = document.getElementById(i);
      el && io.observe(el);
    });
    var f = document.querySelector("footer");
    f && io.observe(f);
  })();
})();
