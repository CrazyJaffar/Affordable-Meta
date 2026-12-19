declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
    _fbq?: any;
  }
}

const META_PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID || "").trim();
let initialized = false;

export const captureTrackingParams = (): Record<string, string> => {
  const keys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "fbclid",
  ];
  let stored: Record<string, string> = {};
  try {
    stored = JSON.parse(sessionStorage.getItem("aff_tracking") || "{}");
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  let updated = false;
  keys.forEach((k) => {
    const val = params.get(k);
    if (val) {
      stored[k] = val;
      updated = true;
    }
  });

  if (updated) {
    try {
      sessionStorage.setItem("aff_tracking", JSON.stringify(stored));
    } catch {
      // ignore storage errors
    }
  }
  return stored;
};

export const initMetaPixel = () => {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;

  captureTrackingParams();

  // Only initialize Meta Pixel if VITE_META_PIXEL_ID is configured (NO Google Ads!)
  if (META_PIXEL_ID) {
    /* eslint-disable */
    (function (f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */

    window.fbq?.("init", META_PIXEL_ID);
    window.fbq?.("track", "PageView");
  }

  // Track phone & email clicks as Meta Contact events
  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest?.('a[href^="tel:"], a[href^="mailto:"]');
    if (!anchor) return;
    const href = anchor.getAttribute("href") || "";
    window.fbq?.("track", "Contact", {
      content_name: href.startsWith("tel:") ? "phone" : "email",
    });
  });
};

export const trackMetaLead = (refId: string, contentName?: string) => {
  const dedupeKey = `aff_meta_lead_${refId}`;
  try {
    if (sessionStorage.getItem(dedupeKey)) return;
    sessionStorage.setItem(dedupeKey, "1");
  } catch {
    // ignore
  }
  window.fbq?.("track", "Lead", {
    content_name: contentName || "Auto Part Quote",
  });
};

export const trackMetaContact = (serviceName: string) => {
  window.fbq?.("track", "Contact", { content_name: serviceName });
};
