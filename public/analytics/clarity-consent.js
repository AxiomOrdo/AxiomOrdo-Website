(() => {
  "use strict";
  const allowed = new Set(["/", "/signal", "/signal/"]);
  if (!allowed.has(location.pathname)) return;
  const ui = document.getElementById("analytics-settings");
  if (!ui) return;

  const key = "axiomordo.clarity-choice.v1";
  const lifetime = 180 * 24 * 60 * 60 * 1000;
  const liveOrigin = location.origin === "https://www.axiomordo.com";
  const eligible = liveOrigin && !location.search;
  const status = ui.querySelector("[data-analytics-status]");
  const accept = ui.querySelector("[data-analytics-accept]");
  const decline = ui.querySelector("[data-analytics-decline]");
  let tag;

  function saved() {
    try {
      const choice = JSON.parse(localStorage.getItem(key));
      if (choice && Number.isFinite(choice.until) && choice.until > Date.now()
          && ["granted", "denied"].includes(choice.value)) return choice.value;
    } catch { /* Unavailable or malformed storage never enables analytics. */ }
    return null;
  }

  function inform(value) {
    window.clarity?.("consentv2", { analytics_storage: value, ad_storage: "denied" });
  }

  function withdraw() {
    inform("denied");
    tag?.remove();
    // Denial alone can still allow cookieless collection. End this document.
    if (tag) {
      if (saved() === "granted") {
        const safe = new URL(location.href);
        safe.searchParams.set("analytics", "off");
        location.replace(safe);
      } else {
        location.reload();
      }
    }
  }

  function start() {
    if (!eligible || tag || saved() !== "granted") return;
    window.clarity = window.clarity || function (...args) {
      (window.clarity.q ||= []).push(args);
    };
    inform("granted");
    tag = document.createElement("script");
    tag.async = true;
    tag.referrerPolicy = "no-referrer";
    tag.src = "https://www.clarity.ms/tag/zohcx3rnaa?ref=bwt";
    document.head.appendChild(tag);
  }

  function render(choice) {
    const preview = !liveOrigin ? " Preview only: no data goes to Microsoft." : "";
    status.textContent = (choice === "granted"
      ? (liveOrigin && !eligible ? "Analytics is off for this URL." : "Optional analytics allowed.")
      : "Optional analytics is off.") + preview;
    accept.disabled = choice === "granted";
    decline.textContent = choice === "granted" ? "Turn analytics off" : "Keep analytics off";
    decline.disabled = choice === "denied";
  }

  function choose(value) {
    try {
      localStorage.setItem(key, JSON.stringify({ value, until: Date.now() + lifetime }));
    } catch {
      if (value === "denied" && tag) {
        try { localStorage.removeItem(key); } catch { /* Reload with analytics off for this URL. */ }
        withdraw();
        return;
      }
      status.textContent = "Your browser did not save the choice. Analytics was not enabled.";
      return;
    }
    render(value);
    if (value === "granted") start();
    else if (tag) withdraw();
  }

  ui.hidden = false;
  ui.open = !saved() || location.hash === "#analytics-settings";
  accept.addEventListener("click", () => choose("granted"));
  decline.addEventListener("click", () => choose("denied"));
  render(saved());
  start();

  function sync() {
    if (tag && saved() !== "granted") withdraw();
    else render(saved());
  }
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) sync();
  });
  window.addEventListener("pageshow", sync);

  document.addEventListener("click", (event) => {
    if (!tag || saved() !== "granted" || !allowed.has(location.pathname)) return;
    const link = event.target instanceof Element && event.target.closest("a[href]");
    if (!link) return;
    const url = new URL(link.href, location.href);
    const action = url.origin === location.origin && url.pathname === "/signal/sample-report.html"
      ? "signal_sample_open"
      : link.hasAttribute("data-signal-portal")
        ? "signal_free_check_open"
        : location.pathname === "/" && url.origin === location.origin && /^\/signal\/?$/.test(url.pathname)
          ? "signal_landing_open"
          : null;
    if (action) window.clarity("event", action);

    // Leave the instrumented document before rendering any non-marketing page.
    if (url.origin === location.origin && (!allowed.has(url.pathname) || url.search)
        && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey
        && (!link.target || link.target === "_self") && !link.hasAttribute("download")) {
      event.preventDefault();
      event.stopPropagation();
      location.assign(url.href);
    }
  }, true);
})();
