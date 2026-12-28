# Pickle Addict

Responsive static React + Vite website with Tailwind CSS and Motion. Four main navigation sections: Events, Coaching, Partners, and About. The logo links home; Contact remains a separate action.

- Events: `/events`, `/events/nights`, `/events/atp`, `/events/photos`.
- Coaching and Partners: `/coaching`, `/partners`.
- About: `/about`, `/about/stories`, `/about/vault`.
- Home and enquiries: `/`, `/contact`.

Legacy `/atp`, `/stories`, and `/vault` links redirect to their nested destinations, preserving query parameters and hashes. Event Photos includes the event collection with filters for PickleAddict Nights, tournament photos, community, and behind-the-scenes moments; the full archive remains available under About.

The mobile homepage focuses on the After Hours identity, community statistics, and the next night. Detailed introductions, feature grids, and repeated promotional content no longer extend the landing page. The homepage also uses a compact footer and CTA.

The site follows the Pickle Addict flow: community home, tournaments, ATP Service Points, coaching and Playmakers Academy, brands and partners, a filterable photo vault, founder journey, and stories. A shared Play / Compete / Train / Partner CTA appears on every page. Enquiry links preselect the appropriate contact subject; they do not create a booking or registration.

`src/data/flow.js` contains pathways, partner names, coaching programs, founder stages, gallery categories, and enquiry subjects. Event schedules, registration links, results, ATP details, founder biography, and stories await real content and display explicit empty states. The Partners page uses seven official/supplied logos in a continuously moving strip with a pause control and a static, scrollable layout for keyboard and reduced-motion users. The two community statistics are supplied by the owner.

## Run

```sh
npm install
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

Deploy `dist/` to any static host. Configure an SPA fallback so `/about` and `/contact` serve `index.html` on direct requests. `public/_redirects` supplies this for Netlify-compatible hosting. For subdirectory hosting, configure Vite's `base` and BrowserRouter's `basename` together.

## Replace demo content

- `src/data/content.js`: centralized image paths, contact details, features, values, statistics, and timeline.
- `images/`: existing source photos and the supplied `logo_main.PNG`.
- `images/events/manifest.json`: the 62 supplied Drive photographs, source IDs, original filenames, captions, and categories.
- `public/images/events/`: locally hosted WebP images at 640, 1280, and 1920px.
- `src/data/eventPhotos.js`: selected highlights for Events and PickleAddict Nights.
- `src/pages/`: page-specific editorial text.
- `src/styles.css`: design tokens and responsive styling.

Run `npm run images:optimize` after replacing source JPEGs or PNGs to generate 640, 1280, and 1920px WebP copies in `public/images/`. The originals are preserved. Update the image mapping when filenames change. Responsive image sources let the browser choose the appropriate resolution.

Fonts are bundled locally. Non-hero images lazy-load. The contact form validates required fields and opens WhatsApp at +91 70219 82781 with a formatted enquiry (subject, name, email, optional phone, and message). Visitors review the draft and tap Send in WhatsApp. The site keeps form values available and provides a link to reopen the draft. Email and court location remain placeholders; community statistics and partner names come from the supplied brief. Social entries are labeled placeholders until real destinations are available.

Shared animation timing lives in `src/data/motion.js`: short staggered text entrances, 18px section reveals, and page fades use one easing curve. `src/refinements.css` adds consistent image and link hover treatments. Reduced-motion mode disables nonessential movement and delays and uses static counters. Navigation includes keyboard focus states, an Escape-dismissable mobile menu with focus wrapping, and a skip link.

## Quality checks

`npm test` runs browser checks using installed Google Chrome (or install it with `npx playwright install chrome`). Tests cover all routes at five viewport widths, image loading, overflow, mobile navigation, contact validation, reduced motion, and axe accessibility checks. `npm run format` formats the source.

## Event photography

The supplied Drive collection is PickleAddict Night imagery, identified by the banners in the photographs. All 62 supplied photos remain in the Vault. Event Photos shows only landscape photos, excluding the 17 portrait shots. Selected event photos appear on Home, Events, and Nights; Coaching uses the supplied Tejas portrait. ATP stays unpublished until identified ATP imagery is supplied. The supplied logo appears in the shared header and footer and is used to generate browser and Apple touch icons.

The original Drive files are preserved remotely. To regenerate event WebPs, download originals in manifest order into a local directory named `00.jpeg` through `61.jpeg`, then run:

```sh
npm run images:optimize -- --events-source /path/to/originals
```

The default optimization command regenerates local source photos and the logo without requiring event originals. WebP conversion removes embedded camera metadata; responsive sources and lazy loading limit download size.

## Page intro

Initial page loads display a short animated pickleball rally between two players. The site renders underneath the overlay, then becomes interactive when it closes. Internal navigation does not replay the intro. Change `PAGE_LOADER_DURATION` in `src/components/PageLoader.jsx` to adjust the duration. The progress bar uses the same value. Reduced-motion users see a static scene.

## Partner logos

Supplied logos: Zyrex (from `images/Z logo_All logos.pdf`), Traction (`images/logo.jpeg`), LITA7 (`images/lita.jpeg`), Playmakers Academy (`images/pick-makers.jpeg`), and Total Sports & Fitness (`images/totlal.jpeg`). Optimized files are in `public/images/partners/`. Regenerate them with `node scripts/optimize-partners.mjs` (requires Poppler's `pdftoppm`). The carousel pauses for hover, keyboard focus, hidden tabs, and reduced-motion settings.

## December 28 content review

Home uses “Find your game” and event photo 57. Events shows only its curated gallery; ATP content is unchanged. Coaching has four programme cards and a two-photo slider. The header/footer use a genuine transparent crop of the original emblem (`public/images/logo-mark.webp`). Community Stories includes clearly labelled draft testimonials and story copy awaiting validation. Contact links to the supplied Proplay Sports Arena Google Maps location, omits hours, and the footer links to the supplied Instagram account.

`src/data/eventPhotos.js` assigns each event photo to exactly one page or gallery. Photos 03 and 06 are excluded. Featured images are reserved from both archive galleries; the event archive holds 21 landscape photos, while the community Vault holds a separate 25-image collection. Original files are retained.

Regenerate new assets with `node scripts/prepare-review-assets.mjs`. Official Traction and Fast&Up source URLs are recorded in `images/partners/sources.json`. Partner names, links, and image dimensions live in `src/data/flow.js`. Draft story/testimonial wording lives in `src/data/testimonials.js`.
