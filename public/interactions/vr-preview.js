(function () {
  !(function () {
    var box = document.getElementById("lpCloud");
    if (!box) return;
    var camBtn = document.getElementById("lpCloudCam"),
      vid = document.getElementById("lpCloudVideo");

    function load(u) {
      return new Promise(function (r, j) {
        var s = document.createElement("script");
        s.src = u;
        s.crossOrigin = "anonymous";
        s.onload = r;
        s.onerror = j;
        document.head.appendChild(s);
      });
    }
    function init() {
      if (!window.THREE || !window._oculusPositions) return;
      var T = THREE,
        OV = 1.6,
        K = 0.73,
        W = function () {
          return box.clientWidth * OV;
        },
        H = function () {
          return box.clientHeight * OV;
        };
      var scene = new T.Scene(),
        cam = new T.PerspectiveCamera(40, W() / H(), 0.1, 100);
      cam.position.z = 8.4;
      var ren = new T.WebGLRenderer({ antialias: !0, alpha: !0 });
      ren.setPixelRatio(Math.min(devicePixelRatio, 2));
      ren.setSize(W(), H(), !1);
      ren.setClearColor(0, 0);
      ren.domElement.className = "lp-cloud-gl";
      box.insertBefore(ren.domElement, box.firstChild);
      var src = window._oculusPositions,
        N = src.length / 3,
        pos = new Float32Array(src.length),
        vel = new Float32Array(src.length),
        col = new Float32Array(src.length);
      for (var i = 0; i < N; i++) {
        var k = 3 * i;
        pos[k] = src[k] + 2.2 * (Math.random() - 0.5);
        pos[k + 1] = src[k + 1] + 2.2 * (Math.random() - 0.5);
        pos[k + 2] = src[k + 2] + 2.2 * (Math.random() - 0.5);
        var b = 0.55 + 0.45 * Math.random();
        col[k] = 0;
        col[k + 1] = 0.718 * b;
        col[k + 2] = 0.89 * b;
      }
      var g = new T.BufferGeometry();
      g.setAttribute("position", new T.BufferAttribute(pos, 3));
      g.setAttribute("color", new T.BufferAttribute(col, 3));
      var BASE = 1.12,
        m = new T.PointsMaterial({
          size: 0.022,
          vertexColors: !0,
          transparent: !0,
          opacity: 0,
          sizeAttenuation: !0,
          depthWrite: !1,
        }),
        pts = new T.Points(g, m);
      pts.scale.setScalar(BASE);
      scene.add(pts);
      var tanH = Math.tan(T.MathUtils.degToRad(20)),
        still = matchMedia("(prefers-reduced-motion: reduce)").matches,
        on = !0,
        calm = 0,
        t = 0;
      /* rotação automática + arrasto (b = giro, R = inclinação) + zoom */
      var rot = 0.6,
        b = 0,
        R = 0,
        zoom = BASE,
        back = !1;
      /* interação: aim = ponto de atuação em coordenadas de tela (-1..1); mode = point | open | fist | pinch | idle */
      var aim = !1,
        ax = 0,
        ay = 0,
        mode = "idle",
        tips = [],
        active = !1,
        drag = !1,
        lx = 0,
        ly = 0,
        vx = 0,
        vy = 0;

      /* ---------- mouse ---------- */
      box.addEventListener("pointerdown", function (e) {
        if (
          e.pointerType !== "mouse" ||
          e.button !== 0 ||
          active ||
          e.target.closest(".lp-cloud-actions")
        )
          return;
        drag = !0;
        lx = e.clientX;
        ly = e.clientY;
        aim = !1;
        box.setPointerCapture(e.pointerId);
        box.classList.add("dragging");
      });
      box.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        if (drag) {
          b += 0.012 * (e.clientX - lx);
          R = Math.max(
            -Math.PI / 2,
            Math.min(Math.PI / 2, R + 0.008 * (e.clientY - ly)),
          );
          lx = e.clientX;
          ly = e.clientY;
          return;
        }
        if (active) return;
        var r = ren.domElement.getBoundingClientRect();
        ax = ((e.clientX - r.left) / r.width) * 2 - 1;
        ay = -(((e.clientY - r.top) / r.height) * 2 - 1);
        aim = !0;
        mode = "point";
      });
      function endDrag() {
        drag = !1;
        box.classList.remove("dragging");
      }
      box.addEventListener("pointerup", endDrag);
      box.addEventListener("pointercancel", endDrag);
      box.addEventListener("pointerleave", function (e) {
        if (e.pointerType === "mouse" && !active && !drag) {
          aim = !1;
          mode = "idle";
        }
      });

      /* ---------- toque: arrastar na horizontal gira (a rolagem vertical da página continua livre) ---------- */
      var tdrag = !1;
      box.addEventListener(
        "touchstart",
        function (e) {
          lx = e.touches[0].clientX;
          ly = e.touches[0].clientY;
          tdrag = !1;
          vx = vy = 0;
        },
        { passive: !0 },
      );
      box.addEventListener(
        "touchmove",
        function (e) {
          var x = e.touches[0].clientX,
            y = e.touches[0].clientY,
            dx = x - lx,
            dy = y - ly;
          if (!tdrag) {
            if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
            if (Math.abs(dy) > Math.abs(dx)) return;
            tdrag = !0;
          }
          e.preventDefault();
          b += 0.014 * dx;
          R = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, R + 0.009 * dy));
          vx = 0.6 * vx + 0.4 * dx;
          vy = 0.6 * vy + 0.4 * dy;
          lx = x;
          ly = y;
        },
        { passive: !1 },
      );
      box.addEventListener("touchend", function () {
        if (tdrag) {
          b += 0.06 * vx;
          R = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, R + 0.04 * vy));
        }
        tdrag = !1;
      });

      /* ---------- câmera e mãos (MediaPipe, carregado só no clique) ---------- */
      var hands = null,
        mpCam = null,
        stream = null,
        t0 = 0,
        prev = [null, null],
        hist = [],
        pinchRef = null,
        twoRef = null;
      var pv = document.createElement("canvas");
      pv.className = "lp-hand-preview";
      (document.querySelector(".lp-cloud-actions") || box).appendChild(pv);
      var px = pv.getContext("2d");
      var BONES = [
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
      ];
      var LABEL = {
        idle: "",
        point: "INDICADOR · CURSOR",
        open: "MÃO ABERTA · EMPURRAR",
        fist: "PUNHO · ATRAIR",
        pinch: "PINÇA · GIRAR",
      };
      function up(l, a, c) {
        return l[a].y < l[c].y;
      }
      function pinchRatio(l) {
        var dx = l[4].x - l[8].x,
          dy = l[4].y - l[8].y,
          hx = l[9].x - l[0].x,
          hy = l[9].y - l[0].y,
          s = Math.sqrt(hx * hx + hy * hy) || 0.01;
        return Math.sqrt(dx * dx + dy * dy) / s;
      }
      function gesture(l) {
        if (pinchRatio(l) < 0.38) return "pinch";
        var n = [
          up(l, 8, 6),
          up(l, 12, 10),
          up(l, 16, 14),
          up(l, 20, 18),
        ].filter(Boolean).length;
        return n === 0 ? "fist" : n === 1 && up(l, 8, 6) ? "point" : "open";
      }
      function palm(l) {
        var x = 0,
          y = 0;
        [0, 5, 9, 13, 17].forEach(function (i) {
          x += l[i].x;
          y += l[i].y;
        });
        return { x: x / 5, y: y / 5 };
      }
      function smooth(l, i) {
        if (!prev[i]) {
          prev[i] = l.map(function (p) {
            return { x: p.x, y: p.y, z: p.z };
          });
          return prev[i];
        }
        prev[i] = l.map(function (p, n) {
          return {
            x: 0.5 * prev[i][n].x + 0.5 * p.x,
            y: 0.5 * prev[i][n].y + 0.5 * p.y,
            z: 0.5 * prev[i][n].z + 0.5 * p.z,
          };
        });
        return prev[i];
      }
      function draw(l, zooming) {
        pv.width = vid.videoWidth || 640;
        pv.height = vid.videoHeight || 480;
        var w = pv.width,
          h = pv.height;
        px.save();
        px.scale(-1, 1);
        px.translate(-w, 0);
        px.drawImage(vid, 0, 0, w, h);
        px.restore();
        if (l) {
          px.strokeStyle = "rgba(0,183,227,.75)";
          px.lineWidth = Math.max(1, 0.006 * w);
          BONES.forEach(function (e) {
            px.beginPath();
            px.moveTo((1 - l[e[0]].x) * w, l[e[0]].y * h);
            px.lineTo((1 - l[e[1]].x) * w, l[e[1]].y * h);
            px.stroke();
          });
          l.forEach(function (p) {
            px.beginPath();
            px.arc((1 - p.x) * w, p.y * h, 0.013 * w, 0, 2 * Math.PI);
            px.fillStyle = "#00b7e3";
            px.fill();
          });
        }
        var txt = zooming ? "DUAS MÃOS · ZOOM" : LABEL[mode] || "";
        if (txt) {
          var fs = Math.round(0.052 * w);
          px.font = "700 " + fs + "px Inter Tight,sans-serif";
          var tw = px.measureText(txt).width;
          px.fillStyle = "rgba(0,0,0,.55)";
          px.fillRect(w / 2 - tw / 2 - 10, h - fs - 14, tw + 20, fs + 12);
          px.fillStyle = "#00b7e3";
          px.textAlign = "center";
          px.textBaseline = "bottom";
          px.fillText(txt, w / 2, h - 8);
        }
      }
      function onResults(res) {
        if (!active || Date.now() - t0 < 1200) return;
        var raw = res.multiHandLandmarks || [];
        if (raw.length < 2) prev[1] = null;
        if (raw.length < 1) prev[0] = null;
        var L = raw.map(smooth);
        if (
          L.length === 2 &&
          pinchRatio(L[0]) < 0.38 &&
          pinchRatio(L[1]) < 0.38
        ) {
          draw(L[0], !0);
          var dx = (L[0][4].x + L[0][8].x) / 2 - (L[1][4].x + L[1][8].x) / 2,
            dy = (L[0][4].y + L[0][8].y) / 2 - (L[1][4].y + L[1][8].y) / 2,
            d = Math.sqrt(dx * dx + dy * dy);
          if (twoRef !== null)
            zoom = Math.max(0.4, Math.min(3, zoom + 4.5 * (d - twoRef)));
          twoRef = d;
          pinchRef = null;
          aim = !1;
          mode = "pinch";
          return;
        }
        twoRef = null;
        var l = L[0];
        draw(l || null, !1);
        if (!l) {
          hist.length = 0;
          pinchRef = null;
          aim = !1;
          mode = "idle";
          tips = [];
          return;
        }
        hist.push(gesture(l));
        hist.length > 5 && hist.shift();
        var cnt = {};
        hist.forEach(function (x) {
          cnt[x] = (cnt[x] || 0) + 1;
        });
        mode = Object.keys(cnt).sort(function (a, c) {
          return cnt[c] - cnt[a];
        })[0];
        if (mode === "pinch") {
          aim = !1;
          tips = [];
          var qx = -(l[4].x + l[8].x - 1),
            qy = -(l[4].y + l[8].y - 1);
          if (pinchRef) {
            b -= 4 * (qx - pinchRef.x);
            R = Math.max(
              -Math.PI / 2,
              Math.min(Math.PI / 2, R - 3 * (qy - pinchRef.y)),
            );
          }
          pinchRef = { x: qx, y: qy };
        } else {
          pinchRef = null;
          aim = !0;
          var c = palm(l);
          if (mode === "fist") {
            tips = [];
            ax = -(2 * c.x - 1);
            ay = -(2 * c.y - 1);
          } else if (mode === "open") {
            tips = [4, 8, 12, 16, 20].map(function (i) {
              return { x: -(2 * l[i].x - 1), y: -(2 * l[i].y - 1) };
            });
            ax = -(2 * c.x - 1);
            ay = -(2 * c.y - 1);
          } else {
            tips = [];
            ax = -(2 * l[8].x - 1);
            ay = -(2 * l[8].y - 1);
          }
          /* o cursor do site acompanha a mão */
          try {
            if (typeof mx !== "undefined") {
              var r = ren.domElement.getBoundingClientRect();
              mx = r.left + ((ax + 1) / 2) * r.width;
              my = r.top + ((1 - ay) / 2) * r.height;
            }
          } catch (z) {}
        }
      }
      function setBtn(onState, text) {
        if (!camBtn) return;
        camBtn.classList.toggle("is-on", onState);
        camBtn.setAttribute("aria-pressed", onState ? "true" : "false");
        camBtn.innerHTML =
          "<span></span>" +
          (text || (onState ? "Desativar câmera" : "Ativar câmera"));
      }
      async function startCam() {
        if (!camBtn || camBtn.disabled) return;
        camBtn.disabled = !0;
        setBtn(!1, "Carregando…");
        try {
          if (!window.Hands) await load("/vendor/hands.js");
          if (!window.Camera) await load("/vendor/camera_utils.js");
          if (!hands) {
            hands = new Hands({
              locateFile: function (f) {
                return "/vendor/mediapipe/" + f;
              },
            });
            hands.setOptions({
              maxNumHands: 2,
              modelComplexity: 1,
              minDetectionConfidence: 0.75,
              minTrackingConfidence: 0.6,
            });
            hands.onResults(onResults);
          }
          stream = await navigator.mediaDevices.getUserMedia({
            video: { width: 640, height: 480, facingMode: "user" },
          });
          vid.srcObject = stream;
          await vid.play();
          mpCam = new Camera(vid, {
            onFrame: async function () {
              active && (await hands.send({ image: vid }));
            },
            width: 640,
            height: 480,
          });
          await mpCam.start();
          active = !0;
          t0 = Date.now();
          aim = !1;
          mode = "idle";
          pv.classList.add("on");
          box.classList.add("cam-on");
          setBtn(!0);
        } catch (err) {
          stopCam();
          setBtn(!1, "Câmera indisponível");
          setTimeout(function () {
            active || setBtn(!1);
          }, 3500);
        } finally {
          camBtn.disabled = !1;
        }
      }
      function stopCam() {
        if (mpCam) {
          try {
            mpCam.stop();
          } catch (z) {}
          mpCam = null;
        }
        if (stream) {
          stream.getTracks().forEach(function (x) {
            x.stop();
          });
          stream = null;
        }
        vid.srcObject = null;
        var was = active;
        active = !1;
        aim = !1;
        mode = "idle";
        tips = [];
        pinchRef = null;
        twoRef = null;
        prev = [null, null];
        hist.length = 0;
        pv.classList.remove("on");
        box.classList.remove("cam-on");
        if (was) back = !0;
        setBtn(!1);
      }
      camBtn &&
        camBtn.addEventListener("click", function () {
          active ? stopCam() : startCam();
        });

      /* ---------- física ---------- */
      function force(k, c, s, sc, asp, tx, ty, attract, Rr, F) {
        var x = pos[k] * sc,
          y = pos[k + 1] * sc,
          z = pos[k + 2] * sc,
          xw = x * c + z * s,
          zw = -x * s + z * c,
          d = cam.position.z - zw;
        if (d < 0.1) return;
        var qx = xw / (d * tanH * asp) - tx,
          qy = y / (d * tanH) - ty,
          q = qx * qx + qy * qy;
        Rr *= K;
        if (q >= Rr * Rr || q < 1e-10) return;
        var Ln = Math.sqrt(q),
          f = ((Rr - Ln) / Rr) * F * (attract ? -1 : 1),
          ux = qx / Ln,
          uy = qy / Ln;
        vel[k] += ux * c * f;
        vel[k + 2] += ux * s * f;
        vel[k + 1] += uy * f;
      }
      function size() {
        var w = W(),
          h = H();
        if (w < 10 || h < 10) return;
        cam.position.z = Math.max(
          8.4,
          (8.4 * 1.36 * box.clientWidth) / Math.max(200, innerWidth - 24),
        );
        K = (0.73 * 8.4) / cam.position.z;
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
        ren.setSize(w, h, !1);
      }
      new ResizeObserver(size).observe(box);
      new IntersectionObserver(
        function (e) {
          on = e[0].isIntersecting;
          !on && active && stopCam();
        },
        { threshold: 0 },
      ).observe(box);
      (function loop() {
        requestAnimationFrame(loop);
        if (!on) return;
        t += 0.006;
        if (m.opacity < 0.92) m.opacity += 0.012;
        if (!still && !active && !drag && !tdrag) rot += 0.003;
        if (back) {
          var dz = zoom - BASE;
          Math.abs(dz) > 0.002 ? (zoom -= 0.08 * dz) : (zoom = BASE);
          Math.abs(b) > 0.002 ? (b -= 0.08 * b) : (b = 0);
          Math.abs(R) > 0.002 ? (R -= 0.08 * R) : (R = 0);
          zoom === BASE && b === 0 && R === 0 && (back = !1);
        }
        var ang = rot + b,
          c = Math.cos(ang),
          s = Math.sin(ang),
          asp = cam.aspect,
          busy = aim || active;
        if (busy) calm = 0;
        if (calm < 2) {
          var mv = 0,
            kf = mode === "fist" && aim ? 0.032 : 0.045;
          for (var i = 0; i < N; i++) {
            var k = 3 * i;
            if (aim) {
              if (mode === "fist")
                force(k, c, s, zoom, asp, ax, ay, !0, 0.45, 0.08);
              else if (mode === "open")
                for (var n = 0; n < tips.length; n++)
                  force(
                    k,
                    c,
                    s,
                    zoom,
                    asp,
                    tips[n].x,
                    tips[n].y,
                    !1,
                    0.32,
                    0.09,
                  );
              else
                force(
                  k,
                  c,
                  s,
                  zoom,
                  asp,
                  ax,
                  ay,
                  !1,
                  active ? 0.3 : 0.17,
                  active ? 0.18 : 0.16,
                );
            }
            vel[k] += (src[k] - pos[k]) * kf;
            vel[k + 1] += (src[k + 1] - pos[k + 1]) * kf;
            vel[k + 2] += (src[k + 2] - pos[k + 2]) * kf;
            vel[k] *= 0.82;
            vel[k + 1] *= 0.82;
            vel[k + 2] *= 0.82;
            pos[k] += vel[k];
            pos[k + 1] += vel[k + 1];
            pos[k + 2] += vel[k + 2];
            var av =
              Math.abs(vel[k]) + Math.abs(vel[k + 1]) + Math.abs(vel[k + 2]);
            av > mv && (mv = av);
          }
          g.attributes.position.needsUpdate = !0;
          calm = !busy && mv < 2e-4 ? calm + 1 : 0;
        }
        pts.rotation.y = ang;
        pts.rotation.x = 0.08 * Math.sin(0.25 * t) + R;
        pts.scale.setScalar(zoom);
        ren.render(scene, cam);
      })();
      box.classList.add("ready");
    }
    if (matchMedia("(max-width:960px)").matches) return;
    var go = function () {
      load("/vendor/three.min.js")
        .then(function () {
          return load("assets/oculus_quest_3/positions.js");
        })
        .then(init)
        .catch(function () {
          box.classList.add("off");
        });
    };
    "requestIdleCallback" in window
      ? requestIdleCallback(go, { timeout: 900 })
      : setTimeout(go, 300);
  })();
})();
