/* GrapeTap cookie consent.
   Nothing that sets advertising or analytics cookies may load until the player
   accepts. Put those scripts in loadAdsAndAnalytics() below and nowhere else. */
(() => {
  "use strict";
  const KEY = "grapetap-consent";   // kept apart from the game save so score resets don't re-ask

  // Google Consent Mode v2: everything denied until the player chooses.
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  window.gtag("consent", "default", {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied",
  });

  let loaded = false;
  function loadAdsAndAnalytics() {
    if (loaded) return;
    loaded = true;
    // Add the ad network / analytics script tags here once you have an account, e.g.
    //   const s = document.createElement("script");
    //   s.async = true; s.crossOrigin = "anonymous";
    //   s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX";
    //   document.head.appendChild(s);
  }

  function read() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY));
      return v && typeof v.ok === "boolean" ? v : null;
    } catch (e) { return null; }
  }

  function apply(ok) {
    const state = ok ? "granted" : "denied";
    window.gtag("consent", "update", {
      ad_storage: state, ad_user_data: state, ad_personalization: state, analytics_storage: state,
    });
    window.grapetapConsent = ok;
    if (ok) loadAdsAndAnalytics();
  }

  function choose(ok) {
    const before = read();
    try { localStorage.setItem(KEY, JSON.stringify({ ok, at: new Date().toISOString().slice(0, 10) })); } catch (e) { /* ask again next visit */ }
    box.hidden = true;
    // Scripts already on the page can't be unloaded, so withdrawing consent needs a fresh page.
    if (before && before.ok && !ok) location.reload(); else apply(ok);
  }

  const box = document.getElementById("consent");
  const saved = read();
  if (saved) apply(saved.ok);
  if (!box) return;                       // pages without the banner (privacy page)
  box.hidden = !!saved;
  document.getElementById("consentYes").addEventListener("click", () => choose(true));
  document.getElementById("consentNo").addEventListener("click", () => choose(false));
  document.querySelectorAll(".consentOpen").forEach((b) => b.addEventListener("click", () => { box.hidden = false; }));
})();
