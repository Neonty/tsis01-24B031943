/*
 * Static portfolio: language loading, translation, persistence and reveal motion.
 * No dependencies, no build step.
 */
(function () {
  "use strict";

  var config = window.PORTFOLIO_CONFIG;
  if (!config) {
    return;
  }

  var DEFAULT_LANGUAGE = config.defaultLanguage;
  var STORAGE_KEY = config.storageKey;
  var cache = new Map();
  var current = { lang: DEFAULT_LANGUAGE, dictionary: null, fallback: null };
  var requestId = 0;

  var storage = {
    get: function () {
      try {
        return window.localStorage.getItem(STORAGE_KEY);
      } catch (error) {
        return null;
      }
    },
    set: function (value) {
      try {
        window.localStorage.setItem(STORAGE_KEY, value);
      } catch (error) {
        /* Storage can be unavailable in private mode. The page still works. */
      }
    }
  };

  function isSupported(code) {
    return config.languages.some(function (language) {
      return language.code === code;
    });
  }

  function getLanguage(code) {
    return config.languages.find(function (language) {
      return language.code === code;
    });
  }

  function getPath(object, path) {
    return path.split(".").reduce(function (value, key) {
      if (value && Object.prototype.hasOwnProperty.call(value, key)) {
        return value[key];
      }
      return undefined;
    }, object);
  }

  function resolve(key) {
    var selected = getPath(current.dictionary, key);
    if (typeof selected === "string" && selected.length > 0) {
      return selected;
    }

    var fallback = getPath(current.fallback, key);
    if (typeof fallback === "string" && fallback.length > 0) {
      return fallback;
    }

    if (window.console && console.warn) {
      console.warn("Missing translation key:", key);
    }
    return key;
  }

  function detectLanguage() {
    var stored = storage.get();
    if (stored && isSupported(stored)) {
      return stored;
    }

    if (stored) {
      storage.set(DEFAULT_LANGUAGE);
    }

    var browserLanguages = [];
    if (Array.isArray(navigator.languages)) {
      browserLanguages = navigator.languages.slice();
    } else if (navigator.language) {
      browserLanguages = [navigator.language];
    }

    for (var i = 0; i < browserLanguages.length; i += 1) {
      var shortCode = String(browserLanguages[i]).toLowerCase().split("-")[0];
      if (isSupported(shortCode)) {
        return shortCode;
      }
    }

    return DEFAULT_LANGUAGE;
  }

  function loadDictionary(code) {
    if (cache.has(code)) {
      return Promise.resolve(cache.get(code));
    }

    var language = getLanguage(code);
    if (!language) {
      return Promise.reject(new Error("Unsupported language: " + code));
    }

    return fetch(language.file, { cache: "no-cache" })
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Could not load " + language.file);
        }
        return response.json();
      })
      .then(function (dictionary) {
        cache.set(code, dictionary);
        return dictionary;
      });
  }

  function applyTranslations() {
    document.documentElement.lang = current.lang;

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      element.textContent = resolve(element.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (element) {
      element.dataset.i18nAttr.split(";").forEach(function (pair) {
        var separator = pair.indexOf(":");
        if (separator < 1) {
          return;
        }

        var attribute = pair.slice(0, separator).trim();
        var key = pair.slice(separator + 1).trim();
        element.setAttribute(attribute, resolve(key));
      });
    });

    var page = document.body.dataset.page || "home";
    var metaKey = config.pageMeta[page] || page;
    var title = resolve("meta." + metaKey + ".title");
    var description = resolve("meta." + metaKey + ".description");

    if (title && title !== "meta." + metaKey + ".title") {
      document.title = title;
    }

    var descriptionElement = document.querySelector('meta[name="description"]');
    if (descriptionElement && description && description !== "meta." + metaKey + ".description") {
      descriptionElement.setAttribute("content", description);
    }

    document.querySelectorAll("[data-lang]").forEach(function (button) {
      var active = button.dataset.lang === current.lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function showFatalError() {
    document.documentElement.lang = DEFAULT_LANGUAGE;
    document.body.classList.remove("reveal-ready");

    var notice = document.createElement("div");
    notice.className = "load-error";
    notice.setAttribute("role", "alert");
    notice.textContent =
      "The language files could not be loaded. Please check your connection and refresh the page.";

    var main = document.getElementById("main");
    if (main) {
      main.prepend(notice);
    } else {
      document.body.prepend(notice);
    }
  }

  function setLanguage(code, options) {
    options = options || {};
    var requested = isSupported(code) ? code : DEFAULT_LANGUAGE;
    var thisRequest = (requestId += 1);

    return loadDictionary(requested)
      .catch(function () {
        return null;
      })
      .then(function (dictionary) {
        var effective = requested;

        if (!dictionary) {
          effective = DEFAULT_LANGUAGE;
          return loadDictionary(DEFAULT_LANGUAGE)
            .catch(function () {
              return null;
            })
            .then(function (fallback) {
              return { effective: effective, dictionary: fallback };
            });
        }

        return { effective: effective, dictionary: dictionary };
      })
      .then(function (result) {
        if (thisRequest !== requestId) {
          return null;
        }

        if (!result.dictionary) {
          showFatalError();
          return null;
        }

        if (result.effective === DEFAULT_LANGUAGE) {
          current = {
            lang: result.effective,
            dictionary: result.dictionary,
            fallback: result.dictionary
          };
        } else {
          return loadDictionary(DEFAULT_LANGUAGE)
            .catch(function () {
              return result.dictionary;
            })
            .then(function (fallback) {
              if (thisRequest !== requestId) {
                return null;
              }

              current = {
                lang: result.effective,
                dictionary: result.dictionary,
                fallback: fallback || result.dictionary
              };
              return null;
            });
        }

        return null;
      })
      .then(function () {
        if (thisRequest !== requestId || !current.dictionary) {
          return;
        }

        applyTranslations();

        if (options.persist !== false) {
          storage.set(current.lang);
        }
      });
  }

  function setupReveal() {
    var reducedMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      return;
    }

    var elements = document.querySelectorAll("[data-reveal]");
    if (!elements.length) {
      return;
    }

    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    elements.forEach(function (element) {
      var rect = element.getBoundingClientRect();
      if (rect.top < vh * 0.98 && rect.bottom > 0) {
        element.classList.add("is-visible");
      }
    });

    document.body.classList.add("reveal-ready");

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.02,
      rootMargin: "0px 0px -10px"
    });

    elements.forEach(function (element) {
      if (!element.classList.contains("is-visible")) {
        observer.observe(element);
      }
    });
  }

  function setupCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function format(n, el) { return String(n) + (el.getAttribute("data-suffix") || ""); }
    function animate(el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (!target || reduce || !("IntersectionObserver" in window)) { el.textContent = format(target || 0, el); return; }
      var startTime = null;
      function step(ts) {
        if (!startTime) startTime = ts;
        var p = Math.min((ts - startTime) / 1200, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = format(Math.floor(eased * target), el);
        if (p < 1) requestAnimationFrame(step); else el.textContent = format(target, el);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window) || reduce) {
      counters.forEach(function(el){ el.textContent = format(parseInt(el.getAttribute("data-count"),10)||0, el); });
      return;
    }
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting) { animate(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function(el){ obs.observe(el); });
  }

  function setupCarousels() {
    var carousels = document.querySelectorAll("[data-carousel]");
    carousels.forEach(function (carousel) {
      var viewport = carousel.querySelector(".carousel-viewport");
      var track = carousel.querySelector(".carousel-track");
      var slides = carousel.querySelectorAll(".carousel-slide");
      var prev = carousel.querySelector(".carousel-btn.prev");
      var next = carousel.querySelector(".carousel-btn.next");
      var dotsWrap = carousel.querySelector(".carousel-dots");
      var currentEl = carousel.querySelector(".carousel-current");
      var totalEl = carousel.querySelector(".carousel-total");
      if (!viewport || !track || !slides.length) return;

      var index = 0;
      var total = slides.length;
      if (totalEl) totalEl.textContent = String(total);

      function setIndex(i, scroll) {
        index = Math.max(0, Math.min(total - 1, i));
        if (currentEl) currentEl.textContent = String(index + 1);
        if (prev) prev.hidden = index === 0;
        if (next) next.hidden = index === total - 1;
        if (dotsWrap) {
          dotsWrap.querySelectorAll(".carousel-dot").forEach(function (dot, di) {
            dot.classList.toggle("is-active", di === index);
            dot.setAttribute("aria-current", di === index ? "true" : "false");
          });
        }
        if (scroll) {
          viewport.scrollTo({ left: index * viewport.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        }
      }

      if (dotsWrap) {
        dotsWrap.innerHTML = "";
        for (var i = 0; i < total; i++) {
          (function (i2) {
            var dot = document.createElement("button");
            dot.type = "button";
            dot.className = "carousel-dot" + (i2 === 0 ? " is-active" : "");
            dot.setAttribute("aria-label", "Go to photo " + (i2 + 1));
            dot.addEventListener("click", function () { setIndex(i2, true); });
            dotsWrap.appendChild(dot);
          })(i);
        }
      }

      if (prev) prev.addEventListener("click", function () { setIndex(index - 1, true); });
      if (next) next.addEventListener("click", function () { setIndex(index + 1, true); });

      var ticking = false;
      viewport.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          var w = viewport.clientWidth || 1;
          var i = Math.round(viewport.scrollLeft / w);
          if (i !== index) setIndex(i, false);
          ticking = false;
        });
      }, { passive: true });

      // mouse/touch-drag swipe for desktop
      var isDown = false, startX = 0, startLeft = 0, moved = false;
      viewport.addEventListener("pointerdown", function(e){
        if (e.pointerType !== "mouse") return; // touch uses native scroll
        isDown = true; moved = false; startX = e.clientX; startLeft = viewport.scrollLeft;
        viewport.classList.add("is-dragging");
        viewport.setPointerCapture(e.pointerId);
      });
      viewport.addEventListener("pointermove", function(e){
        if (!isDown) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 6) moved = true;
        viewport.scrollLeft = startLeft - dx;
      });
      function endDrag(e){
        if (!isDown) return;
        isDown = false;
        viewport.classList.remove("is-dragging");
        if (moved) {
          var w = viewport.clientWidth || 1;
          setIndex(Math.round(viewport.scrollLeft / w), true);
        }
      }
      viewport.addEventListener("pointerup", endDrag);
      viewport.addEventListener("pointerleave", endDrag);
      viewport.addEventListener("dragstart", function(e){ e.preventDefault(); });

      window.addEventListener("resize", function () {
        viewport.scrollLeft = index * viewport.clientWidth;
      });

      // hide controls when only one slide
      if (total <= 1) {
        if (prev) prev.hidden = true;
        if (next) next.hidden = true;
        var ui = carousel.querySelector(".carousel-ui");
        if (ui) ui.style.display = "none";
      }

      setIndex(0, false);
    });
  }

  function setupMomentsFeed() {
    var feed = document.querySelector('.moments-feed');
    if (!feed) return;
    var posts = Array.prototype.slice.call(feed.querySelectorAll('.post-card[data-date]'));
    if (posts.length < 2) return;
    posts.sort(function (a, b) {
      return String(b.getAttribute('data-date') || '').localeCompare(String(a.getAttribute('data-date') || ''));
    });
    posts.forEach(function (post) { feed.appendChild(post); });
  }

  function init() {
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.addEventListener("click", function () {
        setLanguage(button.dataset.lang);
      });
    });

    setLanguage(detectLanguage(), { persist: false }).then(function() {
      setupMomentsFeed();
      setupReveal();
      setupCounters();
      setupCarousels();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
