(function () {
  function onPageReady(fn) {
    if (document.readyState === "complete") fn();
    else window.addEventListener("load", fn, { once: true });
  }
  const cur = document.getElementById("cur"),
    curRing = document.getElementById("cur-ring");
  let cx = innerWidth / 2,
    cy = innerHeight / 2,
    mx = cx,
    my = cy,
    rx = cx,
    ry = cy,
    rs = 36,
    tsz = 36;
  (window.addEventListener("mousemove", (e) => {
    ((mx = e.clientX), (my = e.clientY));
  }),
    (function e() {
      ((cx += 0.18 * (mx - cx)),
        (cy += 0.18 * (my - cy)),
        (rx += 0.1 * (mx - rx)),
        (ry += 0.1 * (my - ry)),
        (rs += 0.1 * (tsz - rs)));
      const t = rs / 2;
      ((cur.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`),
        curRing &&
          ((curRing.style.width = rs + "px"),
          (curRing.style.height = rs + "px"),
          (curRing.style.transform =
            "translate(" + (rx - t) + "px," + (ry - t) + "px)")),
        requestAnimationFrame(e));
    })(),
    document.querySelectorAll("a,button,.pcard,.filter-btn").forEach((e) => {
      (e.addEventListener("mouseenter", () => {
        (cur.classList.add("big"),
          (tsz = 58),
          curRing && (curRing.style.borderColor = "rgba(0,183,227,.85)"));
      }),
        e.addEventListener("mouseleave", () => {
          (cur.classList.remove("big"),
            (tsz = 36),
            curRing && (curRing.style.borderColor = "rgba(0,183,227,.45)"));
        }));
    }),
    document.addEventListener("mouseleave", () => {
      (cur && (cur.style.opacity = "0"),
        curRing && (curRing.style.opacity = "0"));
    }),
    document.addEventListener("mouseenter", () => {
      (cur && (cur.style.opacity = "1"),
        curRing && (curRing.style.opacity = "1"));
    }),
    (function () {
      var e = document.getElementById("scroll-prog");
      e &&
        window.addEventListener(
          "scroll",
          function () {
            var t =
              (window.scrollY /
                (document.body.scrollHeight - window.innerHeight)) *
              100;
            e.style.width = Math.min(100, Math.max(0, t)) + "%";
          },
          { passive: !0 },
        );
    })());
  const io = new IntersectionObserver(
    (e) => {
      e.forEach((e) => {
        e.isIntersecting &&
          (e.target.classList.add("in"), io.unobserve(e.target));
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
  );
  document.querySelectorAll(".rv").forEach((e) => io.observe(e));
  const videoOffsets = { "video-enot.mp4": 31 };
  document.querySelectorAll(".pcard").forEach((e) => {
    const t = e.querySelector("video");
    if (!t) return;
    const n = t.src.split("/").pop(),
      r = videoOffsets[n] || 0;
    (t.addEventListener(
      "loadedmetadata",
      () => {
        t.currentTime = r;
      },
      { once: !0 },
    ),
      e.addEventListener("mouseenter", () => {
        ((t.currentTime = r), t.play().catch(() => {}));
      }),
      e.addEventListener("mouseleave", () => {
        (t.pause(), (t.currentTime = r));
      }));
  });
  const filterBtns = document.querySelectorAll(".filter-btn"),
    cards = document.querySelectorAll(".pcard");
  if (
    (filterBtns.forEach((e) => {
      e.addEventListener("click", () => {
        (filterBtns.forEach((e) => e.classList.remove("active")),
          e.classList.add("active"));
        const t = e.dataset.filter;
        cards.forEach((e) => {
          const n = "all" === t || e.dataset.cat === t;
          anime({
            targets: e,
            opacity: n ? 1 : 0.15,
            scale: n ? 1 : 0.97,
            duration: 400,
            easing: "easeOutQuad",
          });
        });
      });
    }),
    onPageReady(() => {
      anime({
        targets: ".page-header h1",
        opacity: [0, 1],
        translateY: [40, 0],
        duration: 900,
        easing: "cubicBezier(0.16,1,0.3,1)",
      });
    }),
    document.querySelectorAll(".pcard").forEach(function (e) {
      var t = e.querySelector(".pcard-cta");
      void t;
    }),
    (function () {
      var e =
          '<svg viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
        t =
          '<svg viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
      document.querySelectorAll(".pcard").forEach(function (n) {
        var r = n.querySelector("video");
        if (r) {
          var o = document.createElement("button");
          ((o.className = "mute-btn"),
            (o.innerHTML = e),
            (o.title = "Ativar som"),
            n.addEventListener("mouseenter", function () {}),
            n.addEventListener("mouseleave", function () {
              ((r.muted = !0),
                (o.innerHTML = e),
                o.classList.remove("on"),
                (o.title = "Ativar som"));
            }),
            o.addEventListener("click", function (n) {
              (n.stopPropagation(),
                n.preventDefault(),
                r.muted
                  ? (document
                      .querySelectorAll(".pcard video")
                      .forEach(function (e) {
                        e.muted = !0;
                      }),
                    document
                      .querySelectorAll(".mute-btn")
                      .forEach(function (t) {
                        ((t.innerHTML = e),
                          t.classList.remove("on"),
                          (t.title = "Ativar som"));
                      }),
                    (r.muted = !1),
                    (o.innerHTML = t),
                    o.classList.add("on"),
                    (o.title = "Mutar"))
                  : ((r.muted = !0),
                    (o.innerHTML = e),
                    o.classList.remove("on"),
                    (o.title = "Ativar som")));
            }),
            n.appendChild(o));
        }
      });
    })(),
    window.innerWidth > 960 &&
      document.querySelectorAll(".pcard").forEach(function (e) {
        ((e.style.transformStyle = "preserve-3d"),
          e.addEventListener("mousemove", function (t) {
            var n = e.getBoundingClientRect(),
              r = (t.clientX - n.left) / n.width - 0.5,
              o = (t.clientY - n.top) / n.height - 0.5;
            ((e.style.transform =
              "perspective(900px) rotateY(" +
              8 * r +
              "deg) rotateX(" +
              6 * -o +
              "deg) scale(1.02)"),
              (e.style.boxShadow = "0 20px 56px rgba(0,183,227,.10)"));
          }),
          e.addEventListener("mouseleave", function () {
            ((e.style.transition =
              "transform .6s cubic-bezier(0.16,1,0.3,1), box-shadow .4s"),
              (e.style.transform =
                "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)"),
              (e.style.boxShadow = ""),
              setTimeout(function () {
                e.style.transition = "";
              }, 650));
          }));
      }),
    (function () {
      var e = document.getElementById("navHam"),
        t = document.getElementById("navMob");
      function n() {
        (e.classList.remove("open"),
          t.classList.remove("open"),
          (document.body.style.overflow = ""));
      }
      e &&
        t &&
        (e.addEventListener("click", function () {
          !t.classList.contains("open")
            ? (e.classList.add("open"),
              t.classList.add("open"),
              (document.body.style.overflow = "hidden"))
            : n();
        }),
        t.querySelectorAll("a").forEach(function (e) {
          e.addEventListener("click", n);
        }),
        window.addEventListener("resize", function () {
          window.innerWidth > 960 && n();
        }));
    })(),
    window.innerWidth <= 960)
  ) {
    var obs = new IntersectionObserver(
      function (e) {
        e.forEach(function (e) {
          e.isIntersecting ? e.target.play() : e.target.pause();
        });
      },
      { threshold: 0.3 },
    );
    document.querySelectorAll(".pcard video").forEach(function (e) {
      obs.observe(e);
    });
  }
})();
