window.__F_POLY = true;
// Safe polyfills & helpers for older mobile WebViews
    if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
      CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
        let rad = typeof r === 'number' ? r : (Array.isArray(r) && r.length ? r[0] : 0);
        rad = Math.max(0, Math.min(rad, Math.abs(w) / 2, Math.abs(h) / 2));
        this.beginPath();
        this.moveTo(x + rad, y);
        this.arcTo(x + w, y, x + w, y + h, rad);
        this.arcTo(x + w, y + h, x, y + h, rad);
        this.arcTo(x, y + h, x, y, rad);
        this.arcTo(x, y, x + w, y, rad);
        this.closePath();
        return this;
      };
    }

    function safeArc(c, x, y, r, sAngle, eAngle, ccw = false) {
      c.arc(x, y, Math.max(0.1, r), sAngle, eAngle, ccw);
    }

    function safeEllipse(c, x, y, rx, ry, rot = 0, sAngle = 0, eAngle = Math.PI * 2, ccw = false) {
      const arx = Math.max(0.1, rx);
      const ary = Math.max(0.1, ry);
      if (typeof c.ellipse === 'function') {
        c.ellipse(x, y, arx, ary, rot, sAngle, eAngle, ccw);
      } else {
        c.save();
        c.translate(x, y);
        c.rotate(rot);
        c.scale(arx, ary);
        c.arc(0, 0, 1, sAngle, eAngle, ccw);
        c.restore();
      }
    }
