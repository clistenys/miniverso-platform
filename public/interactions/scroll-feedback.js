(function () {
  (!(function () {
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
  })(),
    (function () {
      var e = document.querySelector(".hero-visual img"),
        t = document.getElementById("heroH1"),
        n = document.querySelector(".hero-inner");
      e &&
        t &&
        n &&
        window.addEventListener(
          "scroll",
          function () {
            var o = Math.min(1, window.scrollY / window.innerHeight);
            ((e.style.transform = "translateY(" + 14 * o + "vh)"),
              (t.style.transform = "translateY(" + -6 * o + "vh)"),
              (n.style.opacity = Math.max(0, 1 - 1.6 * o)));
          },
          { passive: !0 },
        );
    })(),
    (function () {
      var e = document.getElementById("aboutPin"),
        t = document.querySelector(".about");
      if (e && t) {
        var n = window.matchMedia("(max-width:960px)").matches,
          o = 0,
          _abW = window.innerWidth;
        (r(),
          window.addEventListener("resize", function () {
            window.innerWidth !== _abW &&
              ((_abW = window.innerWidth),
              (n = window.matchMedia("(max-width:960px)").matches),
              r());
          }));
      }
      function r() {
        n
          ? (e.style.height = "")
          : ((o = document.body.dataset.scrollPreset === 'service' ? 1.8 * innerHeight : 0), (e.style.height = window.innerHeight + o + "px"));
      }
    })(),
    (function () {
      var e = document.getElementById("aboutActExp"),
        t = document.getElementById("aboutActCam");
      if (
        (e &&
          e.addEventListener("click", function () {
            if (window._aboutParticles) {
              var t = window._aboutParticles.activate();
              (e.classList.toggle("active", t),
                (e.querySelector("span").style.animation = t
                  ? "hand-pulse 1.6s ease-in-out infinite"
                  : ""));
            }
          }),
        t)
      ) {
        (t.addEventListener("click", function () {
          window._aboutParticles && window._aboutParticles.toggleCamera();
        }),
          (function e() {
            window._aboutParticles && window._aboutParticles.onCameraChange
              ? window._aboutParticles.onCameraChange(function (e) {
                  (t.classList.toggle("active", e),
                    e
                      ? ((t.innerHTML =
                          '<span style="background:#ff5555;box-shadow:0 0 6px #ff5555"></span>Desativar Câmera'),
                        (t.style.background = "rgba(255,85,85,.1)"),
                        (t.style.borderColor = "rgba(255,85,85,.6)"),
                        (t.style.color = "#ff5555"),
                        (t.style.boxShadow = "0 0 18px rgba(255,85,85,.08)"))
                      : ((t.innerHTML = "<span></span>Ativar Câmera"),
                        (t.style.background = ""),
                        (t.style.borderColor = ""),
                        (t.style.color = ""),
                        (t.style.boxShadow = "")));
                })
              : setTimeout(e, 50);
          })());
        var n = document.getElementById("sobre");
        n &&
          ((t.parentElement.style.opacity = "0"),
          (t.parentElement.style.pointerEvents = "none"),
          (t.parentElement.style.transition = "opacity .3s"),
          new IntersectionObserver(
            function (e) {
              var n = e[0].isIntersecting;
              ((t.parentElement.style.opacity = n ? "1" : "0"),
                (t.parentElement.style.pointerEvents = n ? "auto" : "none"));
            },
            { threshold: 0.1 },
          ).observe(n));
      }
    })(),
    window.matchMedia("(pointer:coarse)").matches ||
      document.querySelectorAll(".pcard").forEach(function (e) {
        ((e.style.transformStyle = "preserve-3d"),
          e.addEventListener("mousemove", function (t) {
            var n = e.getBoundingClientRect(),
              o = (t.clientX - n.left) / n.width - 0.5,
              r = (t.clientY - n.top) / n.height - 0.5;
            ((e.style.transform =
              "perspective(900px) rotateY(" +
              10 * o +
              "deg) rotateX(" +
              7 * -r +
              "deg) scale(1.025)"),
              (e.style.boxShadow = "0 20px 56px rgba(0,183,227,.12)"));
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
      var e = document.getElementById("processoTl"),
        t = document.getElementById("processoPin"),
        n = document.querySelector(".process");
      if (e && t && n) {
        var o = Array.from(e.querySelectorAll(".tl-step")),
          r = Array.from(e.querySelectorAll(".tl-conn-fill")),
          i = window.matchMedia("(max-width:960px)").matches,
          a = o.length,
          s = r.length,
          l = new Array(a).fill(!1),
          c = 0;
        var _prW = window.innerWidth;
        (d(),
          window.addEventListener("scroll", u, { passive: !0 }),
          window.addEventListener("resize", function () {
            window.innerWidth !== _prW &&
              ((_prW = window.innerWidth), d(), u());
          }),
          u());
      }
      function d() {
        i
          ? (t.style.height = "")
          : ((c = (document.body.dataset.scrollPreset === 'service' ? 4 : 1.2) * window.innerHeight),
            (t.style.height = window.innerHeight + c + "px"));
      }
      function u() {
        var e = (function () {
          if (i) {
            var e = n.getBoundingClientRect(),
              r = o[a - 1].querySelector(".tl-body").getBoundingClientRect(),
              s = window.innerHeight,
              l = s - (0.88 * s - (r.bottom - e.top));
            return l <= 0 ? 1 : Math.max(0, Math.min(1, (s - e.top) / l));
          }
          return Math.max(
            0,
            Math.min(1, -t.getBoundingClientRect().top / (0.75 * c)),
          );
        })();
        (r.forEach(function (t, n) {
          var o = Math.max(0, Math.min(1, e * s - n));
          i
            ? (t.style.height = 100 * o + "%")
            : (t.style.width = 100 * o + "%");
        }),
          o.forEach(function (t, n) {
            var o = n / (a - 1);
            if (e >= o && !l[n]) ((l[n] = !0), t.classList.add("lit"));
            else if (e < o - 0.05 && l[n]) {
              ((l[n] = !1), t.classList.remove("lit"));
              var r = t.querySelector(".tl-dot");
              ((r.style.animation = "none"),
                r.offsetHeight,
                (r.style.animation = ""));
            }
          }));
      }
    })(),
    (function () {
      var e = document.querySelector(".numbers"),
        t = document.querySelector(".proj-reel-track");
      if (t && e) {
        var n = document.querySelector(".reel-fill"),
          o = document.querySelector(".reel-hint"),
          r = !1;
        t.addEventListener("scroll", a, { passive: !0 });
        var i = window.scrollY;
        window.addEventListener(
          "scroll",
          function () {
            var n = e.getBoundingClientRect();
            if (n.top > window.innerHeight || n.bottom < 0) i = window.scrollY;
            else {
              var o = window.scrollY - i;
              ((t.scrollLeft += 0.45 * o), (i = window.scrollY), a());
            }
          },
          { passive: !0 },
        );
      }
      function a() {
        if (n) {
          var e = t.scrollWidth - t.clientWidth,
            i = e > 0 ? (t.scrollLeft / e) * 100 : 0;
          ((n.style.width = i + "%"),
            !r && t.scrollLeft > 8 && (o && o.classList.add("gone"), (r = !0)));
        }
      }
    })(),
    document.querySelectorAll(".btn,.nav-btn").forEach(function (e) {
      (e.addEventListener("mousemove", function (t) {
        var n = e.getBoundingClientRect(),
          o = t.clientX - n.left - n.width / 2,
          r = t.clientY - n.top - n.height / 2;
        e.style.transform = "translate(" + 0.22 * o + "px," + 0.22 * r + "px)";
      }),
        e.addEventListener("mouseleave", function () {
          anime({
            targets: e,
            translateX: 0,
            translateY: 0,
            duration: 500,
            easing: "cubicBezier(0.16,1,0.3,1)",
          });
        }));
    }),
    (function () {
      var e =
          '<svg viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
        t =
          '<svg viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
      document.querySelectorAll(".pcard").forEach(function (n) {
        var o = n.querySelector("video");
        if (o) {
          var r = document.createElement("span");
          ((r.className = "mute-btn"),
            (r.innerHTML = e),
            (r.title = "Ativar som"),
            r.setAttribute("role", "button"),
            r.setAttribute("tabindex", "0"),
            n.addEventListener("click", function (e) {
              e.target.closest(".mute-btn") && e.preventDefault();
            }),
            n.addEventListener("mouseenter", function () {
              o.play().catch(function () {});
            }),
            n.addEventListener("mouseleave", function () {
              ((o.muted = !0),
                (r.innerHTML = e),
                r.classList.remove("on"),
                (r.title = "Ativar som"));
            }),
            r.addEventListener("click", function (n) {
              (n.stopPropagation(),
                n.preventDefault(),
                o.muted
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
                    (o.muted = !1),
                    (o.volume = 1),
                    (r.innerHTML = t),
                    r.classList.add("on"),
                    (r.title = "Mutar"))
                  : ((o.muted = !0),
                    (r.innerHTML = e),
                    r.classList.remove("on"),
                    (r.title = "Ativar som")));
            }),
            n.appendChild(r));
        }
      });
    })());
})();
