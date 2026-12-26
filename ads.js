(function () {
  var CLIENT = "ca-pub-9890054230851218";
  var ADS_SRC =
    "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
    CLIENT;
  var SLOTS = {
    home: "1087337998",
    content: "1087337998",
    vertical: "4432435060",
  };
  var CONSENT_KEY = "xmedia-consent-ads";
  var CONSENT_VERSION = "1";
  var DISMISS_KEY = "xmedia-ad-home-dismissed";
  var adsScriptLoading = false;
  var adsScriptLoaded = false;

  function getConsent() {
    try {
      var raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || data.v !== CONSENT_VERSION) return null;
      if (data.choice !== "granted" && data.choice !== "denied") return null;
      return data.choice;
    } catch (e) {
      return null;
    }
  }

  function setConsent(choice) {
    try {
      localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({
          v: CONSENT_VERSION,
          choice: choice,
          ts: Date.now(),
        })
      );
    } catch (e) {
      /* ignore */
    }
  }

  function homeDismissed() {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function dismissHome() {
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch (e) {
      /* ignore */
    }
    var banner = document.querySelector(".ad-home-banner");
    if (banner) {
      banner.hidden = true;
      banner.setAttribute("hidden", "");
    }
    document.body.classList.remove("has-home-ad");
  }

  function watchAdStatus(ins, onFilled, onEmpty) {
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      var status = ins.getAttribute("data-ad-status");
      if (status === "filled") {
        clearInterval(timer);
        onFilled();
        return;
      }
      if (status === "unfilled" || tries >= 60) {
        clearInterval(timer);
        onEmpty();
      }
    }, 250);
  }

  function fillUnit(el, slot, onFilled, onEmpty) {
    if (!el || !slot) {
      if (onEmpty) onEmpty();
      return null;
    }
    if (el.dataset.filled === "1") return el.querySelector("ins.adsbygoogle");
    el.innerHTML = "";
    var ins = document.createElement("ins");
    ins.className = "adsbygoogle";
    ins.style.display = "block";
    ins.style.width = "100%";
    ins.setAttribute("data-ad-client", CLIENT);
    ins.setAttribute("data-ad-slot", slot);
    ins.setAttribute("data-ad-format", "auto");
    ins.setAttribute("data-full-width-responsive", "true");
    el.appendChild(ins);
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      if (onEmpty) onEmpty();
      return null;
    }
    el.dataset.filled = "1";
    watchAdStatus(
      ins,
      onFilled || function () {},
      onEmpty || function () {}
    );
    return ins;
  }

  function bindHomeClose(banner) {
    var btn = banner && banner.querySelector(".ad-close");
    if (!btn || btn.dataset.bound === "1") return;
    btn.dataset.bound = "1";
    btn.addEventListener(
      "click",
      function (e) {
        e.preventDefault();
        e.stopPropagation();
        dismissHome();
      },
      true
    );
  }

  function hideAdSlots() {
    document.body.classList.remove("ads-allowed", "has-home-ad");
    document.querySelectorAll(".ad-home-banner, .ad-content").forEach(function (el) {
      el.hidden = true;
      el.setAttribute("hidden", "");
    });
  }

  function showAds() {
    document.body.classList.add("ads-allowed");

    var homeWrap = document.querySelector(".ad-home-banner");
    var homeHost = document.querySelector(".ad-home-banner .ad-frame");
    if (homeWrap && SLOTS.home && !homeDismissed()) {
      homeWrap.hidden = true;
      document.body.classList.remove("has-home-ad");
      bindHomeClose(homeWrap);
      fillUnit(
        homeHost,
        SLOTS.home,
        function () {
          if (homeDismissed()) return;
          homeWrap.hidden = false;
          homeWrap.removeAttribute("hidden");
          document.body.classList.add("has-home-ad");
        },
        function () {
          homeWrap.hidden = true;
          homeWrap.setAttribute("hidden", "");
          document.body.classList.remove("has-home-ad");
        }
      );
    }

    document.querySelectorAll(".ad-content .ad-frame").forEach(function (frame) {
      var wrap = frame.closest(".ad-content");
      if (!wrap) return;
      var key = wrap.getAttribute("data-ad") || "content";
      var slot = SLOTS[key] || SLOTS.content;
      wrap.hidden = true;
      fillUnit(
        frame,
        slot,
        function () {
          wrap.hidden = false;
          wrap.removeAttribute("hidden");
        },
        function () {
          wrap.hidden = true;
          wrap.setAttribute("hidden", "");
        }
      );
    });
  }

  function loadAdSense(onReady) {
    if (adsScriptLoaded || document.querySelector('script[data-xmedia-adsense="1"]')) {
      adsScriptLoaded = true;
      if (onReady) onReady();
      return;
    }
    if (adsScriptLoading) {
      var wait = setInterval(function () {
        if (adsScriptLoaded) {
          clearInterval(wait);
          if (onReady) onReady();
        }
      }, 50);
      return;
    }
    adsScriptLoading = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = ADS_SRC;
    s.crossOrigin = "anonymous";
    s.setAttribute("data-xmedia-adsense", "1");
    s.onload = function () {
      adsScriptLoaded = true;
      adsScriptLoading = false;
      if (onReady) onReady();
    };
    s.onerror = function () {
      adsScriptLoading = false;
    };
    document.head.appendChild(s);
  }

  function removeBanner() {
    var el = document.getElementById("consent-banner");
    if (el) el.remove();
    document.body.classList.remove("has-consent-banner");
  }

  function applyChoice(choice) {
    var hadScript = !!document.querySelector('script[data-xmedia-adsense="1"]');
    setConsent(choice);
    removeBanner();
    ensureSettingsControl();

    if (choice === "granted") {
      loadAdSense(showAds);
      return;
    }

    hideAdSlots();
    // Nach vorheriger Freigabe: neu laden, damit AdSense-Skripte nicht weiterlaufen.
    if (hadScript) {
      location.reload();
    }
  }

  function showBanner() {
    if (document.getElementById("consent-banner")) return;
    document.body.classList.add("has-consent-banner");

    var banner = document.createElement("div");
    banner.id = "consent-banner";
    banner.className = "consent-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-modal", "false");
    banner.setAttribute("aria-labelledby", "consent-title");
    banner.setAttribute("aria-describedby", "consent-desc");
    banner.innerHTML =
      '<div class="consent-inner">' +
      '<div class="consent-copy">' +
      '<p id="consent-title" class="consent-title">Cookies &amp; Werbung</p>' +
      '<p id="consent-desc">' +
      "Wir verwenden Google AdSense für Werbung. Dafür können Cookies und ähnliche Technologien " +
      "gesetzt sowie Nutzungsdaten (auch in die USA) verarbeitet werden. Ohne deine Einwilligung " +
      "laden wir keine Werbe-Skripte. Details in der " +
      '<a href="/privacy.html#adsense">Datenschutzerklärung</a>.' +
      "</p>" +
      "</div>" +
      '<div class="consent-actions">' +
      '<button type="button" class="btn solid" data-consent="deny">Ablehnen</button>' +
      '<button type="button" class="btn solid" data-consent="allow">Akzeptieren</button>' +
      "</div>" +
      "</div>";

    document.body.appendChild(banner);

    banner.querySelector('[data-consent="deny"]').addEventListener("click", function () {
      applyChoice("denied");
    });
    banner.querySelector('[data-consent="allow"]').addEventListener("click", function () {
      applyChoice("granted");
    });
  }

  function openSettings() {
    removeBanner();
    showBanner();
  }

  function ensureSettingsControl() {
    if (document.querySelector("[data-cookie-settings]")) return;

    var foot = document.querySelector(".footer-links");
    if (foot) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cookie-settings-link";
      btn.setAttribute("data-cookie-settings", "1");
      btn.textContent = "Cookie-Einstellungen";
      btn.addEventListener("click", openSettings);
      foot.appendChild(btn);
      return;
    }

    var fab = document.createElement("button");
    fab.type = "button";
    fab.className = "cookie-settings-fab";
    fab.setAttribute("data-cookie-settings", "1");
    fab.setAttribute("aria-label", "Cookie-Einstellungen öffnen");
    fab.textContent = "Cookies";
    fab.addEventListener("click", openSettings);
    document.body.appendChild(fab);
  }

  function init() {
    hideAdSlots();

    var homeWrap = document.querySelector(".ad-home-banner");
    if (homeWrap) bindHomeClose(homeWrap);

    var choice = getConsent();
    if (choice === "granted") {
      ensureSettingsControl();
      loadAdSense(showAds);
      return;
    }
    if (choice === "denied") {
      ensureSettingsControl();
      return;
    }
    showBanner();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
