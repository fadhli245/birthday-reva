/* ============================================================
   animations.js — Advanced animations for the birthday website
   Fireworks · Floating Hearts · Parallax · Scroll Reveal
   Sparkle Cursor · Text Scramble · Confetti
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     1. FIREWORKS SYSTEM
     ---------------------------------------------------------- */
  var FIREWORK_COLORS = [
    '#ff6b9d', '#c084fc', '#fbbf24', '#ffffff',
    '#ff4444', '#44ff44', '#4444ff'
  ];

  function randomRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  function pickColor() {
    return FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
  }

  /* — Rocket (rising phase) — */
  function Rocket(canvas) {
    this.canvas = canvas;
    this.x = randomRange(canvas.width * 0.1, canvas.width * 0.9);
    this.y = canvas.height;
    this.targetY = randomRange(canvas.height * 0.1, canvas.height * 0.4);
    this.speed = randomRange(4, 7);
    this.color = pickColor();
    this.trail = [];
    this.alive = true;
    this.exploded = false;
  }

  Rocket.prototype.update = function () {
    this.trail.push({ x: this.x, y: this.y, alpha: 1 });
    if (this.trail.length > 12) this.trail.shift();
    for (var i = 0; i < this.trail.length; i++) {
      this.trail[i].alpha -= 0.08;
    }
    this.y -= this.speed;
    this.x += Math.sin(this.y * 0.02) * 0.5;
    if (this.y <= this.targetY) {
      this.alive = false;
      this.exploded = true;
    }
  };

  Rocket.prototype.draw = function (ctx) {
    for (var i = 0; i < this.trail.length; i++) {
      var t = this.trail[i];
      if (t.alpha <= 0) continue;
      ctx.beginPath();
      ctx.arc(t.x, t.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = Math.max(0, t.alpha);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  };

  /* — Particle (explosion phase) — */
  function Particle(x, y, color, shape) {
    this.x = x;
    this.y = y;
    var angle, speed;
    if (shape === 'ring') {
      angle = randomRange(0, Math.PI * 2);
      speed = randomRange(3.5, 4.5);
    } else {
      angle = randomRange(0, Math.PI * 2);
      speed = randomRange(1, 5);
    }
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.color = color;
    this.alpha = 1;
    this.decay = randomRange(0.012, 0.025);
    this.gravity = 0.04;
    this.drag = 0.98;
    this.size = randomRange(1.5, 3);
    this.alive = true;
  }

  Particle.prototype.update = function () {
    this.vx *= this.drag;
    this.vy *= this.drag;
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.decay;
    if (this.alpha <= 0) {
      this.alpha = 0;
      this.alive = false;
    }
  };

  Particle.prototype.draw = function (ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  };

  window.startFireworks = function () {
    var canvas = document.getElementById('fireworksCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.display = 'block';

    var rockets = [];
    var particles = [];
    var animId = null;
    var startTime = Date.now();
    var launching = true;

    function onResize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', onResize);

    var totalRockets = Math.floor(randomRange(15, 21));
    var launched = 0;

    function scheduleLaunch() {
      if (launched >= totalRockets || !launching) return;
      var delay = randomRange(100, 400);
      setTimeout(function () {
        if (!launching) return;
        rockets.push(new Rocket(canvas));
        launched++;
        scheduleLaunch();
      }, delay);
    }
    scheduleLaunch();

    function loop() {
      var elapsed = Date.now() - startTime;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'lighter';

      for (var r = rockets.length - 1; r >= 0; r--) {
        rockets[r].update();
        rockets[r].draw(ctx);
        if (!rockets[r].alive) {
          if (rockets[r].exploded) {
            var count = Math.floor(randomRange(50, 81));
            var col = rockets[r].color;
            var shape = Math.random() > 0.5 ? 'ring' : 'circle';
            for (var p = 0; p < count; p++) {
              particles.push(new Particle(rockets[r].x, rockets[r].y, col, shape));
            }
          }
          rockets.splice(r, 1);
        }
      }

      for (var i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw(ctx);
        if (!particles[i].alive) particles.splice(i, 1);
      }

      if (elapsed > 5000) launching = false;

      if (elapsed > 10000 && rockets.length === 0 && particles.length === 0) {
        cancelAnimationFrame(animId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.style.display = 'none';
        window.removeEventListener('resize', onResize);
        return;
      }
      animId = requestAnimationFrame(loop);
    }

    animId = requestAnimationFrame(loop);
  };

  /* ----------------------------------------------------------
     2. FLOATING HEARTS GENERATOR
     ---------------------------------------------------------- */
  var HEART_COLORS = [
    '#ff6b9d', '#ff1493', '#ff69b4', '#e91e63',
    '#f06292', '#ec407a', '#d81b60', '#c2185b'
  ];

  window.createFloatingHearts = function () {
    var container = document.getElementById('floatingHearts');
    if (!container) return;

    for (var i = 0; i < 40; i++) {
      (function (index) {
        var delay = randomRange(0, 3000);
        setTimeout(function () {
          var heart = document.createElement('span');
          var size = Math.floor(randomRange(15, 41));
          var left = randomRange(0, 100);
          var duration = randomRange(3, 8);
          var color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];

          heart.textContent = '\u2764';
          heart.style.cssText =
            'position:absolute;bottom:-50px;left:' + left + '%;' +
            'font-size:' + size + 'px;color:' + color + ';' +
            'pointer-events:none;opacity:0;z-index:1;' +
            'animation:floatHeartUp ' + duration + 's ease-out forwards;' +
            'animation-delay:0s;';
          container.appendChild(heart);

          heart.addEventListener('animationend', function () {
            if (heart.parentNode) heart.parentNode.removeChild(heart);
          });
        }, delay);
      })(i);
    }
  };

  /* inject the keyframes once */
  (function () {
    if (document.getElementById('floatHeartStyle')) return;
    var style = document.createElement('style');
    style.id = 'floatHeartStyle';
    style.textContent =
      '@keyframes floatHeartUp{' +
        '0%{transform:translateY(0) translateX(0) rotate(0deg);opacity:0;}' +
        '10%{opacity:1;}' +
        '50%{transform:translateY(-50vh) translateX(' + '20px) rotate(15deg);opacity:0.8;}' +
        '100%{transform:translateY(-110vh) translateX(-15px) rotate(-10deg);opacity:0;}' +
      '}';
    document.head.appendChild(style);
  })();

  /* ----------------------------------------------------------
     3. PARALLAX EFFECTS
     ---------------------------------------------------------- */
  (function initParallax() {
    var ticking = false;

    function applyParallax() {
      if (window.innerWidth < 768) return;
      var sections = document.querySelectorAll('.parallax-bg');
      var scrollY = window.pageYOffset;
      for (var i = 0; i < sections.length; i++) {
        var rect = sections[i].getBoundingClientRect();
        var offset = (scrollY - sections[i].offsetTop) * 0.3;
        sections[i].style.backgroundPositionY = offset + 'px';
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(applyParallax);
        ticking = true;
      }
    }, { passive: true });
  })();

  /* ----------------------------------------------------------
     4. ENHANCED SCROLL REVEAL  (IntersectionObserver)
     ---------------------------------------------------------- */
  (function initScrollReveal() {
    if (!('IntersectionObserver' in window)) return;

    /* inject reveal animation styles */
    var style = document.createElement('style');
    style.textContent =
      '.reveal-hidden{opacity:0;transition:opacity 0.6s ease,transform 0.6s ease;}' +
      '[data-animate="fade-left"].reveal-hidden{transform:translateX(-60px);}' +
      '[data-animate="fade-right"].reveal-hidden{transform:translateX(60px);}' +
      '[data-animate="fade-up"].reveal-hidden{transform:translateY(40px);}' +
      '[data-animate="zoom-in"].reveal-hidden{transform:scale(0.8);}' +
      '.reveal-visible{opacity:1!important;transform:none!important;}' +
      '.stagger-children>.reveal-hidden{transition-delay:calc(var(--child-i,0)*0.1s);}';
    document.head.appendChild(style);

    function setup() {
      var els = document.querySelectorAll('[data-animate]');
      for (var i = 0; i < els.length; i++) {
        els[i].classList.add('reveal-hidden');
      }

      /* stagger children */
      var stagger = document.querySelectorAll('.stagger-children');
      for (var s = 0; s < stagger.length; s++) {
        var children = stagger[s].children;
        for (var c = 0; c < children.length; c++) {
          children[c].classList.add('reveal-hidden');
          children[c].style.setProperty('--child-i', c);
        }
      }

      var observer = new IntersectionObserver(function (entries) {
        for (var e = 0; e < entries.length; e++) {
          if (entries[e].isIntersecting) {
            var target = entries[e].target;
            if (target.classList.contains('stagger-children')) {
              var kids = target.children;
              for (var k = 0; k < kids.length; k++) {
                kids[k].classList.add('reveal-visible');
              }
            } else {
              target.classList.add('reveal-visible');
            }
            observer.unobserve(target);
          }
        }
      }, { threshold: 0.15 });

      for (var j = 0; j < els.length; j++) observer.observe(els[j]);
      for (var t = 0; t < stagger.length; t++) observer.observe(stagger[t]);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setup);
    } else {
      setup();
    }
  })();

  /* ----------------------------------------------------------
     5. SPARKLE CURSOR EFFECT
     ---------------------------------------------------------- */
  (function initSparkleCursor() {
    if (window.innerWidth < 768) return;

    var SPARKLE_COLORS = ['#fbbf24', '#ff6b9d', '#ffffff'];
    var MAX_SPARKLES = 20;
    var sparkles = [];
    var active = false;
    var birthdaySection = null;

    function createSparkle(x, y) {
      if (sparkles.length >= MAX_SPARKLES) return;
      var el = document.createElement('div');
      var size = Math.floor(randomRange(5, 12));
      var color = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
      el.textContent = '\u2728';
      el.style.cssText =
        'position:fixed;pointer-events:none;z-index:9999;' +
        'left:' + (x - size / 2) + 'px;top:' + (y - size / 2) + 'px;' +
        'font-size:' + size + 'px;color:' + color + ';' +
        'opacity:1;transition:opacity 0.5s ease,transform 0.5s ease;' +
        'transform:translate(0,0) scale(1);';
      document.body.appendChild(el);
      sparkles.push(el);

      var dx = randomRange(-20, 20);
      var dy = randomRange(-25, -5);
      requestAnimationFrame(function () {
        el.style.opacity = '0';
        el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(0.3)';
      });

      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
        var idx = sparkles.indexOf(el);
        if (idx !== -1) sparkles.splice(idx, 1);
      }, 520);
    }

    var throttleTimer = null;
    function onMouseMove(e) {
      if (throttleTimer) return;
      throttleTimer = setTimeout(function () { throttleTimer = null; }, 60);
      createSparkle(e.clientX, e.clientY);
    }

    function checkSection() {
      birthdaySection = document.getElementById('birthday');
      if (!birthdaySection) return;

      var observer = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            if (!active) {
              active = true;
              document.addEventListener('mousemove', onMouseMove);
            }
          } else {
            if (active) {
              active = false;
              document.removeEventListener('mousemove', onMouseMove);
            }
          }
        }
      }, { threshold: 0.1 });
      observer.observe(birthdaySection);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', checkSection);
    } else {
      checkSection();
    }
  })();

  /* ----------------------------------------------------------
     6. TEXT SCRAMBLE EFFECT
     ---------------------------------------------------------- */
  var DIGITS = '0123456789';

  window.scrambleText = function (element, finalValue, duration) {
    if (!element) return;
    duration = duration || 200;
    var text = String(finalValue);
    var iterations = 0;
    var maxIterations = Math.ceil(duration / 30);

    var interval = setInterval(function () {
      var scrambled = '';
      for (var i = 0; i < text.length; i++) {
        if (DIGITS.indexOf(text[i]) !== -1) {
          if (iterations >= maxIterations) {
            scrambled += text[i];
          } else {
            scrambled += DIGITS[Math.floor(Math.random() * 10)];
          }
        } else {
          scrambled += text[i];
        }
      }
      element.textContent = scrambled;
      iterations++;
      if (iterations > maxIterations) {
        clearInterval(interval);
        element.textContent = text;
      }
    }, 30);
  };

  /* Auto-hook into counter elements that expose a data-counter attribute */
  (function hookCounterScramble() {
    function attach() {
      var counters = document.querySelectorAll('[data-counter]');
      for (var i = 0; i < counters.length; i++) {
        (function (el) {
          var observer = new MutationObserver(function (mutations) {
            for (var m = 0; m < mutations.length; m++) {
              if (mutations[m].type === 'characterData' || mutations[m].type === 'childList') {
                observer.disconnect();
                window.scrambleText(el, el.textContent, 200);
                setTimeout(function () { observer.observe(el, { childList: true, characterData: true, subtree: true }); }, 300);
              }
            }
          });
          observer.observe(el, { childList: true, characterData: true, subtree: true });
        })(counters[i]);
      }
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', attach);
    } else {
      attach();
    }
  })();

  /* ----------------------------------------------------------
     7. CONFETTI BURST
     ---------------------------------------------------------- */
  var CONFETTI_COLORS = [
    '#ff6b9d', '#c084fc', '#fbbf24', '#34d399',
    '#60a5fa', '#f472b6', '#a78bfa', '#fb923c'
  ];

  function ConfettiPiece(canvas) {
    this.x = randomRange(0, canvas.width);
    this.y = randomRange(-canvas.height * 0.3, -10);
    this.w = randomRange(6, 12);
    this.h = randomRange(4, 8);
    this.color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    this.vx = randomRange(-2, 2);
    this.vy = randomRange(2, 5);
    this.angle = randomRange(0, Math.PI * 2);
    this.angularV = randomRange(-0.1, 0.1);
    this.gravity = 0.05;
    this.wind = randomRange(-0.3, 0.3);
    this.alpha = 1;
    this.alive = true;
  }

  ConfettiPiece.prototype.update = function (canvasH) {
    this.vy += this.gravity;
    this.vx += this.wind * 0.01;
    this.x += this.vx;
    this.y += this.vy;
    this.angle += this.angularV;
    if (this.y > canvasH + 20) {
      this.alive = false;
    }
  };

  ConfettiPiece.prototype.draw = function (ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
    ctx.restore();
    ctx.globalAlpha = 1;
  };

  window.triggerConfetti = function () {
    var canvas = document.getElementById('fireworksCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.display = 'block';

    var pieces = [];
    for (var i = 0; i < 100; i++) {
      pieces.push(new ConfettiPiece(canvas));
    }

    var startTime = Date.now();
    var animId;
    var fadingOut = false;

    function onResize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', onResize);

    function loop() {
      var elapsed = Date.now() - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (elapsed > 4000 && !fadingOut) {
        fadingOut = true;
      }

      for (var i = pieces.length - 1; i >= 0; i--) {
        pieces[i].update(canvas.height);
        if (fadingOut) {
          pieces[i].alpha = Math.max(0, pieces[i].alpha - 0.015);
          if (pieces[i].alpha <= 0) pieces[i].alive = false;
        }
        if (pieces[i].alive) {
          pieces[i].draw(ctx);
        } else {
          pieces.splice(i, 1);
        }
      }

      if (pieces.length === 0 || elapsed > 6000) {
        cancelAnimationFrame(animId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.style.display = 'none';
        window.removeEventListener('resize', onResize);
        return;
      }
      animId = requestAnimationFrame(loop);
    }

    animId = requestAnimationFrame(loop);
  };
})();
