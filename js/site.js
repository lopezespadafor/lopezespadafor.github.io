// Global site behavior: mobile nav, language selector and i18n loader
(function(){
  'use strict';

  // Mobile nav panel toggle (reusable)
  function initMobileNav(){
    var btn = document.getElementById('minimalNavBtn');
    var panel = document.getElementById('mobileNavPanel');
    var closeBtn = document.getElementById('mobileNavClose');
    if(!btn || !panel) return;

    var links = Array.prototype.slice.call(panel.querySelectorAll('a')) || [];

    function setState(show){
      if(show){
        panel.classList.add('show');
        panel.setAttribute('aria-hidden','false');
        btn.setAttribute('aria-expanded','true');
      } else {
        panel.classList.remove('show');
        panel.setAttribute('aria-hidden','true');
        btn.setAttribute('aria-expanded','false');
      }
    }

    btn.addEventListener('click', function(e){
      e.stopPropagation();
      setState(!panel.classList.contains('show'));
    });
    closeBtn && closeBtn.addEventListener('click', function(e){ e.stopPropagation(); setState(false); });
    links.forEach(function(link){ link.addEventListener('click', function(){ setState(false); }); });
    document.addEventListener('click', function(e){
      if(panel.classList.contains('show') && !panel.contains(e.target) && e.target !== btn){
        setState(false);
      }
    }, true);
    panel.addEventListener('click', function(e){ e.stopPropagation(); });
  }

  // Language selector + persistent storage
  var LANG_KEY = 'site_lang';
  var defaultLang = 'es';
  function initLanguageSelector(){
    var selector = document.getElementById('languageSelector');
    if(!selector) return;
    var btns = Array.prototype.slice.call(selector.querySelectorAll('.lang-btn')) || [];
    function setVisual(lang){
      btns.forEach(function(btn){ btn.classList.toggle('selected', btn.dataset.lang === lang); });
    }
    function setLang(lang){
      localStorage.setItem(LANG_KEY, lang);
      setVisual(lang);
      loadLang(lang);
    }
    btns.forEach(function(btn){ btn.addEventListener('click', function(){ setLang(btn.dataset.lang); }); });
    var saved = localStorage.getItem(LANG_KEY) || defaultLang;
    setVisual(saved);
  }

  // i18n loader: fetch <lang>.json and apply to [data-i18n], [data-i18n-list], [data-i18n-alt], [data-i18n-attr]
  function getNested(obj, path){
    if(!obj) return undefined;
    var parts = path.split('.');
    var cur = obj;
    for(var i=0;i<parts.length;i++){
      var p = parts[i];
      if(p.match(/^\d+$/)) p = parseInt(p,10);
      if(cur[p] === undefined) return undefined;
      cur = cur[p];
    }
    return cur;
  }

  function applyTranslations(t){
    if(!t) return;
    // Direction
    if(t._dir === 'rtl' || (t.lang && t.lang.dir === 'rtl')){
      document.documentElement.dir = 'rtl';
      document.body.classList.add('rtl');
    } else {
      document.documentElement.dir = 'ltr';
      document.body.classList.remove('rtl');
    }

    // elements with data-i18n
    var els = document.querySelectorAll('[data-i18n]');
    els.forEach(function(el){
      var key = el.getAttribute('data-i18n');
      var val = getNested(t, key) || getNested(t, key.replace(/\./g,'_')) || t[key];
      if(val !== undefined){
        if(el.tagName.toLowerCase() === 'small' || /<[^>]+>/.test(val)) el.innerHTML = val;
        else el.textContent = val;
      }
    });

    // lists
    var lists = document.querySelectorAll('[data-i18n-list]');
    lists.forEach(function(list){
      var key = list.getAttribute('data-i18n-list');
      var arr = getNested(t, key) || getNested(t, key.replace(/\./g,'_')) || t[key];
      if(Array.isArray(arr)){
        list.innerHTML = arr.map(function(item){ return '<li>'+item+'</li>'; }).join('');
      }
    });

    // alt attributes
    var alts = document.querySelectorAll('[data-i18n-alt]');
    alts.forEach(function(img){
      var key = img.getAttribute('data-i18n-alt');
      var val = getNested(t, key) || t[key];
      if(val) img.setAttribute('alt', val);
    });

    // custom attribute mappings
    var attrEls = document.querySelectorAll('[data-i18n-attr]');
    attrEls.forEach(function(el){
      var mapping = el.getAttribute('data-i18n-attr');
      if(!mapping) return;
      mapping.split(';').forEach(function(pair){
        var parts = pair.split(':');
        if(parts.length !== 2) return;
        var attr = parts[0].trim();
        var key = parts[1].trim();
        var val = getNested(t, key) || t[key];
        if(val !== undefined) el.setAttribute(attr, val);
      });
    });

    // Special: desktop + mobile nav (keep order)
    (function(){
      var desktopNav = document.querySelectorAll('.fh5co-main-nav ul li a');
      var mobileNav = document.querySelectorAll('.mobile-nav-panel a');
      var keys = ['nav_home','nav_services','nav_about','nav_ip','nav_letras','nav_ibex','nav_contact'];
      function applyList(list){
        list.forEach(function(el, i){
          var key = keys[i];
          if(!key) return;
          var value = t && (t.nav && t.nav[key.replace('nav_','')]) || getNested(t, key) || t[key];
          if(!value) return;
          var span = el.querySelector('span');
          if(span) span.textContent = value; else el.textContent = value;
        });
      }
      applyList(desktopNav);
      applyList(mobileNav);
    })();
  }

  function loadLang(lang){
    if(!lang) lang = defaultLang;
    fetch(lang + '.json').then(function(r){ if(!r.ok) throw new Error('lang not found'); return r.json(); }).then(function(t){ applyTranslations(t); }).catch(function(e){ console.warn('Could not load language file', lang, e); });
  }

  function initI18n(){
    var saved = localStorage.getItem(LANG_KEY) || defaultLang;
    loadLang(saved);
  }

  // Hide header on scroll (global, desktop behavior)
  function initHeaderHideOnScroll(){
    var header = document.getElementById('fh5co-header');
    if(!header) return;

    var lastScrollY = window.scrollY || 0;
    var ticking = false;
    var threshold = 60; // px scrolled before hiding

    function onScroll(){
      var current = window.scrollY || 0;
      if(current > lastScrollY && current > threshold){
        header.classList.add('header-hidden');
      } else {
        header.classList.remove('header-hidden');
      }
      lastScrollY = current;
      ticking = false;
    }

    window.addEventListener('scroll', function(){
      if(window.innerWidth >= 992){
        if(!ticking){
          window.requestAnimationFrame(onScroll);
          ticking = true;
        }
      } else {
        // ensure visible on small screens
        header.classList.remove('header-hidden');
      }
    }, { passive: true });

    window.addEventListener('resize', function(){
      if(window.innerWidth < 992) header.classList.remove('header-hidden');
    });
  }

  // Expose initializer for backward compatibility
  window.initLanguageSelector = initLanguageSelector;
  // Allow other scripts to reload translations on demand (e.g. when opening modal panels)
  window.reloadTranslations = initI18n;

  // Auto-init on DOM ready
  document.addEventListener('DOMContentLoaded', function(){
    initMobileNav();
    initLanguageSelector();
    initI18n();
    initHeaderHideOnScroll();
  });

})();
