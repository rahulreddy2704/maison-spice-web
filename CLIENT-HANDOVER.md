# Maison Spice: client handover

Maison Spice is a concept landing page built by Smanv Info Tech. Every restaurant detail is illustrative until the owner replaces the placeholders below.

## 1. Placeholders to replace (`src/data/site.ts`)

The Vercel build runs `scripts/predeploy-check.mjs` first and **fails until these are real**.

| Field | Where | Current placeholder | Expected format | Example |
|---|---|---|---|---|
| WhatsApp number | `contact.whatsapp` | `'910000000000'` | Digits only, country code first, no `+` or spaces | `'919812345678'` |
| Phone | `contact.phone` | `'+91 90000 00000'` | Country code, then the number | `'+91 98123 45678'` |
| Email | `contact.email` | `'hello@maisonspice.example'` | A real mailbox on a real domain | `'hello@yourrestaurant.com'` |
| Address | `contact.address` | `['12, Example Avenue', 'Jubilee Hills, Hyderabad', 'Telangana, India']` | Three lines: street, area, state | `['Road No. 36', 'Jubilee Hills, Hyderabad', 'Telangana, India']` |
| Instagram | `contact.instagram` | `'#'` | Full profile URL | `'https://www.instagram.com/yourhandle'` |
| Canonical site URL | `siteUrl` (and `astro.config.mjs` `site`, and the `Sitemap:` line in `public/robots.txt`) | `'https://maison-spice.vercel.app'` | Live domain, no trailing slash | `'https://www.yourrestaurant.com'` |
| Map link | `contact.mapsUrl` | Google Maps search for Jubilee Hills | Any Google Maps link to the restaurant | `'https://maps.app.goo.gl/...'` |

The predeploy check currently flags the WhatsApp number, phone, email, Instagram and address. It also checks that `siteUrl`, `astro.config.mjs` and `robots.txt` agree. Canonical URL and map link are not flagged automatically, so check them by hand.

Other copy (menu items, prices, reviews, figures) is marked illustrative on the page. Replace it in `src/data/site.ts` if the restaurant supplies real content. Remove the "illustrative" labels only when that content is real and verified.

## 2. Deploy on Vercel

1. Push the repo to GitHub, then import it in Vercel. Framework: Astro (static output, no adapter).
2. Build command comes from `vercel.json`: `npm run predeploy && npm run build`. Output: `dist/`.
3. **The build fails until section 1 is complete.** This is intentional, so a placeholder never goes live.
4. Optional: set `PUBLIC_FORM_ENDPOINT` in Vercel to a form service that accepts JSON POST. Without it, reservations open a WhatsApp chat instead (see section 4).
5. Run `npm run build` and `npm test` locally before deploying.

## 3. Photo sources and licences

Every entry in `src/data/images.json` states its licence.

| File | Subject | Source | Licence | Credit shown? |
|---|---|---|---|---|
| hero-dining-room.jpg | Dining room (hero) | Unsplash (draft) | Unsplash licence | No (not required) |
| wide-plates.jpg | Plated Indian dishes | Unsplash (draft) | Unsplash licence | No |
| interior-main.jpg | Restaurant interior | Unsplash (draft) | Unsplash licence | No |
| interior-table.jpg | Table set for dinner | Unsplash (draft) | Unsplash licence | No |
| reserve-table.jpg | Wine glasses on a table | Unsplash (replaced) | Unsplash licence | No |
| dish-small-plates.jpg | Small plates and chutneys | Unsplash | Unsplash licence | No |
| dish-tandoor.jpg | Tandoor skewers | Unsplash | Unsplash licence | No |
| dish-mains.jpg | Curry in a copper bowl | Unsplash | Unsplash licence | No |
| dish-dessert.jpg | Gulab jamun in syrup | Wikimedia Commons, Yakshitha | **CC BY-SA 4.0** | **Yes, footer** ([file page](https://commons.wikimedia.org/wiki/File:Gulab_Jamun_as_a_Diwali_Sweet.jpg)) |
| dish-drinks.jpg | Mango lassi being poured | Unsplash, Shreevardhan Iyer | Unsplash licence | No |
| tasting-plate.jpg | Biryani for the table | Unsplash | Unsplash licence | No |
| private-dining.jpg | Restaurant table under a warm lamp | Unsplash, Roman | Unsplash licence | No |
| gallery-chef.jpg | Chef plating | Unsplash | Unsplash licence | No |
| gallery-spices.jpg | Whole spices | Unsplash | Unsplash licence | No |

Dessert photo: no suitable Unsplash photo was found after several searches. Replace it with an Unsplash photo of gulab jamun, kulfi or rasmalai (use its numeric ID in `images.json`, run `npm run images`) and the footer credit disappears automatically. Private-dining photo is a restaurant table, not a separate room. Swap it for a private room if one is available.

## 4. Decisions made

- **Tasting menu:** served **Thursday to Sunday, dinner only**. The copy and the reservation form use the same wording (`tasting.daysLabel`). Lunch disables the option.
- **Reservations:** the guest stepper is capped at 10. Above that, a "More than 10 guests? Ask about private dining" link is shown.
- **WhatsApp fallback:** when `PUBLIC_FORM_ENDPOINT` is not set, reservations open a pre-filled WhatsApp chat. Without an endpoint, the guest must send the message themselves.
- **Open now:** the badge is calculated in Asia/Kolkata time, not the visitor's time zone.
- **Food marks:** veg is a green square with a green dot; non-veg is a brown square with a brown triangle (FSSAI).

## 5. Lighthouse (mobile, `npm run preview`, Chrome headless)

| Category | Before | After | Target |
|---|---|---|---|
| Performance | 71 | 86 | ≥ 90 (not met) |
| Accessibility | 97 | 100 | 100 |
| Best Practices | 100 | 100 | ≥ 95 |
| SEO | 100 | 100 | 100 |

Performance is still below target. The largest-contentful-paint element is the hero text, at about 3.6 s in this test. Likely cause: layout and script work on a throttled CPU, possibly from the scroll reveals. Not yet confirmed. Next steps: profile on a real device, and consider a static hero without an entrance animation.

## 6. Dependencies

`npm audit` reports 4 moderate advisories, all in `css-what` through Astro's build tooling (`astro`, `svgo`, `css-select`, `css-what`). They run at build time only, and none of them ships to the visitor's browser. Fix when Astro publishes a release that bumps `css-what` to 8.1.0 or later. Do not run `npm audit fix --force`, which would downgrade Astro.
