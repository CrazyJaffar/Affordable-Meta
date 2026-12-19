# Affordable Used Engines & Transmissions (Meta Ads React App)

Built following the `Z-Web` (`fe/` + `be/`) React + Express + Nodemailer architecture, with:
- **NO MongoDB / NO external database** (all form fields are direct text inputs!)
- **NO login / NO admin panel**
- **NO Google Ads / GA4 / GTM** (clean Meta Pixel hook via `VITE_META_PIXEL_ID`)
- **Direct Gmail SMTP via Nodemailer** (`be/utils/nodemailer.js` using `EMAIL_APP_PASSWORD` securely on the server!)

---

## Structure

- `fe/` — React 18 + TypeScript + Vite frontend (builds to `fe/build`)
- `be/` — Lightweight Express + Nodemailer backend (`POST /api/parts-enquiry/new`, `POST /api/parts-service-enquiry/new`, `GET /api/health`)

---

## Setup & Run Locally

1. Copy `.env.example` → `.env` at the project root and set your Gmail App Password:
   ```env
   PORT=3001
   NODE_ENV=development
   EMAIL_USER=affordableautomotivellcc@gmail.com
   EMAIL_APP_PASSWORD=your_16_char_gmail_app_password
   EMAIL_TO=affordableautomotivellcc@gmail.com
   EMAIL_BCC=
   ```
   *(Never commit `.env` to GitHub — it is already in `.gitignore`.)*

2. Optional Meta Pixel: copy `fe/.env.example` → `fe/.env` and add `VITE_META_PIXEL_ID`.

3. Install & run:
   ```bash
   npm install
   npm install --prefix fe
   npm run dev
   ```
   - React UI: `http://localhost:5173`
   - Express API: `http://localhost:3001`

---

## Production Deploy (Same as Z-Web — Render / Railway / etc.)

- **Build Command**: `npm run build`
- **Start Command**: `npm start`
- **Environment Variables**: `NODE_ENV=production`, `EMAIL_USER`, `EMAIL_APP_PASSWORD`, `EMAIL_TO` (and optional `EMAIL_BCC`, `VITE_META_PIXEL_ID`)
