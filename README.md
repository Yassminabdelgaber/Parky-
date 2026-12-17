# Parky — Owner Website

React + Vite website introducing Parky to garage owners. The site is bilingual (Arabic/English) and supports RTL/LTR layouts.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Main structure

- `src/App.jsx` — routes and shared page shell.
- `src/pages/Home/` — owner-facing homepage composition.
- `src/pages/Partner/` — partnership information and garage request form.
- `src/pages/GuardRequest/` — separate guard-account request page; the route is intentionally retained for the garage operations role.
- `src/components/` — reusable homepage sections and UI components.
- `src/i18n/` — Arabic and English copy and language context.
- `src/styles/` — global, layout and motion styles.
- `public/` — local images and visual assets.

## Important integration notes

- The partnership form is currently a frontend preview. It validates required fields and lets the user select a garage location, but it does **not** submit to a backend yet. The UI now states this clearly instead of showing a false success message.
- The dashboard preview contains sample figures and sample bookings only. Replace them with real API data when the owner backend is connected.
- App Store / Google Play destinations and the QR code are placeholders until official Parky release links are available. They are shown as non-clickable "coming soon" elements.
- The guard-account request page and route are preserved. The homepage is focused on owners; the guard request is linked as a secondary route in the footer.
- Confirm the phone number, address, business hours and email in the footer before publishing.
- Add official Parky social profile URLs when those accounts exist; generic platform homepages are intentionally not linked.

## Owner homepage flow

Hero → About Parky → Owner benefits → Owner dashboard preview → Owner onboarding steps → Partnership CTA → Driver app introduction.
