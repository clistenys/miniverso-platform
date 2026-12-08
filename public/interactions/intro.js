(function () {
  if (window.innerWidth > 960) {
    (function () {
      if (sessionStorage.getItem("ml_seen")) {
        document.getElementById("pl").classList.add("gone");
        return;
      }
      var prog = document.getElementById("pl-prog");
      var pl = document.getElementById("pl");
      var logo = document.getElementById("pl-logo");
      var ring = pl.querySelector("svg.ring");
      var countEl = document.getElementById("pl-count");
      var lbl = document.getElementById("pl-label");
      var outSvg = document.getElementById("pl-out-svg");
      var outRect = document.getElementById("pl-out-rect");
      var c = 777;
      prog.style.strokeDashoffset = c;

      function ease(t) {
        return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      }
      function fmt(n) {
        return n < 10 ? "0" + n : "" + n;
      }

      setTimeout(function () {
        logo.style.opacity = "1";
        logo.style.transform = "scale(1)";
      }, 80);

      var t0,
        dur = 1400;
      setTimeout(function () {
        t0 = Date.now();
        requestAnimationFrame(tick);
      }, 380);

      function tick() {
        var raw = Math.min((Date.now() - t0) / dur, 1);
        var e = ease(raw);
        prog.style.strokeDashoffset = c * (1 - e);
        countEl.textContent = fmt(Math.min(Math.floor(e * 100), 99));
        if (raw < 1) {
          requestAnimationFrame(tick);
        } else {
          countEl.textContent = "100";
          pulse();
        }
      }

      function pulse() {
        ring.style.transition = "none";
        ring.style.filter =
          "drop-shadow(0 0 6px #00b7e3) drop-shadow(0 0 18px rgba(0,183,227,.4))";
        setTimeout(function () {
          ring.style.transition = "filter .32s ease";
          ring.style.filter = "";
          logo.style.transition = "opacity .22s ease,transform .22s ease";
          logo.style.opacity = "0";
          countEl.style.opacity = "0";
          lbl.style.opacity = "0";
          setTimeout(doReveal, 300);
        }, 80);
      }

      function doReveal() {
        var vw = window.innerWidth,
          vh = window.innerHeight;
        var cx = vw / 2,
          cy = vh / 2;
        outSvg.style.display = "block";
        outRect.setAttribute("x", cx - 110);
        outRect.setAttribute("y", cy - 110);
        outRect.setAttribute("width", "220");
        outRect.setAttribute("height", "220");
        outRect.setAttribute("rx", "32");
        outRect.setAttribute("stroke-opacity", "1");
        var mW = vw * 1.3,
          mH = vh * 1.3;
        pl.style.transition = "opacity .68s ease";
        pl.style.opacity = "0";
        var t1 = Date.now(),
          d = 680;
        function frame() {
          var raw = Math.min((Date.now() - t1) / d, 1);
          var e = ease(raw);
          var w = 220 + (mW - 220) * e,
            h = 220 + (mH - 220) * e;
          outRect.setAttribute("x", cx - w / 2);
          outRect.setAttribute("y", cy - h / 2);
          outRect.setAttribute("width", w);
          outRect.setAttribute("height", h);
          outRect.setAttribute("rx", Math.round(32 * (1 - e)));
          outRect.setAttribute(
            "stroke-opacity",
            parseFloat((1 - e).toFixed(3)),
          );
          if (raw < 1) {
            requestAnimationFrame(frame);
          } else {
            pl.classList.add("gone");
            outSvg.style.display = "none";
            sessionStorage.setItem("ml_seen", "1");
          }
        }
        requestAnimationFrame(frame);
      }
    })();
  }
})();
