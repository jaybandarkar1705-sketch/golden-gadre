# Golden Gadre — Premium Financial Services Website Demo

A responsive React + Vite + Tailwind CSS + Framer Motion presentation demo built for **Golden Gadre** (`goldengadre.com`), focused on gold-related financial assistance, instant funding enquiries, and gold purchasing support.

> **Presentation Demo Notice:** Unverified company details (phone number, WhatsApp number, email, office address, and legal modal text) are clearly marked as editable placeholders and do not represent official claims, financial guarantees, or regulatory approvals.

## Structure

- **Frontend (`src/`)**:
  - `src/config/brandConfig.js`: Central file for updating contact placeholders, service copy, process steps, and FAQs.
  - `src/components/`: `Navbar`, `Hero`, `TrustSection`, `Services`, `HowItWorks`, `WhyChooseUs`, `CTASection`, `FAQ`, `Contact`, `Footer`, `BackToTop`, `BrandLogo`, `Reveal`.
- **Optional Enquiry API (`server/`)**:
  - `server/index.js` & `server/models/Enquiry.js`: Express + Mongoose endpoint (`POST /api/enquiries`) with `helmet`, `cors`, `express-rate-limit`, and server-side validation.
  - Runs gracefully in demo mode if `MONGODB_URI` is not configured.

## Running Locally

```bash
npm install
npm run dev
```

To also run the optional enquiry API server:

```bash
cp .env.example .env
# Optionally set MONGODB_URI in .env
npm run server
```
