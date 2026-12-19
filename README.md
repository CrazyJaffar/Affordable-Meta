# Affordable Used Engines & Transmissions — Meta Ads Lead Gen Site

A fast, modern, **100% static HTML / CSS / JavaScript** lead generation website built specifically for **Meta Ads (Facebook / Instagram)** and **GitHub Pages free hosting**.

- **Zero React / Zero Build Step** — push straight to GitHub and go live.
- **Zero MongoDB / Zero Backend** — no database or login system.
- **Direct Text Inputs** — users type Year, Make, Model, Part Needed, Name, Email, Phone, and Notes (with quick-tap suggestion chips for mobile speed).
- **Direct Form-to-Email** — submits straight to your inbox via [FormSubmit](https://formsubmit.co/) (free, no API key needed), with optional support for Web3Forms or Formspree.
- **Meta Ads Ready** — mobile-first layout, sticky Call/Quote bar, automatic `utm_*` and `fbclid` capture in lead emails, and built-in Meta Pixel loader (`PageView`, `Lead`, `Contact`).

---

## 1. Deploy Free on GitHub Pages

1. Push this repository to **GitHub** (public repo).
2. Open the repository **Settings → Pages**.
3. Under **Build and deployment**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` (or your default branch)
   - **Folder**: `/ (root)`
4. Click **Save**. Within ~1 minute your site will be live at `https://<your-username>.github.io/<repo-name>/`.

*(All paths are relative, so it works on both `github.io/repo-name/` and any custom domain.)*

---

## 2. Activate Lead Emails (1-Time Step)

By default, forms send leads to `affordableautomotivellcc@gmail.com` via **FormSubmit**:

1. Open your live GitHub Pages URL and submit **one test lead** using the quote form.
2. Check the inbox of `affordableautomotivellcc@gmail.com` for an email from **FormSubmit** titled *"Activate Form"*.
3. Click **Activate Form** once.
4. Every future quote and contact submission will land straight in that inbox with `Reply-To` set to the customer's email, plus a unique `AFF-XXXXXX` Reference ID and Meta Ads UTM / `fbclid` info.

*(Optional: you can add CC email addresses in `assets/js/config.js` under `ccEmails`.)*

---

## 3. Update Contact Info, Email & Meta Pixel

Edit **one file only**: [`assets/js/config.js`](assets/js/config.js)

```js
phoneDisplay: "(912) 452-2838",
phoneHref: "+19124522838",
email: "affordableautomotivellcc@gmail.com",
leadEmail: "affordableautomotivellcc@gmail.com",
ccEmails: "", // e.g. "team@example.com, leads@example.com"
addressLine1: "Affordable Automotive Specialists",
addressLine2: "1206 Grand Ave,",
addressLine3: "St Joseph, MO 64505",
metaPixelId: "", // Paste your numeric Meta Pixel ID here
```

Every page reads these values automatically on load.
