(function () {
  !(function () {
    const t = document.getElementById("about-particles");
    if (!t || "undefined" == typeof THREE) return;
    if (window.innerWidth <= 960) return;
    const e = () => t.offsetWidth,
      n = () => t.offsetHeight,
      i = new THREE.Scene(),
      o = new THREE.PerspectiveCamera(52, e() / n(), 0.1, 100);
    o.position.z = 6.5;
    const a = new THREE.WebGLRenderer({ antialias: !0 });
    (a.setPixelRatio(Math.min(devicePixelRatio, 2)),
      a.setSize(e(), n()),
      (a.outputColorSpace = THREE.SRGBColorSpace),
      a.setClearColor(0x0c0407, 1),
      t.appendChild(a.domElement));
    const s = 1e4,
      l = new Float32Array(3 * s),
      r = new Float32Array(3 * s),
      c = new Float32Array(3 * s).fill(0),
      d = new Float32Array(3 * s),
      h = window._oculusPositions;
    for (let t = 0; t < s; t++) {
      ((r[3 * t] = h[3 * t]),
        (r[3 * t + 1] = h[3 * t + 1]),
        (r[3 * t + 2] = h[3 * t + 2]),
        (l[3 * t] = h[3 * t] + 1.8 * (Math.random() - 0.5)),
        (l[3 * t + 1] = h[3 * t + 1] + 1.8 * (Math.random() - 0.5)),
        (l[3 * t + 2] = h[3 * t + 2] + 1.8 * (Math.random() - 0.5)));
      const e = 0.55 + 0.45 * Math.random();
      ((d[3 * t] = 0), (d[3 * t + 1] = 0.718 * e), (d[3 * t + 2] = 0.89 * e));
    }
    const u = new THREE.BufferGeometry();
    (u.setAttribute("position", new THREE.BufferAttribute(l, 3)),
      u.setAttribute("color", new THREE.BufferAttribute(d, 3)));
    const f = new THREE.PointsMaterial({
        size: 0.024,
        vertexColors: !0,
        transparent: !0,
        opacity: 0,
        sizeAttenuation: !0,
        depthWrite: !1,
      }),
      p = new THREE.Points(u, f);
    i.add(p);
    let m = 0;
    const y = setInterval(() => {
        ((m = Math.min(1, m + 0.018)),
          (f.opacity = 0.9 * m),
          m >= 1 && clearInterval(y));
      }, 16),
      x = { x: 0, y: 0 },
      w = { x: 0, y: 0 };
    let g = !1,
      E = !1,
      M = "idle",
      v = [],
      b = 0,
      R = 0,
      T = 1.15,
      A = !1,
      C = null,
      I = !1,
      H = { x: 0, y: 0 };
    function P(t, e) {
      ((w.x = t), (w.y = e));
      const n = Math.tan(THREE.MathUtils.degToRad(26));
      ((x.x = t * n * o.position.z * o.aspect),
        (x.y = e * n * o.position.z),
        (g = !0));
    }
    function z(t, e, n) {
      return t[e].y < t[n].y;
    }
    function S(t) {
      const e = t[4].x - t[8].x,
        n = t[4].y - t[8].y,
        i = t[9].x - t[0].x,
        o = t[9].y - t[0].y,
        a = Math.sqrt(i * i + o * o) || 0.01;
      return Math.sqrt(e * e + n * n) / a;
    }
    function B(t) {
      if (S(t) < 0.38) return "pinch";
      const e = (function (t) {
        return [z(t, 8, 6), z(t, 12, 10), z(t, 16, 14), z(t, 20, 18)].filter(
          Boolean,
        ).length;
      })(t);
      return 0 === e ? "fist" : 1 === e && z(t, 8, 6) ? "point" : "open";
    }
    (t.addEventListener("mousedown", (t) => {
      E ||
        ((I = !0),
        (H = { x: t.clientX, y: t.clientY }),
        (g = !1),
        (M = "idle"));
    }),
      window.addEventListener("mouseup", () => {
        I = !1;
      }),
      window.addEventListener("mousemove", (e) => {
        const n = t.getBoundingClientRect(),
          i =
            e.clientX >= n.left &&
            e.clientX <= n.right &&
            e.clientY >= n.top &&
            e.clientY <= n.bottom;
        if (I)
          return (
            (b += 0.012 * (e.clientX - H.x)),
            (R += 0.008 * (e.clientY - H.y)),
            (R = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, R))),
            void (H = { x: e.clientX, y: e.clientY })
          );
        i
          ? E ||
            (P(
              ((e.clientX - n.left) / n.width) * 2 - 1,
              -(((e.clientY - n.top) / n.height) * 2 - 1),
            ),
            (M = "point"))
          : E || ((g = !1), (M = "idle"));
      }));
    t.addEventListener(
      "touchstart",
      (e) => {
        if (E) return;
        H = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        I = !1;
        vx = 0;
        vy = 0;
        g = !1;
        M = "idle";
      },
      { passive: !0 },
    );
    t.addEventListener(
      "touchmove",
      (e) => {
        if (E) return;
        const tx = e.touches[0].clientX,
          ty = e.touches[0].clientY;
        const dx = tx - H.x,
          dy = ty - H.y;
        if (!I) {
          if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
          if (Math.abs(dy) > Math.abs(dx)) return;
          I = !0;
        }
        e.preventDefault();
        b += 0.014 * dx;
        R += 0.009 * dy;
        R = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, R));
        vx = 0.6 * vx + 0.4 * dx;
        vy = 0.6 * vy + 0.4 * dy;
        H = { x: tx, y: ty };
      },
      { passive: !1 },
    );
    t.addEventListener("touchend", () => {
      I = !1;
      b += 0.06 * vx;
      R += 0.04 * vy;
      R = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, R));
      vx = 0;
      vy = 0;
    });
    const O = [null, null],
      D = 0.5;
    const L = [];
    function U(t) {
      const e = [0, 5, 9, 13, 17];
      let n = 0,
        i = 0;
      return (
        e.forEach((e) => {
          ((n += t[e].x), (i += t[e].y));
        }),
        { x: n / e.length, y: i / e.length }
      );
    }
    const W = document.createElement("canvas");
    ((W.id = "hand-preview"),
      (W.style.cssText =
        "position:fixed;right:48px;width:220px;height:165px;border-radius:12px;border:1px solid #00b7e3;box-shadow:0 0 18px rgba(0,183,227,.15);z-index:199;display:none;"),
      document.body.appendChild(W));
    const k = W.getContext("2d"),
      F = document.getElementById("hand-btn"),
      q = document.getElementById("hand-video");
    let X = null,
      Y = null,
      j = 0,
      vx = 0,
      vy = 0;
    const G = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [0, 5],
        [5, 6],
        [6, 7],
        [7, 8],
        [5, 9],
        [9, 10],
        [10, 11],
        [11, 12],
        [9, 13],
        [13, 14],
        [14, 15],
        [15, 16],
        [13, 17],
        [17, 18],
        [18, 19],
        [19, 20],
        [0, 17],
      ],
      N = {
        idle: "",
        point: "INDICADOR · CURSOR",
        open: "MÃO ABERTA · EMPURRAR",
        fist: "PUNHO · ATRAIR",
        pinch: "PINCH · GIRAR",
      };
    function _(t, e) {
      ((W.width = q.videoWidth || 640), (W.height = q.videoHeight || 480));
      const n = W.width,
        i = W.height;
      (k.save(),
        k.scale(-1, 1),
        k.translate(-n, 0),
        k.drawImage(q, 0, 0, n, i),
        k.restore(),
        t &&
          ((k.strokeStyle = "rgba(0,183,227,0.75)"),
          (k.lineWidth = Math.max(1, 0.006 * n)),
          G.forEach(([e, o]) => {
            const a = (1 - t[e].x) * n,
              s = t[e].y * i,
              l = (1 - t[o].x) * n,
              r = t[o].y * i;
            (k.beginPath(), k.moveTo(a, s), k.lineTo(l, r), k.stroke());
          }),
          t.forEach((t) => {
            const e = (1 - t.x) * n,
              o = t.y * i;
            (k.beginPath(),
              k.arc(e, o, 0.013 * n, 0, 2 * Math.PI),
              (k.fillStyle = "#00b7e3"),
              k.fill());
          })));
      const o = e ? "DOIS DEDOS · ZOOM" : N[M] || "";
      if (o) {
        const t = Math.round(0.052 * n);
        k.font = `700 ${t}px Inter Tight,sans-serif`;
        const e = k.measureText(o).width;
        ((k.fillStyle = "rgba(0,0,0,0.55)"),
          k.fillRect(n / 2 - e / 2 - 10, i - t - 14, e + 20, t + 12),
          (k.fillStyle = "#00b7e3"),
          (k.textAlign = "center"),
          (k.textBaseline = "bottom"),
          k.fillText(o, n / 2, i - 8));
      }
    }
    let V = null;
    const $ = new Hands({ locateFile: (t) => `/vendor/mediapipe/${t}` });
    async function Z() {
      if (navigator.mediaDevices)
        try {
          ((Y = await navigator.mediaDevices.getUserMedia({
            video: { width: 640, height: 480, facingMode: "user" },
          })),
            (q.srcObject = Y),
            await q.play(),
            (X = new Camera(q, {
              onFrame: async () => {
                E && (await $.send({ image: q }));
              },
              width: 640,
              height: 480,
            })),
            await X.start(),
            (E = !0),
            (j = Date.now()));
          var t = document.getElementById("aboutActCam");
          if (t) {
            var e = t.getBoundingClientRect();
            W.style.top = e.bottom + 8 + "px";
          }
          ((W.style.display = "block"),
            (F.innerHTML = '<div class="hb-main">◉ &nbsp;DESATIVAR</div>'),
            F.classList.add("active"));
        } catch (t) {
          alert("Câmera não disponível: " + t.message);
        }
    }
    function J() {
      if (X) {
        try {
          X.stop();
        } catch (t) {}
        X = null;
      }
      (Y && (Y.getTracks().forEach((t) => t.stop()), (Y = null)),
        (q.srcObject = null),
        (E = !1),
        (g = !1),
        (M = "idle"),
        (v = []),
        (C = null),
        (V = null),
        (W.style.display = "none"),
        (A = !0),
        (F.innerHTML =
          '<div class="hb-main">ATIVE A CÂMERA</div><div class="hb-sub">use as mãos para interagir</div>'),
        F.classList.remove("active"));
    }
    ($.setOptions({
      maxNumHands: 2,
      modelComplexity: 1,
      minDetectionConfidence: 0.75,
      minTrackingConfidence: 0.6,
    }),
      $.onResults((t) => {
        if (!E || Date.now() - j < 1200) return;
        const e = t.multiHandLandmarks || [],
          n = e.map((t, e) =>
            (function (t, e) {
              return O[e]
                ? ((O[e] = t.map((t, n) => ({
                    x: 0.5 * O[e][n].x + t.x * D,
                    y: 0.5 * O[e][n].y + t.y * D,
                    z: 0.5 * O[e][n].z + t.z * D,
                  }))),
                  O[e])
                : ((O[e] = t.map((t) => ({ x: t.x, y: t.y, z: t.z }))), O[e]);
            })(t, e),
          );
        if (
          (e.length < 2 && (O[1] = null),
          e.length < 1 && (O[0] = null),
          2 === n.length && S(n[0]) < 0.38 && S(n[1]) < 0.38)
        ) {
          _(n[0], !0);
          const t = (n[0][4].x + n[0][8].x) / 2,
            e = (n[0][4].y + n[0][8].y) / 2,
            i = (n[1][4].x + n[1][8].x) / 2,
            o = (n[1][4].y + n[1][8].y) / 2,
            a = Math.sqrt((t - i) ** 2 + (e - o) ** 2);
          return (
            null !== V && (T = Math.max(0.3, Math.min(3, T + 4.5 * (a - V)))),
            (V = a),
            (C = null),
            (g = !1),
            void (M = "pinch")
          );
        }
        V = null;
        const i = n[0];
        if ((_(i || null, !1), i)) {
          if (
            ((M = (function (t) {
              (L.push(t), L.length > 5 && L.shift());
              const e = {};
              return (
                L.forEach((t) => (e[t] = (e[t] || 0) + 1)),
                Object.entries(e).sort((t, e) => e[1] - t[1])[0][0]
              );
            })(B(i))),
            "pinch" === M)
          ) {
            g = !1;
            const t = -(((i[4].x + i[8].x) / 2) * 2 - 1),
              e = -(((i[4].y + i[8].y) / 2) * 2 - 1);
            (C &&
              ((b -= 4 * (t - C.x)),
              (R -= 3 * (e - C.y)),
              (R = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, R)))),
              (C = { x: t, y: e }),
              (v = []));
          } else if ("fist" === M) {
            ((C = null), (g = !0));
            const t = U(i);
            (P(-(2 * t.x - 1), -(2 * t.y - 1)), (v = []));
          } else if ("open" === M) {
            ((C = null),
              (g = !0),
              (v = [4, 8, 12, 16, 20].map((t) => ({
                x: -(2 * i[t].x - 1),
                y: -(2 * i[t].y - 1),
              }))));
            const t = U(i);
            P(-(2 * t.x - 1), -(2 * t.y - 1));
          } else
            ((C = null),
              (g = !0),
              P(-(2 * i[8].x - 1), -(2 * i[8].y - 1)),
              (v = []));
          if ("undefined" != typeof mx) {
            const t = U(i);
            ((mx = (1 - t.x) * window.innerWidth),
              (my = t.y * window.innerHeight));
          }
        } else ((L.length = 0), (C = null), (g = !1), (M = "idle"), (v = []));
      }),
      F && F.addEventListener("click", () => (E ? J() : Z())));
    var K = null;
    window._aboutParticles = {
      toggleCamera: async function () {
        E ? (J(), K && K(!1)) : (await Z(), K && K(!0));
      },
      deactivate: function () {
        E && (J(), K && K(!1));
      },
      onCameraChange: function (t) {
        K = t;
      },
      isCameraActive: function () {
        return E;
      },
    };
    let Q = 0,
      tt = 0,
      et = 1,
      nt = 0,
      it = 0,
      ot = 0,
      at = 6.5;
    function st(t, e, n, i, o, a, s, l, r) {
      const d = t[e] * et - t[i] * nt + p.position.x,
        h = t[n],
        u = t[e] * nt + t[i] * et,
        f = at - u;
      if (f < 0.1) return;
      const m = d / (f * ot) - o,
        y = h / (f * it) - a,
        x = m * m + y * y;
      if (x >= l * l || x < 1e-10) return;
      const w = ((l - Math.sqrt(x)) / l) * r,
        g = d - f * o * ot,
        E = h - f * a * it,
        M = Math.sqrt(g * g + E * E) || 1e-5,
        v = s ? -1 : 1;
      ((c[e] += (g / M) * et * w * v),
        (c[n] += (E / M) * w * v),
        (c[i] += (-g / M) * nt * w * v));
    }
    function lt() {
      const t = e(),
        i = n();
      if (t < 10 || i < 10) return;
      ((o.aspect = t / i), o.updateProjectionMatrix(), a.setSize(t, i));
      const s =
        Math.tan(THREE.MathUtils.degToRad(26)) * o.position.z * o.aspect;
      if (window.innerWidth <= 960) p.position.x = 0;
      else {
        const e = (t - 96 - 60) / 2.5,
          n = ((48 + e + 60 + 0.75 * e) / t) * 2 - 1;
        p.position.x = n * s - 0.35;
      }
    }
    (lt(),
      (function t() {
        (requestAnimationFrame(t), (tt += 0.006));
        const e = u.attributes.position.array;
        if (A) {
          var n = T - 1.15,
            l = b,
            d = R;
          (Math.abs(n) > 0.002 ? (T -= 0.08 * n) : (T = 1.15),
            Math.abs(l) > 0.002 ? (b -= 0.08 * l) : (b = 0),
            Math.abs(d) > 0.002 ? (R -= 0.08 * d) : (R = 0),
            1.15 === T && 0 === b && 0 === R && (A = !1));
        }
        ((et = Math.cos(Q + b)),
          (nt = Math.sin(Q + b)),
          (it = Math.tan(THREE.MathUtils.degToRad(26))),
          (ot = it * o.aspect),
          (at = o.position.z));
        for (let t = 0; t < s; t++) {
          const n = 3 * t,
            i = n + 1,
            o = n + 2;
          g &&
            ("fist" === M
              ? st(e, n, i, o, w.x, w.y, !0, 0.45, 0.08)
              : "open" === M
                ? v.forEach((t) => {
                    st(e, n, i, o, t.x, t.y, !1, 0.32, 0.09);
                  })
                : "point" === M &&
                  st(e, n, i, o, w.x, w.y, !1, E ? 0.3 : 0.14, 0.18));
          const a = "fist" === M ? 0.032 : 0.045,
            s = 0.82;
          ((c[n] += (r[n] - e[n]) * a),
            (c[i] += (r[i] - e[i]) * a),
            (c[o] += (r[o] - e[o]) * a),
            (c[n] *= s),
            (c[i] *= s),
            (c[o] *= s),
            (e[n] += c[n]),
            (e[i] += c[i]),
            (e[o] += c[o]));
        }
        ((u.attributes.position.needsUpdate = !0),
          E || I || (Q += 0.0025),
          (p.rotation.y = Q + b),
          (p.rotation.x = 0.07 * Math.sin(0.25 * tt) + R),
          p.scale.setScalar(T),
          a.render(i, o));
      })());
    let rt = null;
    (new ResizeObserver(() => {
      (clearTimeout(rt), (rt = setTimeout(lt, 80)));
    }).observe(t),
      new IntersectionObserver(
        (t) => {
          !t[0].isIntersecting &&
            window._aboutParticles &&
            window._aboutParticles.deactivate();
        },
        { threshold: 0 },
      ).observe(document.getElementById("sobre")));
  })();
})();
