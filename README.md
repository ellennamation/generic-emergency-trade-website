# Redcrest Plumbing & Air

A portfolio sample: a complete website for an emergency plumbing and HVAC company in Lincoln, Nebraska. The company, its reviews, jobs, staff and contact details are fictional.

- **Two trades, one site.** A switch in the top bar moves between Plumbing (`/`) and HVAC (`/hvac/`), staying on the same page.
- **Built for calling.** Red buttons always call. Blue buttons always request a quote. On phones, both stay pinned to the bottom of the screen.
- **Pages:** home, services, gallery, reviews, about, contact, quote, privacy and 404.

## Run it

```
npm install
npm run dev
npm run build
```

To host under a sub-path, set `SITE_BASE`, for example `SITE_BASE=/generic-emergency-trade-website`.

## Rebrand it

| What | Where |
| --- | --- |
| Name, phone, address, hours, rating, towns | `src/data/site.ts` |
| Plumbing services, jobs, reviews, wording | `src/data/plumbing.ts` |
| HVAC services, jobs, reviews, wording | `src/data/hvac.ts` |
| Colors and type | top of `src/styles/global.css` |
| Real photos | add a `photo` path to a job in the trade file |

## Before using it for a real business

- The forms validate but send nothing. Connect them at the marked line in `src/scripts/form.ts`.
- The Google reviews widget is a mock with invented reviews. Replace it with real ones.
- Remove the `noindex` tag in `src/layouts/Base.astro` and the sample notices.
- Write a real privacy page.
