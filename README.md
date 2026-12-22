# Affordable Used Engines & Transmissions (Meta Ads React App)

Built following the `Z-Web` (`fe/` + `be/`) React + Express + MongoDB + Nodemailer architecture, with a modern **Clean Daylight** UI designed for Meta Ads lead generation.

- **Same MongoDB Database & Dropdown Forms as `Z-Web`** — `Year`, `Make`, cascading `Model`, `Part Needed`, and `Service Needed` load directly from MongoDB (`GET /api/years`, `/api/makes`, `/api/models/:make`, `/api/parts`, `/api/services`), and enquiries save to MongoDB + send via Gmail SMTP (`be/utils/nodemailer.js`).
- **NO login / NO admin panel**
- **NO Google Ads / GA4 / GTM** — replaced with a clean optional **Meta Pixel** hook (`VITE_META_PIXEL_ID`).

---

## Setup & Run Locally

1. Copy `.env.example` → `.env` at the project root and fill in your credentials (never commit `.env`!):
   ```env
   PORT=3001
   NODE_ENV=development
   MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/dbname
   EMAIL_USER=affordableautomotivellcc@gmail.com
   EMAIL_APP_PASSWORD=your_16_char_gmail_app_password
   EMAIL_TO=affordableautomotivellcc@gmail.com
   EMAIL_BCC=
   ```

2. Optional Meta Pixel: copy `fe/.env.example` → `fe/.env` and set `VITE_META_PIXEL_ID`.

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
- **Environment Variables**: `NODE_ENV=production`, `MONGO_URL`, `EMAIL_USER`, `EMAIL_APP_PASSWORD`, `EMAIL_TO` *(optional: `EMAIL_BCC`, `VITE_META_PIXEL_ID`)*.
