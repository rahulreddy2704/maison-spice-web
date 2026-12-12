// schema.org Restaurant data, built from site.ts so the structured data never drifts from the page.
import { brand, contact, hours, menu } from '../data/site';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function restaurantJsonLd(siteUrl: string) {
  const openDays = DAY_NAMES.filter((_, dow) => !hours.closedDays.includes(dow));
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: brand.name,
    description: brand.seoDescription,
    url: siteUrl,
    servesCuisine: 'Indian',
    telephone: contact.phone,
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address[0],
      addressLocality: 'Jubilee Hills, Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    openingHoursSpecification: hours.services.map((s) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: openDays,
      opens: s.open,
      closes: s.close,
    })),
    hasMenu: {
      '@type': 'Menu',
      name: 'Maison Spice menu (illustrative)',
      hasMenuSection: menu.map((sec) => ({
        '@type': 'MenuSection',
        name: sec.title,
        hasMenuItem: sec.dishes.map((d) => ({
          '@type': 'MenuItem',
          name: d.name,
          description: d.description,
          suitableForDiet: d.veg ? 'https://schema.org/VegetarianDiet' : undefined,
          offers: { '@type': 'Offer', price: String(d.price), priceCurrency: 'INR' },
        })),
      })),
    },
    hasMap: contact.mapsUrl,
    sameAs: contact.instagram === '#' ? undefined : [contact.instagram],
  };
}
