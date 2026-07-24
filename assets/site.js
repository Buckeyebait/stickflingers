/* Stickflingers concept demo — Aoraki Creations */
(function () {
  'use strict';

  if (location.search.indexOf('noanim') > -1) document.documentElement.classList.add('noanim');

  /* ---- mobile nav ---- */
  var toggle = document.querySelector('.nav-toggle');
  var panel = document.getElementById('navpanel');
  if (toggle && panel) {
    toggle.addEventListener('click', function () {
      var open = panel.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        panel.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1080 && panel.classList.contains('open')) {
        panel.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      }
    });
  }

  /* ---- nav shade on scroll ---- */
  var nav = document.querySelector('.site-nav');
  if (nav) {
    var shade = function () { nav.classList.toggle('solid', window.scrollY > 40); };
    shade();
    window.addEventListener('scroll', shade, { passive: true });
  }

  /* ---- reveal on scroll ----
     Deliberately a plain rAF-throttled scroll sweep rather than
     IntersectionObserver: a section that never un-hides is far worse than a
     section that fades a beat early, and this path has no observer quirks. */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reveals.length) {
    if (document.documentElement.classList.contains('noanim')) {
      reveals.forEach(function (el) { el.classList.add('in'); });
    } else {
      var ticking = 0;
      var sweep = function () {
        var trigger = window.innerHeight * 0.94;
        var remaining = 0;
        reveals.forEach(function (el) {
          if (el.classList.contains('in')) return;
          if (el.getBoundingClientRect().top < trigger) el.classList.add('in');
          else remaining++;
        });
        if (!remaining) {
          window.removeEventListener('scroll', onScroll);
          window.removeEventListener('resize', onScroll);
        }
      };
      var onScroll = function () {
        if (ticking) return;
        ticking = requestAnimationFrame(function () { ticking = 0; sweep(); });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      sweep();
      window.addEventListener('load', function () { setTimeout(sweep, 200); });
      // last resort: nothing stays invisible past 6 seconds
      setTimeout(function () { reveals.forEach(function (el) { el.classList.add('in'); }); }, 6000);
    }
  }

  /* ---- gallery lightbox ---- */
  var figures = Array.prototype.slice.call(document.querySelectorAll('.gallery figure'));
  var lb = document.getElementById('lightbox');
  if (figures.length && lb) {
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('.lb-cap');
    var idx = 0;

    function show(i) {
      idx = (i + figures.length) % figures.length;
      var f = figures[idx];
      var img = f.querySelector('img');
      var cap = f.querySelector('figcaption');
      lbImg.src = img.getAttribute('src');
      lbImg.alt = img.getAttribute('alt') || '';
      lbCap.textContent = cap ? cap.textContent.trim() : '';
    }
    function open(i) {
      show(i);
      lb.classList.add('open');
      document.body.classList.add('nav-open');
    }
    function close() {
      lb.classList.remove('open');
      document.body.classList.remove('nav-open');
    }

    figures.forEach(function (f, i) {
      f.setAttribute('tabindex', '0');
      f.setAttribute('role', 'button');
      f.addEventListener('click', function () { open(i); });
      f.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
      });
    });

    lb.querySelector('.lb-btn').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === lbImg) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* ---- click-to-load Vimeo (keeps the page light) ---- */
  document.querySelectorAll('.vcard[data-vimeo]').forEach(function (card) {
    card.addEventListener('click', function (e) {
      e.preventDefault();
      var id = card.getAttribute('data-vimeo');
      var media = card.querySelector('.v-media');
      if (!media || media.querySelector('iframe')) return;
      var f = document.createElement('iframe');
      f.src = 'https://player.vimeo.com/video/' + id + '?autoplay=1&portrait=0&byline=0&color=CE0A36';
      f.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture');
      f.setAttribute('allowfullscreen', '');
      f.setAttribute('title', card.querySelector('h4') ? card.querySelector('h4').textContent : 'Video');
      f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;z-index:5;';
      media.appendChild(f);
      var play = card.querySelector('.v-play'); if (play) play.style.display = 'none';
      var dur = card.querySelector('.v-dur'); if (dur) dur.style.display = 'none';
    });
  });

  /* ---- demo booking form: never actually submits ---- */
  var form = document.getElementById('bookform');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var out = document.getElementById('formmsg');
      if (out) {
        out.hidden = false;
        out.textContent = 'This is a concept demo, so the form is not wired to an inbox yet. On the live site this would land in Ryan’s email within seconds. For now, call or text (204) 797-8773.';
        out.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }
})();
