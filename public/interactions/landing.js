(function () {
  !(function () {
    const t = document.getElementById("intro"),
      e = document.getElementById("iCvs");
    if (!t) return;
    document.body.style.overflow = "hidden";
    const n = Math.min(devicePixelRatio || 1, 2),
      o = window.innerWidth,
      r = window.innerHeight;
    ((e.width = o * n),
      (e.height = r * n),
      (e.style.width = o + "px"),
      (e.style.height = r + "px"));
    const a = e.getContext("2d");
    a.scale(n, n);
    const i = new Image();
    ((i.onload = function () {
      const e = Math.min(200, 0.38 * o),
        n = (i.naturalHeight / i.naturalWidth) * e,
        l = (o - e) / 2,
        s = (r - n) / 2,
        c = document.createElement("canvas");
      ((c.width = Math.ceil(e)), (c.height = Math.ceil(n)));
      const d = c.getContext("2d");
      d.drawImage(i, 0, 0, e, n);
      const h = d.getImageData(0, 0, c.width, c.height),
        u = h.data;
      for (let t = 0; t < u.length; t += 4)
        u[t + 3] > 10 && ((u[t] = 156), (u[t + 1] = 255), (u[t + 2] = 50));
      d.putImageData(h, 0, 0);
      const m = document.createElement("canvas");
      ((m.width = c.width), (m.height = c.height));
      const y = m.getContext("2d");
      y.drawImage(i, 0, 0, e, n);
      const g = y.getImageData(0, 0, m.width, m.height).data,
        f = [];
      for (let t = 0; t < m.width; t++)
        for (let e = m.height - 1; e >= 0; e--)
          if (g[4 * (e * m.width + t) + 3] > 40) {
            f[t] = e;
            break;
          }
      const p = [];
      for (let t = 0; t < 7; t++) {
        const e = (t + 0.5) / 7,
          n = Math.floor(e * m.width),
          o = f[n] ?? m.height;
        p.push({
          sx: l + n + 8 * (Math.random() - 0.5),
          sy: s + o,
          delay: 0.2 + 0.9 * Math.random(),
          stemW: 1.5 + 2 * Math.random(),
          vy: 0,
          tipY: 0,
          blob: 3 + 3 * Math.random(),
          done: !1,
        });
      }
      let x = null;
      !(function i(d) {
        x || (x = d);
        const h = (d - x) / 1e3;
        Math.min((d - (x + 1e3 * (h - 1 / 60))) / 1e3, 0.05);
        ((a.fillStyle = "#0c0407"), a.fillRect(0, 0, o, r));
        const u = Math.min(1, h / 0.55);
        ((a.globalAlpha = u),
          a.drawImage(c, l, s, e, n),
          (a.globalAlpha = 1),
          p.forEach((t) => {
            const e = h - t.delay;
            if (e < 0 || t.done) return;
            ((t.vy += 1.5), (t.tipY += t.vy * (1 / 60)));
            const n = t.sy + t.tipY;
            if (n > r + 40) return void (t.done = !0);
            const o = t.tipY,
              i = t.stemW * Math.max(0.1, 1 - o / 160),
              l = t.blob + Math.min(o / 25, 6),
              s = Math.min(1, e / 0.3);
            if (((a.globalAlpha = s), i > 0.15 && o > 1)) {
              const e = a.createLinearGradient(t.sx - i, 0, t.sx + i, 0);
              (e.addColorStop(0, "#1e4488"),
                e.addColorStop(0.4, "#00b7e3"),
                e.addColorStop(0.7, "#82dff5"),
                e.addColorStop(1, "#1e4488"),
                a.beginPath(),
                a.moveTo(t.sx - i / 2, t.sy),
                a.bezierCurveTo(
                  t.sx - i / 2,
                  t.sy + 0.5 * o,
                  t.sx - 0.2 * i,
                  n - 0.8 * l,
                  t.sx,
                  n,
                ),
                a.bezierCurveTo(
                  t.sx + 0.2 * i,
                  n - 0.8 * l,
                  t.sx + i / 2,
                  t.sy + 0.5 * o,
                  t.sx + i / 2,
                  t.sy,
                ),
                (a.fillStyle = e),
                a.fill());
            }
            if (l > 0.5) {
              const e = a.createRadialGradient(
                t.sx - 0.3 * l,
                n - 0.3 * l,
                0,
                t.sx,
                n,
                l,
              );
              (e.addColorStop(0, "#beeffb"),
                e.addColorStop(0.5, "#00b7e3"),
                e.addColorStop(1, "#1e4488"),
                a.beginPath(),
                a.arc(t.sx, n, l, 0, 2 * Math.PI),
                (a.fillStyle = e),
                a.fill());
            }
            a.globalAlpha = 1;
          }),
          h < 2.8
            ? requestAnimationFrame(i)
            : ((t.style.transition = "opacity 0.75s ease"),
              (t.style.opacity = "0"),
              setTimeout(() => {
                (t.remove(),
                  (document.body.style.overflow = ""),
                  window.dispatchEvent(new Event("introDone")));
              }, 750)));
      })(performance.now());
    }),
      (i.src = "/assets/miniverso/marca.png"));
  })();
  const cur = document.getElementById("cur"),
    curRing = document.getElementById("cur-ring");
  let cx = innerWidth / 2,
    cy = innerHeight / 2,
    mx = cx,
    my = cy,
    rx = cx,
    ry = cy,
    rs = 36,
    tsz = 36,
    _curActive = !1,
    _isTouching = !1;
  (window.addEventListener("mousemove", (t) => {
    ((mx = t.clientX), (my = t.clientY));
  }),
    (function t() {
      ((cx += (_isTouching ? 0.1 : 0.18) * (mx - cx)),
        (cy += (_isTouching ? 0.1 : 0.18) * (my - cy)),
        (rx += 0.1 * (mx - rx)),
        (ry += 0.1 * (my - ry)),
        (rs += 0.1 * (tsz - rs)));
      const e = rs / 2;
      ((cur.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`),
        curRing &&
          ((curRing.style.width = rs + "px"),
          (curRing.style.height = rs + "px"),
          (curRing.style.transform =
            "translate(" + (rx - e) + "px," + (ry - e) + "px)")),
        requestAnimationFrame(t));
    })(),
    document
      .querySelectorAll("a,button,.svc,.gi,.pillar,.pcard,.btn,.nav-btn")
      .forEach((t) => {
        (t.addEventListener("mouseenter", () => {
          (cur.classList.add("big"),
            (tsz = 58),
            curRing && (curRing.style.borderColor = "rgba(0,183,227,.85)"));
        }),
          t.addEventListener("mouseleave", () => {
            (cur.classList.remove("big"),
              (tsz = 36),
              curRing && (curRing.style.borderColor = "rgba(0,183,227,.45)"));
          }));
      }));
  const GREEN_SEL = [
    "h2 em",
    "h3 em",
    ".hero-h1 .g",
    ".hero-tag",
    ".slabel",
    ".tl-free",
    ".go-tag",
    ".cta .sm",
    ".stat-v",
  ].join(",");
  function splitEl(t) {
    const e = (t) => {
      if (3 === t.nodeType) {
        const e = document.createDocumentFragment();
        for (const n of t.textContent)
          if (" " === n) e.appendChild(document.createTextNode(" "));
          else {
            const t = document.createElement("span");
            ((t.className = "letter"), (t.textContent = n), e.appendChild(t));
          }
        t.replaceWith(e);
      } else 1 === t.nodeType && [...t.childNodes].forEach(e);
    };
    [...t.childNodes].forEach(e);
  }
  (document.querySelectorAll(GREEN_SEL).forEach((t) => {
    (t.addEventListener("mouseenter", () => {
      const e = parseInt(window.getComputedStyle(t).fontSize) || 14,
        n = Math.min(180, Math.max(48, 2 * e));
      ((cur.style.width = n + "px"),
        (cur.style.height = n + "px"),
        cur.classList.add("big"),
        (tsz = n),
        curRing && (curRing.style.borderColor = "rgba(0,183,227,.85)"));
    }),
      t.addEventListener("mouseleave", () => {
        ((cur.style.width = ""),
          (cur.style.height = ""),
          cur.classList.remove("big"),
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
    splitEl(document.getElementById("heroH1")),
    window.addEventListener("introDone", () => {
      anime
        .timeline({ easing: "cubicBezier(0.16,1,0.3,1)" })
        .add({
          targets: "#heroTag",
          opacity: [0, 1],
          translateY: [12, 0],
          duration: 600,
        })
        .add(
          {
            targets: "#heroH1 .letter",
            translateY: ["110%", "0%"],
            opacity: [0, 1],
            duration: 1100,
            delay: anime.stagger(20),
          },
          "-=400",
        )
        .add(
          {
            targets: "#heroFoot",
            opacity: [0, 1],
            translateY: [24, 0],
            duration: 700,
          },
          "-=500",
        );
    }));
  const io = new IntersectionObserver(
    (t) => {
      t.forEach((t) => {
        t.isIntersecting &&
          (t.target.classList.add("in"), io.unobserve(t.target));
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );
  (document.querySelectorAll(".rv").forEach((t) => {
    (t.getBoundingClientRect().top > 0.92 * window.innerHeight &&
      t.classList.remove("in"),
      io.observe(t));
  }),
    document
      .querySelectorAll(
        "section, .about-grid, .svc-list, .stats, .steps, .t-cards, .pillars",
      )
      .forEach((t) => {
        Array.from(
          t.querySelectorAll(":scope > .rv, :scope > * > .rv"),
        ).forEach((t, e) => {
          t.style.transitionDelay = 0.09 * e + "s";
        });
      }));
  const cio = new IntersectionObserver(
    (t) => {
      t.forEach((t) => {
        if (!t.isIntersecting) return;
        const e = t.target,
          n = parseInt(e.dataset.target),
          o = e.querySelector(".u")?.outerHTML || "",
          r = { v: 0 };
        (anime({
          targets: r,
          v: n,
          round: 1,
          duration: 1800,
          easing: "easeOutExpo",
          update: () => {
            e.innerHTML = r.v + o;
          },
        }),
          cio.unobserve(e));
      });
    },
    { threshold: 0.4 },
  );
  (document
    .querySelectorAll(".stat-v[data-target]")
    .forEach((t) => cio.observe(t)),
    (function () {
      const t = document.getElementById("rippleCanvas");
      if (!t) return;
      const e = t.getContext("2d"),
        n = document.querySelector(".form-sec");
      let o, r;
      const a = [];
      function i() {
        ((o = t.width = n.offsetWidth), (r = t.height = n.offsetHeight));
      }
      class l {
        constructor(t, e, n) {
          ((this.x = t),
            (this.y = e),
            (this.r = 0),
            (this.maxR = n
              ? 280 * Math.random() + 120
              : 160 * Math.random() + 60),
            (this.alpha = n ? 0.6 : 0.45),
            (this.speed = n ? 3 * Math.random() + 2 : 2 * Math.random() + 1.2));
        }
        update() {
          ((this.r += this.speed),
            (this.alpha = Math.max(0, this.alpha - 0.006)));
        }
        draw() {
          (e.beginPath(),
            e.arc(this.x, this.y, this.r, 0, 2 * Math.PI),
            (e.strokeStyle = `rgba(0,183,227,${this.alpha})`),
            (e.lineWidth = 1.2),
            e.stroke());
          const t = e.createRadialGradient(
            this.x,
            this.y,
            0,
            this.x,
            this.y,
            this.r,
          );
          (t.addColorStop(0, `rgba(0,183,227,${0.1 * this.alpha})`),
            t.addColorStop(1, "rgba(0,183,227,0)"),
            e.beginPath(),
            e.arc(this.x, this.y, this.r, 0, 2 * Math.PI),
            (e.fillStyle = t),
            e.fill());
        }
        get dead() {
          return this.alpha <= 0 || this.r >= this.maxR;
        }
      }
      let s = 0;
      (n.addEventListener("mousemove", (t) => {
        const e = n.getBoundingClientRect(),
          o = t.clientX - e.left,
          r = t.clientY - e.top,
          i = Date.now();
        i - s > 90 && (a.push(new l(o, r, !1)), (s = i));
      }),
        n.addEventListener("click", (t) => {
          const e = n.getBoundingClientRect(),
            o = t.clientX - e.left,
            r = t.clientY - e.top;
          for (let t = 0; t < 6; t++) a.push(new l(o, r, !0));
        }),
        window.addEventListener("resize", i),
        i(),
        (function t() {
          e.clearRect(0, 0, o, r);
          for (let t = a.length - 1; t >= 0; t--)
            (a[t].update(), a[t].draw(), a[t].dead && a.splice(t, 1));
          requestAnimationFrame(t);
        })());
    })(),
    (function () {
      const t = document.getElementById("gameCanvas");
      if (!t) return;
      const e = t.getContext("2d"),
        n = document.getElementById("gameOverlay"),
        o = document.getElementById("goTitle"),
        r = document.getElementById("goScore"),
        a = document.getElementById("goBtn"),
        i = document.getElementById("scoreLive"),
        l = document.getElementById("scoreHi"),
        s = document.getElementById("scoreSpd"),
        c = "#0c0407",
        d = "#1e1645",
        h = "#1e4488",
        u = "#00b7e3",
        m = "#beeffb",
        y = window.innerWidth <= 960,
        g = y ? 400 : 800,
        f = y ? 380 : 240,
        p = f - 48,
        x = p + 1;
      ((t.width = g), (t.height = f));
      let v = !1,
        w = !1,
        E = 0,
        b = parseInt(localStorage.getItem("MiniversoRunnerHi") || "0");
      const S = y ? 2 : 3.5;
      let M = 0,
        C = S,
        I = [],
        R = [];
      l.textContent = b;
      for (let t = 0; t < 12; t++)
        R.push({
          x: Math.random() * g,
          y: 12 + 60 * Math.random(),
          w: Math.floor(18 * Math.random()) + 6,
          sp: 0.4 + 0.4 * Math.random(),
        });
      function L(t, n, o, r, a) {
        ((e.fillStyle = a),
          e.fillRect(
            Math.round(t),
            Math.round(n),
            Math.round(o),
            Math.round(r),
          ));
      }
      function T(t, n, o) {
        const r = Math.floor(o / 8) % 2,
          a = !A.onGround,
          i = t - 10,
          l = n - 36;
        (L(i + 4, l + 1, 12, 11, h),
          L(i + 3, l + 2, 14, 9, h),
          L(i + 5, l, 10, 1, u),
          L(i + 3, l + 1, 2, 1, u),
          L(i + 15, l + 1, 2, 1, u),
          L(i + 2, l + 2, 1, 10, u),
          L(i + 17, l + 2, 1, 10, u),
          L(i + 3, l + 12, 2, 1, u),
          L(i + 15, l + 12, 2, 1, u),
          L(i + 5, l + 13, 10, 1, u),
          L(i + 5, l + 1, 4, 1, m),
          L(i + 5, l + 2, 1, 2, m),
          L(i + 4, l + 3, 12, 8, d),
          L(i + 5, l + 4, 4, 5, c),
          L(i + 5, l + 5, 4, 3, u),
          L(i + 6, l + 5, 2, 2, m),
          L(i + 11, l + 4, 4, 5, c),
          L(i + 11, l + 5, 4, 3, u),
          L(i + 12, l + 5, 2, 2, m),
          L(i + 9, l + 6, 2, 2, h),
          L(i + 14, l - 3, 2, 5, h),
          L(i + 13, l - 5, 4, 3, u),
          L(i + 14, l - 6, 2, 1, m),
          L(i + 7, l + 14, 6, 2, h),
          L(i + 5, l + 16, 10, 10, h),
          L(i + 6, l + 17, 6, 2, u),
          L(i + 9, l + 16, 2, 10, d),
          L(i + 7, l + 21, 2, 2, u),
          0 === r
            ? (L(i + 1, l + 17, 4, 3, h), L(i + 15, l + 19, 4, 3, h))
            : (L(i + 1, l + 19, 4, 3, h), L(i + 15, l + 17, 4, 3, h)),
          a
            ? (L(i + 5, l + 26, 4, 6, h), L(i + 11, l + 26, 4, 6, h))
            : 0 === r
              ? (L(i + 5, l + 26, 4, 8, h),
                L(i + 11, l + 26, 4, 4, h),
                L(i + 3, l + 32, 6, 3, h),
                L(i + 11, l + 28, 5, 3, h))
              : (L(i + 5, l + 26, 4, 4, h),
                L(i + 11, l + 26, 4, 8, h),
                L(i + 5, l + 28, 5, 3, h),
                L(i + 11, l + 32, 6, 3, h)),
          A.onGround &&
            ((e.fillStyle = "rgba(0,183,227,0.2)"),
            e.beginPath(),
            e.ellipse(t, n + 2, 14, 3, 0, 0, 2 * Math.PI),
            e.fill()));
      }
      function B(t) {
        const n = t.x,
          o = t.y;
        if ("plant" === t.type)
          (L(n + 7, o + 12, 6, t.h - 12, h),
            L(n + 8, o + 14, 4, t.h - 16, d),
            L(n + 2, o + 24, 7, 4, h),
            L(n + 2, o + 16, 4, 10, h),
            L(n + 11, o + 28, 7, 4, h),
            L(n + 14, o + 20, 4, 10, h),
            L(n + 5, o, 10, 10, u),
            L(n + 7, o + 2, 6, 6, m),
            L(n + 9, o + 1, 2, 2, c),
            L(n + 3, o + 20, 2, 2, u),
            L(n + 15, o + 28, 2, 2, u));
        else if ("crystal" === t.type) {
          const r = n + t.w / 2;
          ((e.fillStyle = h),
            e.beginPath(),
            e.moveTo(r, o),
            e.lineTo(n, o + 0.4 * t.h),
            e.lineTo(n + 4, o + t.h),
            e.lineTo(r, o + 0.5 * t.h),
            e.closePath(),
            e.fill(),
            (e.fillStyle = u),
            e.beginPath(),
            e.moveTo(r, o),
            e.lineTo(n + t.w, o + 0.4 * t.h),
            e.lineTo(n + t.w - 4, o + t.h),
            e.lineTo(r, o + 0.5 * t.h),
            e.closePath(),
            e.fill(),
            (e.fillStyle = m),
            e.beginPath(),
            e.moveTo(r, o + 4),
            e.lineTo(r - 6, o + 0.5 * t.h),
            e.lineTo(r, o + 0.6 * t.h),
            e.lineTo(r + 6, o + 0.5 * t.h),
            e.closePath(),
            e.fill(),
            L(r - 1, o, 2, 3, m));
        } else
          "plant-sm" === t.type
            ? (L(n + 5, o + 8, 4, t.h - 8, h),
              L(n + 6, o + 10, 2, t.h - 12, d),
              L(n + 1, o + 18, 5, 3, h),
              L(n + 1, o + 12, 3, 8, h),
              L(n + 8, o + 22, 5, 3, h),
              L(n + 10, o + 16, 3, 8, h),
              L(n + 3, o, 8, 8, u),
              L(n + 5, o + 2, 4, 4, m),
              L(n + 6, o + 1, 2, 2, c))
            : "duo" === t.type &&
              (B({ x: n, y: o + 8, w: 22, h: t.h - 8, type: "plant-sm" }),
              B({ x: n + 24, y: o, w: 22, h: t.h, type: "crystal" }));
      }
      const A = {
          x: y ? 60 : 100,
          y: x,
          w: 20,
          h: 36,
          vy: 0,
          onGround: !0,
          jump() {
            this.onGround && ((this.vy = y ? -10 : -11), (this.onGround = !1));
          },
        },
        P = [
          function (t) {
            return { x: t, y: x - 34, w: 20, h: 34, type: "plant" };
          },
          function (t) {
            return { x: t, y: x - 42, w: 24, h: 42, type: "crystal" };
          },
          function (t) {
            return { x: t, y: x - 26, w: 16, h: 26, type: "plant-sm" };
          },
          function (t) {
            return { x: t, y: x - 42, w: 48, h: 42, type: "duo" };
          },
        ];
      let q = 70;
      function G() {
        (M++,
          (E = Math.floor(M / 6)),
          R.forEach((t) => {
            ((t.x -= t.sp), t.x + t.w < 0 && (t.x = g + 10));
          }),
          M >= q &&
            (!(function () {
              const t = P[Math.floor(Math.random() * P.length)];
              I.push(t(g + 40));
            })(),
            (q =
              M + Math.floor(55 * Math.random()) + 50 - Math.min(E / 12, 20))),
          I.forEach((t) => {
            t.x -= C;
          }),
          (I = I.filter((t) => t.x > -80)),
          (A.vy += 0.55),
          (A.y += A.vy),
          A.y >= x && ((A.y = x), (A.vy = 0), (A.onGround = !0)),
          A.y < 0 && ((A.y = 0), (A.vy = 0)));
        const t = A.x - 7,
          e = A.y - A.h + 6,
          n = A.h - 8;
        for (const o of I)
          if (
            t < o.x + o.w - 2 &&
            t + 14 > o.x + 2 &&
            e < o.y + o.h - 2 &&
            e + n > o.y + 2
          )
            return void k();
        ((i.textContent = E), (s.textContent = "1x"));
      }
      function H() {
        L(0, 0, g, f, c);
        for (let t = 0; t < f; t += 4)
          ((e.fillStyle = "rgba(0,0,0,0.18)"), e.fillRect(0, t, g, 2));
        (R.forEach((t) => {
          (L(t.x, t.y, t.w, 4, d), L(t.x + 2, t.y - 2, t.w - 4, 2, d));
        }),
          L(0, p, g, 2, h),
          L(0, p + 2, g, 2, d));
        const t = (M * C * 0.4) % 32;
        for (let e = 0; e < g; e += 32) L((e - t + g) % g, p + 6, 16, 2, d);
        (I.forEach((t) => B(t)),
          T(A.x, A.y, M),
          (e.font = 'bold 12px "JetBrains Mono",monospace'),
          (e.fillStyle = u),
          e.fillText("HI:" + String(b).padStart(5, "0"), g - 130, 20),
          (e.fillStyle = m),
          e.fillText(String(E).padStart(5, "0"), g - 58, 20),
          (e.fillStyle = h),
          e.fillText("VEL:" + C.toFixed(1) + "x", 10, 20),
          (e.strokeStyle = d),
          (e.lineWidth = 4),
          e.strokeRect(2, 2, g - 4, f - 4));
      }
      function k() {
        ((w = !0),
          (v = !1),
          E > b &&
            ((b = E),
            (l.textContent = b),
            localStorage.setItem("MiniversoRunnerHi", b)),
          (o.textContent = E > b ? "Novo recorde!" : "Game Over"),
          (r.textContent = "Score: " + E + (E >= b && E > 0 ? " 🏆 " : "")),
          (a.textContent = "Jogar de novo ↑"),
          n.classList.remove("hidden"));
      }
      function z() {
        ((A.y = x),
          (A.vy = 0),
          (A.onGround = !0),
          (I = []),
          (M = 0),
          (E = 0),
          (C = S),
          (q = 70),
          (w = !1),
          (v = !0),
          n.classList.add("hidden"),
          D());
      }
      function D() {
        v && (G(), H(), requestAnimationFrame(D));
      }
      function W() {
        v && !w ? A.jump() : v || z();
      }
      (!(function t() {
        if (!v) {
          L(0, 0, g, f, c);
          for (let t = 0; t < f; t += 4)
            ((e.fillStyle = "rgba(0,0,0,0.18)"), e.fillRect(0, t, g, 2));
          (R.forEach((t) => {
            ((t.x -= 0.3 * t.sp),
              t.x + t.w < 0 && (t.x = g + 10),
              L(t.x, t.y, t.w, 4, d),
              L(t.x + 2, t.y - 2, t.w - 4, 2, d));
          }),
            L(0, p, g, 2, h),
            L(0, p + 2, g, 2, d),
            T(A.x, x, Date.now() / 80),
            (e.strokeStyle = d),
            (e.lineWidth = 4),
            e.strokeRect(2, 2, g - 4, f - 4),
            requestAnimationFrame(t));
        }
      })(),
        window.addEventListener("keydown", (t) => {
          ("Space" !== t.code && "ArrowUp" !== t.code) ||
            (t.preventDefault(), W());
        }),
        document.getElementById("gameArena").addEventListener(
          "touchstart",
          (t) => {
            (t.preventDefault(), W());
          },
          { passive: !1 },
        ),
        document.getElementById("gameArena").addEventListener("click", W),
        a.addEventListener("click", (t) => {
          (t.stopPropagation(), z());
        }),
        window.addEventListener(
          "touchmove",
          (t) => {
            ((mx = t.touches[0].clientX), (my = t.touches[0].clientY));
            if (cur) {
              const _pts = [
                { x: mx, y: my },
                { x: mx + 24, y: my },
                { x: mx - 24, y: my },
                { x: mx, y: my - 16 },
                { x: mx, y: my + 16 },
              ];
              let el = null;
              for (const p of _pts) {
                const _e = document.elementFromPoint(p.x, p.y);
                if (
                  _e &&
                  (getComputedStyle(_e).color === "rgb(0,183,227)" ||
                    getComputedStyle(_e).color === "rgb(0,183,227)" ||
                    (_e.closest && _e.closest(".g,.about-hint em,.hero-h1 .g")))
                ) {
                  el = _e;
                  break;
                }
              }
              const g = !!el;
              cur.style.opacity = g ? "1" : "0";
              _curActive = !!g;
              if (g && el) {
                const fs = parseFloat(getComputedStyle(el).fontSize);
                const sz = Math.round(Math.max(60, Math.min(180, fs * 2.2)));
                cur.style.width = sz + "px";
                cur.style.height = sz + "px";
              }
            }
          },
          { passive: !0 },
        ),
        window.addEventListener(
          "touchmove",
          (t) => {
            _curActive && t.preventDefault();
          },
          { passive: !1 },
        ),
        window.addEventListener(
          "touchstart",
          (t) => {
            _isTouching = !0;
            mx = t.touches[0].clientX;
            my = t.touches[0].clientY;
            cx = mx;
            cy = my;
            if (cur) {
              const _pts = [
                { x: mx, y: my },
                { x: mx + 24, y: my },
                { x: mx - 24, y: my },
                { x: mx, y: my - 16 },
                { x: mx, y: my + 16 },
              ];
              let el = null;
              for (const p of _pts) {
                const _e = document.elementFromPoint(p.x, p.y);
                if (
                  _e &&
                  (getComputedStyle(_e).color === "rgb(0,183,227)" ||
                    getComputedStyle(_e).color === "rgb(0,183,227)" ||
                    (_e.closest && _e.closest(".g,.about-hint em,.hero-h1 .g")))
                ) {
                  el = _e;
                  break;
                }
              }
              const g = !!el;
              if (g) {
                const fs = parseFloat(getComputedStyle(el).fontSize);
                const sz = Math.round(Math.max(60, Math.min(180, fs * 2.2)));
                cur.style.width = sz + "px";
                cur.style.height = sz + "px";
              }
              cur.style.opacity = g ? "1" : "0";
              _curActive = !!g;
            }
          },
          { passive: !0 },
        ),
        window.addEventListener("touchend", () => {
          _isTouching = !1;
          _curActive = !1;
          cur && (cur.style.opacity = "0");
        }));
    })());
})();
