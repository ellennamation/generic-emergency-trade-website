# Redcrest Plumbing & Air

A portfolio sample: a complete website for an emergency plumbing and HVAC company in Lincoln, Nebraska. The company, its reviews, jobs, staff and contact details are fictional.

- **Two trades, one site.** A switch in the top bar moves between Plumbing (`/`) and HVAC (`/hvac/`), staying on the same page.
- **Built for calling.** Red buttons always call. Blue buttons always request a quote. On phones, both stay pinned to the bottom of the screen.
- **Pages:** home, emergency steps, services, commercial, gallery, reviews, about, contact, quote (with photo upload), financing, questions, a page for each of ten towns, privacy and 404.
- **The crane.** Its legs are the hot and cold pipes. They run through the page headers and into the Call and Quote buttons.

## Run it

```
npm install
npm run dev
npm run build
```

Every push to `main` publishes to https://ellennamation.github.io/generic-emergency-trade-website/ through `.github/workflows/pages.yml`.

To host under a sub-path, set `SITE_BASE`, for example `SITE_BASE=/generic-emergency-trade-website`.

## Rebrand it

| What | Where |
| --- | --- |
| Name, phone, address, hours, rating, licenses, warranties, financing examples | `src/data/site.ts` |
| Towns | `src/data/towns.ts` |
| Plumbing services, jobs, reviews, emergency steps, questions, commercial | `src/data/plumbing.ts` |
| HVAC services, jobs, reviews, emergency steps, questions, commercial | `src/data/hvac.ts` |
| Colors and type | top of `src/styles/global.css` |
| Photos | drop a `.webp` in `src/assets/photos`, add its alt text to `src/data/photos.ts`, and use its file name in the data |

## Before using it for a real business

- The forms validate but send nothing, and photos never leave the browser. Connect them at the marked line in `src/scripts/form.ts`.
- The Google reviews widget is a mock with invented reviews. Replace it with real ones.
- Remove the `noindex` tag in `src/layouts/Base.astro` and the sample notices.
- Replace the sample license numbers, warranty terms and financing examples. Have the lender approve the financing page.
- Have a licensed plumber and HVAC technician review the emergency steps.
- Swap the stock photos for the company's own trucks, crew and jobs.
- Write a real privacy page.

## Photo credits

All photos are from [Unsplash](https://unsplash.com/license), used under its free license.

| File | Photographer |
| --- | --- |
| `under-sink.webp` | [shaker_jpg](https://unsplash.com/@shaker_jpg) |
| `under-sink-tall.webp` | [shaker_jpg](https://unsplash.com/@shaker_jpg) |
| `under-sink-hands.webp` | [shaker_jpg](https://unsplash.com/@shaker_jpg) |
| `toilet.webp` | [shaker_jpg](https://unsplash.com/@shaker_jpg) |
| `water-heater.webp` | [gottapics](https://unsplash.com/@gottapics) |
| `copper-lath.webp` | [sparkledump](https://unsplash.com/@sparkledump) |
| `in-wall-pipes.webp` | [olek_bznv_photo](https://unsplash.com/@olek_bznv_photo) |
| `kitchen-faucet.webp` | [claybanks](https://unsplash.com/@claybanks) |
| `farm-sink.webp` | [claybanks](https://unsplash.com/@claybanks) |
| `tub.webp` | [jipy32](https://unsplash.com/@jipy32) |
| `spigot.webp` | [introspectivedsgn](https://unsplash.com/@introspectivedsgn) |
| `basement.webp` | [wolfie_website](https://unsplash.com/@wolfie_website) |
| `brick-pipes.webp` | [sigmund](https://unsplash.com/@sigmund) |
| `line-set.webp` | [jmuniz](https://unsplash.com/@jmuniz) |
| `outdoor-unit.webp` | [everettp](https://unsplash.com/@everettp) |
| `thermostat-63.webp` | [danlefeb](https://unsplash.com/@danlefeb) |
| `thermostat-round.webp` | [mojamsanii](https://unsplash.com/@mojamsanii) |
| `duct-attic.webp` | [ismaelnm](https://unsplash.com/@ismaelnm) |
| `duct-runs.webp` | [clemensvanlay](https://unsplash.com/@clemensvanlay) |
| `rooftop.webp` | [thisisengineering](https://unsplash.com/@thisisengineering) |
| `ceiling-lift.webp` | [valentinlacoste](https://unsplash.com/@valentinlacoste) |
| `thermometer.webp` | [sumekler](https://unsplash.com/@sumekler) |
| `snow-house.webp` | [pray4bokeh](https://unsplash.com/@pray4bokeh) |
| `crane.webp` | [iamthedave](https://unsplash.com/@iamthedave) |
| `cranes-corn.webp` | [cadop](https://unsplash.com/@cadop) |
| `silos.webp` | [davidirelandmagnetic](https://unsplash.com/@davidirelandmagnetic) |
| `harvest.webp` | [taylorsiebert](https://unsplash.com/@taylorsiebert) |
| `river-town.webp` | [taylorsiebert](https://unsplash.com/@taylorsiebert) |
| `capitol.webp` | [planner1963](https://unsplash.com/@planner1963) |
| `haymarket.webp` | [saveyourself](https://unsplash.com/@saveyourself) |
| `main-street.webp` | [brende](https://unsplash.com/@brende) |
| `farmhouse.webp` | [dperez59](https://unsplash.com/@dperez59) |
| `neighborhood.webp` | [wolfie_website](https://unsplash.com/@wolfie_website) |
| `van.webp` | [zacharykeimig](https://unsplash.com/@zacharykeimig) |
| `tools.webp` | [heyquilia](https://unsplash.com/@heyquilia) |
