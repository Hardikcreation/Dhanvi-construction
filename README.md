# Dhanvi Construction Website

A responsive, frontend-only React + Vite website for Dhanvi Construction (Bhopal, Madhya Pradesh).

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build and preview

```bash
npm run build
npm run preview
```

The deployable static site is generated in `dist/`. No lint script is configured in this project.

## WhatsApp enquiry

The contact form validates the visitor's name and 10-digit Indian mobile number, builds a pre-filled WhatsApp message containing all submitted details, and opens WhatsApp. The visitor reviews the message and presses **Send** in WhatsApp. Nothing is sent to a server; no backend or database is used.

WhatsApp destination: +91 99770 68913 (`919977068913`).

## Before publishing

1. Set the canonical URL and `og:image` in `index.html` to the live absolute domain URLs.
2. Replace the illustrative stock visuals (hero, About, project cards, video thumbnail) with verified Dhanvi Construction site photographs.
3. Confirm that the linked YouTube (`JD_Construction_videos`) and Facebook channels are officially associated with Dhanvi Construction.
4. Add an official business email if one becomes available.
5. Review all text, the phone number and external links.

## Tech

- React 18
- Vite
- Lucide React icons
- Plain CSS (no Tailwind setup required)
