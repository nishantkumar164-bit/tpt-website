# The Power of Tarot — React rebuild

A Vite + React recreation of the recovered production website, with an updated enquiry-only journey.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## WhatsApp enquiry

The contact number is configured in `src/data/content.js` as `919625803112`.
The enquiry form opens WhatsApp with a pre-filled message. It does not call the previous AWS booking API.

## Removed from this rebuild

- Booking amount and pricing display
- UPI QR image and payment section
- Payment confirmation and old AWS booking API integration

## Important

The `courses` route is a starter page pending restoration of the original course-page content. Review contact details, social links, SEO metadata, legal pages and all copy before production deployment.
