/**
 * Affordable Used Engines & Transmissions — Shared Interactive App Script
 * Pure vanilla JS — No React, No Build Step, No Backend, No MongoDB.
 */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG || {};

  /* --------------------------------------------------------------------------
   * 1. Meta (Facebook / Instagram) Pixel Loader & Tracker
   * ------------------------------------------------------------------------ */
  function initMetaPixel() {
    const pixelId = (CFG.metaPixelId || "").trim();
    if (!pixelId) return;

    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */

    window.fbq("init", pixelId);
    window.fbq("track", "PageView");
  }

  function trackMetaEvent(eventName, params) {
    if (typeof window.fbq === "function") {
      try {
        window.fbq("track", eventName, params || {});
      } catch (e) {
        // Ignore pixel errors
      }
    }
  }

  /* --------------------------------------------------------------------------
   * 2. Hydrate Contact Details from config.js
   * ------------------------------------------------------------------------ */
  function hydrateConfig() {
    document.querySelectorAll("[data-config]").forEach(function (el) {
      const key = el.getAttribute("data-config");
      if (CFG[key] !== undefined && CFG[key] !== "") {
        el.textContent = CFG[key];
      }
    });

    document.querySelectorAll("[data-config-href]").forEach(function (el) {
      const key = el.getAttribute("data-config-href");
      if (key === "tel" && CFG.phoneHref) {
        el.setAttribute("href", "tel:" + CFG.phoneHref);
      } else if (key === "mailto" && CFG.email) {
        el.setAttribute("href", "mailto:" + CFG.email);
      } else if (key === "maps" && CFG.mapsUrl) {
        el.setAttribute("href", CFG.mapsUrl);
      }
    });

    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });

    // Track phone & email clicks as Meta Contact events
    document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"]').forEach(function (link) {
      link.addEventListener("click", function () {
        const type = link.getAttribute("href").startsWith("tel:") ? "phone" : "email";
        trackMetaEvent("Contact", { content_name: type });
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 3. Capture Meta Ads / UTM Attribution Params
   * ------------------------------------------------------------------------ */
  function captureTrackingParams() {
    const params = new URLSearchParams(window.location.search);
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];
    const stored = getStoredTracking();
    let updated = false;

    keys.forEach(function (k) {
      const val = params.get(k);
      if (val) {
        stored[k] = val;
        updated = true;
      }
    });

    if (updated) {
      try {
        sessionStorage.setItem("aff_tracking", JSON.stringify(stored));
      } catch (e) {
        // ignore storage restrictions
      }
    }
    return stored;
  }

  function getStoredTracking() {
    try {
      return JSON.parse(sessionStorage.getItem("aff_tracking") || "{}");
    } catch (e) {
      return {};
    }
  }

  /* --------------------------------------------------------------------------
   * 4. Mobile Navigation Drawer
   * ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const openBtn = document.querySelector("[data-menu-open]");
    const drawer = document.querySelector("[data-mobile-drawer]");
    const closeBtn = document.querySelector("[data-menu-close]");
    if (!openBtn || !drawer) return;

    function open() {
      drawer.classList.add("open");
      document.body.style.overflow = "hidden";
      openBtn.setAttribute("aria-expanded", "true");
    }

    function close() {
      drawer.classList.remove("open");
      document.body.style.overflow = "";
      openBtn.setAttribute("aria-expanded", "false");
    }

    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);

    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) close();
    });

    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) close();
    });
  }

  /* --------------------------------------------------------------------------
   * 5. Helper: Form Validation & Email Submission
   * ------------------------------------------------------------------------ */
  function setFieldError(form, fieldName, message) {
    const input = form.querySelector('[name="' + fieldName + '"]');
    if (!input) return;
    const group = input.closest(".form-group");
    if (message) {
      input.classList.add("is-invalid");
      if (group) {
        group.classList.add("has-error");
        const errEl = group.querySelector(".field-error");
        if (errEl) errEl.textContent = message;
      }
    } else {
      input.classList.remove("is-invalid");
      if (group) group.classList.remove("has-error");
    }
  }

  function clearErrorsOnInput(form) {
    form.querySelectorAll("input, textarea").forEach(function (el) {
      el.addEventListener("input", function () {
        el.classList.remove("is-invalid");
        const group = el.closest(".form-group");
        if (group) group.classList.remove("has-error");
      });
    });
  }

  function showStatus(form, type, htmlMessage) {
    const box = form.querySelector(".form-status");
    if (!box) return;
    box.className = "form-status show " + type;
    box.innerHTML = htmlMessage;
  }

  function hideStatus(form) {
    const box = form.querySelector(".form-status");
    if (!box) return;
    box.className = "form-status";
    box.innerHTML = "";
  }

  function generateRefId() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "AFF-";
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  function buildMailtoFallback(subject, payload) {
    const lines = [];
    Object.keys(payload).forEach(function (k) {
      if (k.startsWith("_") || k === "access_key") return;
      if (payload[k]) lines.push(k + ": " + payload[k]);
    });
    const to = encodeURIComponent(CFG.leadEmail || CFG.email || "affordableautomotivellcc@gmail.com");
    return (
      "mailto:" +
      to +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(lines.join("\n"))
    );
  }

  async function sendEmailPayload(subject, replyToEmail, payload) {
    const provider = (CFG.formProvider || "appsscript").toLowerCase();
    const targetEmail = (CFG.leadEmail || CFG.email || "").trim();

    if (provider === "appsscript" && CFG.appsScriptUrl) {
      const body = Object.assign(
        {
          _subject: subject,
          _replyto: replyToEmail
        },
        payload
      );
      // Use text/plain so browsers skip CORS preflight (Google Apps Script doesn't handle OPTIONS).
      // Apps Script still parses the raw JSON string from e.postData.contents.
      const res = await fetch(CFG.appsScriptUrl, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(body)
      });
      const text = await res.text();
      let data = {};
      try {
        data = JSON.parse(text);
      } catch (e) {
        // If Apps Script returned HTML (e.g. login page / permission error), catch it clearly
        if (!res.ok) {
          throw new Error("HTTP " + res.status + " from Google Apps Script.");
        }
        throw new Error("Unexpected response from Google Apps Script. Make sure deployment access is set to 'Anyone'.");
      }
      if (!res.ok || data.success === false) {
        throw new Error(data.message || "Google Apps Script failed to send email.");
      }
      return data;
    }

    if (provider === "web3forms" && CFG.web3formsAccessKey) {
      const body = Object.assign(
        {
          access_key: CFG.web3formsAccessKey,
          subject: subject,
          from_name: CFG.brandName || "Website Lead Form",
          replyto: replyToEmail
        },
        payload
      );
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (!res.ok || data.success === false) {
        throw new Error(data.message || "Submission failed");
      }
      return data;
    }

    if (provider === "formspree" && CFG.formspreeEndpoint) {
      const res = await fetch(CFG.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.assign({ _subject: subject, _replyto: replyToEmail }, payload))
      });
      const data = await res.json().catch(function () { return {}; });
      if (!res.ok) {
        throw new Error(data.error || "Submission failed");
      }
      return data;
    }

    // Default: FormSubmit.co (Free static HTML form-to-email, zero API key needed!)
    if (!targetEmail) {
      throw new Error("No destination email configured in config.js");
    }

    // Use raw email address in path (FormSubmit expects '@' unencoded)
    const endpoint = "https://formsubmit.co/ajax/" + targetEmail;
    const body = Object.assign(
      {
        _subject: subject,
        _replyto: replyToEmail,
        _url: window.location.href,
        _template: "table",
        _captcha: "false"
      },
      payload
    );
    delete body.Email;
    body.email = replyToEmail;

    if (CFG.ccEmails && CFG.ccEmails.trim()) {
      body._cc = CFG.ccEmails.trim();
    }

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(body)
    });

    const data = await res.json().catch(function () { return {}; });
    if (!res.ok || data.success === "false" || data.success === false) {
      const msg = data.message || ("HTTP " + res.status + " — unable to send email right now.");
      const error = new Error(msg);
      if (/activat/i.test(msg)) {
        error.needsActivation = true;
      }
      throw error;
    }
    return data;
  }

  /* --------------------------------------------------------------------------
   * 6. Quick-Fill Suggestion Chips (Part / Subject)
   * ------------------------------------------------------------------------ */
  function initQuickChips() {
    document.querySelectorAll("[data-fill-target]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        const selector = chip.getAttribute("data-fill-target");
        const val = chip.getAttribute("data-fill-value") || "";
        const container = chip.closest("form") || document;
        const input = container.querySelector(selector);
        if (!input) return;

        input.value = val;
        input.dispatchEvent(new Event("input", { bubbles: true }));

        const siblings = chip.parentElement ? chip.parentElement.querySelectorAll("[data-fill-target]") : [];
        siblings.forEach(function (s) { s.classList.remove("active"); });
        chip.classList.add("active");
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 7. Pre-fill Lead Form from URL Params (?make=...&part=...)
   * ------------------------------------------------------------------------ */
  function prefillLeadForm(form) {
    const params = new URLSearchParams(window.location.search);
    const make = params.get("make");
    const part = params.get("part");
    const year = params.get("year");
    const model = params.get("model");

    if (year) {
      const yEl = form.querySelector('[name="year"]');
      if (yEl) yEl.value = year;
    }
    if (make) {
      const mEl = form.querySelector('[name="make"]');
      if (mEl) mEl.value = make;
    }
    if (model) {
      const mdEl = form.querySelector('[name="model"]');
      if (mdEl) mdEl.value = model;
    }
    if (part) {
      const pEl = form.querySelector('[name="part"]');
      if (pEl) pEl.value = part;
    }
  }

  /* --------------------------------------------------------------------------
   * 8. Lead Quote Form Handler (No MongoDB, All Text Inputs -> Email)
   * ------------------------------------------------------------------------ */
  function initLeadForms() {
    document.querySelectorAll("[data-lead-form]").forEach(function (form) {
      clearErrorsOnInput(form);
      prefillLeadForm(form);

      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        hideStatus(form);

        // Honeypot spam protection
        const honey = form.querySelector('[name="_honey"]');
        if (honey && honey.value) return;

        const year = (form.querySelector('[name="year"]')?.value || "").trim();
        const make = (form.querySelector('[name="make"]')?.value || "").trim();
        const model = (form.querySelector('[name="model"]')?.value || "").trim();
        const part = (form.querySelector('[name="part"]')?.value || "").trim();
        const name = (form.querySelector('[name="name"]')?.value || "").trim();
        const email = (form.querySelector('[name="email"]')?.value || "").trim();
        const phone = (form.querySelector('[name="phone"]')?.value || "").trim();
        const notes = (form.querySelector('[name="notes"]')?.value || "").trim();

        let valid = true;

        const yearNum = parseInt(year, 10);
        if (!year || !/^\d{4}$/.test(year) || yearNum < 1950 || yearNum > new Date().getFullYear() + 2) {
          setFieldError(form, "year", "Enter a valid 4-digit year (e.g. 2018)");
          valid = false;
        }
        if (!make || make.length < 2) {
          setFieldError(form, "make", "Enter your vehicle make (e.g. Ford)");
          valid = false;
        }
        if (!model) {
          setFieldError(form, "model", "Enter your vehicle model (e.g. F-150)");
          valid = false;
        }
        if (!part || part.length < 2) {
          setFieldError(form, "part", "Enter the part you need (e.g. Engine)");
          valid = false;
        }
        if (!name || name.length < 2) {
          setFieldError(form, "name", "Please enter your full name");
          valid = false;
        }
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
          setFieldError(form, "email", "Enter a valid email address");
          valid = false;
        }
        const digits = phone.replace(/\D/g, "");
        if (!phone || digits.length < 10) {
          setFieldError(form, "phone", "Enter a valid 10-digit phone number");
          valid = false;
        }

        if (!valid) {
          showStatus(form, "error", "Please check the highlighted fields and try again.");
          const firstBad = form.querySelector(".is-invalid");
          if (firstBad) firstBad.focus();
          return;
        }

        const refId = generateRefId();
        const tracking = captureTrackingParams();
        const submitBtn = form.querySelector('button[type="submit"]');
        const btnText = submitBtn ? submitBtn.querySelector(".btn-label") : null;
        const originalLabel = btnText ? btnText.textContent : "";

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.classList.add("is-submitting");
          if (btnText) btnText.textContent = "Sending Request...";
        }

        const payload = {
          "Reference ID": refId,
          "Lead Type": "Auto Part Quote (Meta Ads Site)",
          Year: year,
          Make: make,
          Model: model,
          "Part Needed": part,
          "Customer Name": name,
          Email: email,
          Phone: phone,
          "VIN / Notes": notes || "-",
          "Page URL": window.location.href
        };

        if (tracking.utm_source) payload["UTM Source"] = tracking.utm_source;
        if (tracking.utm_medium) payload["UTM Medium"] = tracking.utm_medium;
        if (tracking.utm_campaign) payload["UTM Campaign"] = tracking.utm_campaign;
        if (tracking.utm_content) payload["UTM Content"] = tracking.utm_content;
        if (tracking.fbclid) payload["Meta fbclid"] = tracking.fbclid;

        const subject = "New Lead [" + refId + "]: " + year + " " + make + " " + model + " - " + part + " (" + name + ")";

        try {
          await sendEmailPayload(subject, email, payload);

          // Store summary for thank-you page
          try {
            sessionStorage.setItem(
              "aff_last_lead",
              JSON.stringify({
                refId: refId,
                year: year,
                make: make,
                model: model,
                part: part,
                name: name,
                email: email,
                phone: phone,
                notes: notes
              })
            );
          } catch (err) {
            // ignore
          }

          window.location.href = "thank-you.html?ref=" + encodeURIComponent(refId);
        } catch (err) {
          console.error("[Lead Form Error]", err);
          const fallbackHref = buildMailtoFallback(subject, payload);
          const phoneHref = "tel:" + (CFG.phoneHref || "+19124522838");
          const targetEmail = CFG.leadEmail || CFG.email || "affordableautomotivellcc@gmail.com";
          if (err && err.needsActivation) {
            showStatus(
              form,
              "error",
              "<strong>One-time setup required:</strong> FormSubmit just sent an activation link to <strong>" +
                escapeHtml(targetEmail) +
                "</strong>. Please open that email (check Spam/Junk too), click <em>Activate Form</em>, and submit again. (" +
                escapeHtml(err.message) +
                ")"
            );
          } else {
            const detail = err && err.message ? " <em>(" + escapeHtml(err.message) + ")</em>" : "";
            showStatus(
              form,
              "error",
              "We couldn't send your request automatically right now." +
                detail +
                " Please <a href=\"" +
                fallbackHref +
                "\">click here to email your quote directly</a> or call <a href=\"" +
                phoneHref +
                "\">" +
                (CFG.phoneDisplay || "(912) 452-2838") +
                "</a>."
            );
          }
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove("is-submitting");
            if (btnText) btnText.textContent = originalLabel;
          }
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 9. Contact Page Form Handler (Direct Inputs -> Email)
   * ------------------------------------------------------------------------ */
  function initContactForms() {
    document.querySelectorAll("[data-contact-form]").forEach(function (form) {
      clearErrorsOnInput(form);

      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        hideStatus(form);

        const honey = form.querySelector('[name="_honey"]');
        if (honey && honey.value) return;

        const name = (form.querySelector('[name="name"]')?.value || "").trim();
        const email = (form.querySelector('[name="email"]')?.value || "").trim();
        const phone = (form.querySelector('[name="phone"]')?.value || "").trim();
        const service = (form.querySelector('[name="service"]')?.value || "").trim();
        const message = (form.querySelector('[name="message"]')?.value || "").trim();

        let valid = true;
        if (!name || name.length < 2) {
          setFieldError(form, "name", "Please enter your full name");
          valid = false;
        }
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
          setFieldError(form, "email", "Enter a valid email address");
          valid = false;
        }
        if (!phone || phone.replace(/\D/g, "").length < 10) {
          setFieldError(form, "phone", "Enter a valid 10-digit phone number");
          valid = false;
        }
        if (!service) {
          setFieldError(form, "service", "Tell us what you need help with");
          valid = false;
        }

        if (!valid) {
          showStatus(form, "error", "Please fill in the highlighted fields.");
          return;
        }

        const refId = generateRefId();
        const submitBtn = form.querySelector('button[type="submit"]');
        const btnText = submitBtn ? submitBtn.querySelector(".btn-label") : null;
        const originalLabel = btnText ? btnText.textContent : "";

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.classList.add("is-submitting");
          if (btnText) btnText.textContent = "Sending Message...";
        }

        const payload = {
          "Reference ID": refId,
          "Lead Type": "Contact / Support Message",
          "Customer Name": name,
          Email: email,
          Phone: phone,
          "Service / Topic": service,
          Message: message || "-",
          "Page URL": window.location.href
        };

        const subject = "Contact Inquiry [" + refId + "]: " + service + " - " + name;

        try {
          await sendEmailPayload(subject, email, payload);
          trackMetaEvent("Contact", { content_name: service });
          form.reset();
          form.querySelectorAll(".quick-chip.active").forEach(function (c) {
            c.classList.remove("active");
          });
          showStatus(
            form,
            "success",
            "Message sent! Your reference ID is <strong>" +
              refId +
              "</strong>. Our specialists will contact you shortly."
          );
        } catch (err) {
          console.error("[Contact Form Error]", err);
          const fallbackHref = buildMailtoFallback(subject, payload);
          const targetEmail = CFG.leadEmail || CFG.email || "affordableautomotivellcc@gmail.com";
          if (err && err.needsActivation) {
            showStatus(
              form,
              "error",
              "<strong>One-time setup required:</strong> FormSubmit sent an activation link to <strong>" +
                escapeHtml(targetEmail) +
                "</strong>. Click <em>Activate Form</em> in that email (check Spam/Junk too), then submit again."
            );
          } else {
            const detail = err && err.message ? " <em>(" + escapeHtml(err.message) + ")</em>" : "";
            showStatus(
              form,
              "error",
              "Unable to send right now." +
                detail +
                " Please <a href=\"" +
                fallbackHref +
                "\">send via your email app</a> or call " +
                (CFG.phoneDisplay || "(912) 452-2838") +
                "."
            );
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove("is-submitting");
            if (btnText) btnText.textContent = originalLabel;
          }
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 10. Prefill Links from Part Cards -> Hero Quote Form or quote.html
   * ------------------------------------------------------------------------ */
  function initPrefillLinks() {
    document.querySelectorAll("[data-prefill-part]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        const partName = btn.getAttribute("data-prefill-part") || "";
        const heroForm = document.querySelector('#quote-form-anchor [data-lead-form]');
        if (!heroForm) return; // allow normal href navigation to quote.html?part=...

        e.preventDefault();
        const partInput = heroForm.querySelector('[name="part"]');
        if (partInput) partInput.value = partName;

        document.getElementById("quote-form-anchor").scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(function () {
          const yearInput = heroForm.querySelector('[name="year"]');
          if (yearInput) yearInput.focus();
        }, 450);
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 11. Popular Makes Grid + Instant Search Filter
   * ------------------------------------------------------------------------ */
  function initMakesSection() {
    const grid = document.querySelector("[data-makes-grid]");
    if (!grid) return;

    const searchInput = document.querySelector("[data-makes-search]");
    const emptyMsg = document.querySelector("[data-makes-empty]");
    const emptyTerm = document.querySelector("[data-makes-term]");
    const makes = Array.isArray(CFG.popularMakes) ? CFG.popularMakes : [];

    function render(filter) {
      const q = (filter || "").trim().toLowerCase();
      const list = q
        ? makes.filter(function (m) { return m.toLowerCase().indexOf(q) !== -1; })
        : makes;

      grid.innerHTML = "";
      list.forEach(function (make) {
        const btn = document.createElement("a");
        btn.className = "make-pill";
        btn.href = "quote.html?make=" + encodeURIComponent(make);
        btn.innerHTML =
          "<span>" +
          make +
          '</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

        btn.addEventListener("click", function (e) {
          const heroForm = document.querySelector("#quote-form-anchor [data-lead-form]");
          if (!heroForm) return;
          e.preventDefault();
          const makeInput = heroForm.querySelector('[name="make"]');
          if (makeInput) makeInput.value = make;
          document.getElementById("quote-form-anchor").scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(function () {
            const yearInput = heroForm.querySelector('[name="year"]');
            if (yearInput) yearInput.focus();
          }, 450);
        });

        grid.appendChild(btn);
      });

      if (emptyMsg) {
        emptyMsg.style.display = list.length === 0 ? "block" : "none";
        if (emptyTerm) emptyTerm.textContent = filter;
      }
    }

    render("");

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        render(searchInput.value);
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 12. FAQ Accordion
   * ------------------------------------------------------------------------ */
  function initFaq() {
    document.querySelectorAll(".faq-item").forEach(function (item) {
      const btn = item.querySelector(".faq-btn");
      if (!btn) return;

      btn.addEventListener("click", function () {
        const isOpen = item.classList.contains("open");
        // Close others for crisp mobile UX
        document.querySelectorAll(".faq-item.open").forEach(function (other) {
          if (other !== item) {
            other.classList.remove("open");
            const ob = other.querySelector(".faq-btn");
            if (ob) ob.setAttribute("aria-expanded", "false");
          }
        });
        item.classList.toggle("open", !isOpen);
        btn.setAttribute("aria-expanded", String(!isOpen));
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 13. Scroll Reveal Observer
   * ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    const obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach(function (el) { obs.observe(el); });
  }

  /* --------------------------------------------------------------------------
   * 14. Thank-You Page Summary & Meta Pixel Lead Event
   * ------------------------------------------------------------------------ */
  function initThankYouPage() {
    const refEl = document.querySelector("[data-thank-you-ref]");
    if (!refEl) return;

    const params = new URLSearchParams(window.location.search);
    let data = {};
    try {
      data = JSON.parse(sessionStorage.getItem("aff_last_lead") || "{}");
    } catch (e) {
      data = {};
    }

    const refId = params.get("ref") || data.refId || "AFF-RECEIVED";
    refEl.textContent = refId;

    const summaryEl = document.querySelector("[data-thank-you-summary]");
    if (summaryEl && data.year && data.make) {
      summaryEl.innerHTML =
        '<div><small>Vehicle</small><strong>' + escapeHtml(data.year + " " + data.make + " " + (data.model || "")) + "</strong></div>" +
        '<div><small>Part Requested</small><strong>' + escapeHtml(data.part || "Auto Part") + "</strong></div>" +
        '<div><small>Customer</small><strong>' + escapeHtml(data.name || "-") + "</strong></div>" +
        '<div><small>Phone</small><strong>' + escapeHtml(data.phone || "-") + "</strong></div>";
      summaryEl.style.display = "grid";
    }

    // Fire Meta Pixel Lead event once per unique ref ID
    try {
      const firedKey = "aff_pixel_fired_" + refId;
      if (!sessionStorage.getItem(firedKey)) {
        trackMetaEvent("Lead", {
          content_name: data.part || "Auto Part Quote",
          content_category: (data.year || "") + " " + (data.make || "")
        });
        sessionStorage.setItem(firedKey, "1");
      }
    } catch (e) {
      trackMetaEvent("Lead", { content_name: "Auto Part Quote" });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  /* --------------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    captureTrackingParams();
    initMetaPixel();
    hydrateConfig();
    initMobileMenu();
    initQuickChips();
    initLeadForms();
    initContactForms();
    initPrefillLinks();
    initMakesSection();
    initFaq();
    initScrollReveal();
    initThankYouPage();
  });
})();
