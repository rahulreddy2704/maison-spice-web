// All page content. EVERYTHING is illustrative concept content for a fictional restaurant.
// Keep "illustrative" labels on prices and reviews. No awards, ratings or press claims.

// Canonical address of the live site. Used for canonical links, Open Graph, the sitemap and JSON-LD.
// Must match astro.config.mjs (site) and public/robots.txt: scripts/predeploy-check.mjs fails if they differ.
export const siteUrl = 'https://maison-spice.vercel.app';

export const brand = {
  name: 'Maison Spice',
  monogram: 'MS',
  tagline: 'Contemporary Indian dining',
  seoTitle: 'Maison Spice | Contemporary Indian dining in Jubilee Hills, Hyderabad',
  seoDescription: 'Regional Indian recipes, reimagined with seasonal ingredients. Tasting menu, private dining and reservations. A concept restaurant website by Smanv Info Tech.',
  conceptNote: 'Concept website by Smanv Info Tech. Restaurant, menu, prices and reviews are illustrative.',
  conceptBadge: 'Concept site · all details illustrative',
  agency: { name: 'Smanv Info Tech Private Limited', url: 'https://smanvit.com' },
};

// ALL contact details live here. scripts/predeploy-check.mjs fails the build while any value is still a placeholder.
export const contact = {
  whatsapp: '910000000000', // digits only, country code first, e.g. 919812345678
  phone: '+91 90000 00000',
  email: 'hello@maisonspice.example',
  address: ['12, Example Avenue', 'Jubilee Hills, Hyderabad', 'Telangana, India'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jubilee+Hills+Hyderabad',
  instagram: '#',
};

// Optional form backend (PUBLIC_FORM_ENDPOINT). When empty, reservations open WhatsApp instead.
export const formEndpoint: string = import.meta.env.PUBLIC_FORM_ENDPOINT || '';

// 24h times, Asia/Kolkata. Open daily.
export const hours = {
  timezone: 'Asia/Kolkata',
  services: [
    { name: 'Lunch', open: '12:00', close: '15:30' },
    { name: 'Dinner', open: '19:00', close: '23:00' },
  ],
  closedDays: [] as number[], // 0 = Sunday
  label: 'Open daily · Lunch 12–3:30 PM · Dinner 7–11 PM',
};

export const nav = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Tasting', href: '#tasting' },
  { label: 'Private dining', href: '#private' },
  { label: 'Find us', href: '#visit' },
];

export const hero = {
  eyebrow: 'Rooted in India. Made for the world.',
  title: ['Tradition,', 'with a twist.'],
  body: 'Regional recipes, seasonal ingredients and fire-kissed cooking, served with warmth and a little sense of occasion.',
  primaryCta: { label: 'Reserve a table', href: '#reserve' },
  secondaryCta: { label: 'See the menu', href: '#menu' },
};

// Section eyebrows (number • label) and headline lines. Components read these, never hard-code copy.
export const sections = {
  story: { n: '001', label: 'Our story' },
  menu: { n: '002', label: 'The menu', title: ['Plates made to', 'be shared.'] },
  tasting: { n: '003', label: 'Tasting menu' },
  room: { n: '004', label: 'The room' },
  private: { n: '005', label: 'Private dining' },
  gallery: { n: '006', label: 'From the kitchen', title: ['A look inside', 'the kitchen.'] },
  reviews: { n: '007', label: 'Guest notes', title: ['Words from', 'our guests.'], caption: 'Illustrative guest reviews' },
  reserve: { n: '008', label: 'Reserve', title: ['Reserve', 'your table.'] },
  visit: { n: '009', label: 'Find us', title: ['Find us in', 'Jubilee Hills.'] },
  faq: { n: '010', label: 'Good to know', title: ['Questions,', 'answered.'] },
} as const;

// Interface labels shared by components.
export const ui = {
  statsNote: 'Figures are illustrative.',
  vegOnly: 'Veg only',
  tabsLabel: 'Menu sections',
  chefsPick: "Chef's pick",
  vegLabel: 'Vegetarian',
  nonVegLabel: 'Non-vegetarian',
  noVeg: 'No vegetarian dishes in this section.',
  menuFoot: 'Prices are illustrative and exclude taxes.',
  spiceLevel: (n: number) => `Spice level ${n} of 3`,
  enquire: 'Enquire about an event',
  moreGuests: 'More than 10 guests? Ask about private dining',
  tastingCta: 'Reserve the tasting menu',
  perPerson: 'per person · illustrative',
  formSubmit: 'Request this table',
  formNote: 'Requests are confirmed by our team. Nothing is booked until we reply.',
  formInvalid: 'Please check the highlighted fields.',
  formFailed: 'We could not send your request. Please message us on WhatsApp instead.',
  guestsMinus: 'Fewer guests',
  guestsPlus: 'More guests',
  formSent: 'Thank you. We have your request.',
  waTitle: 'Almost there.',
  formWhatsApp:'Opening WhatsApp with your request. If nothing opens, tap the link below.',
  openWhatsApp: 'Open WhatsApp',
  dateLabel: 'Date',
  serviceLabel: 'Service',
  timeLabel: 'Time',
  guestsLabel: 'Guests',
  occasionLabel: 'Occasion',
  nameLabel: 'Name',
  phoneLabel: 'Mobile number',
  dietaryLabel: 'Dietary notes (optional)',
  tastingLabel: 'Add the tasting menu',
  addressLabel: 'Address',
  callLabel: 'Call',
  emailLabel: 'Email',
  hoursLabel: 'Hours',
  directions: 'Get directions',
  instagramLabel: 'Instagram',
  whatsappLabel: 'WhatsApp',
  exploreLabel: 'Explore',
  contactLabel: 'Contact',
  madeBy: 'Website by',
  photoCredits: 'Photo credits',
  notFoundTitle: 'We could not find that table.',
  notFoundBody: 'The link may be old, or the page may have moved. Head back to the table.',
  notFoundCta: 'Back to the homepage',
  galleryPrev: 'Previous photo',
  galleryNext: 'Next photo',
  galleryClose: 'Close',
  reviewPrev: 'Previous review',
  reviewNext: 'Next review',
} as const;

export const statement =
  'We honour the recipes, rituals and regional ingredients that make Indian food extraordinary, then give them room to surprise you. Every plate is a meeting of memory and imagination.';

export const stats = [
  { value: 14, suffix: '', label: 'Regions on the menu' },
  { value: 32, suffix: '', label: 'Spices ground in-house' },
  { value: 7, suffix: '', label: 'Courses in the tasting menu' },
]; // illustrative

export interface Dish { name: string; description: string; price: number; veg: boolean; spice: 0 | 1 | 2 | 3; chefsPick?: boolean; }
export interface MenuSection { key: string; title: string; note: string; image: string; dishes: Dish[]; }

export const menu: MenuSection[] = [
  { key: 'small', title: 'Small plates', note: 'Made for sharing', image: 'dish-small-plates.jpg', dishes: [
    { name: 'Dahi puri, beetroot & mint', description: 'Crisp shells, hung curd, beetroot gel, mint chutney', price: 380, veg: true, spice: 1 },
    { name: 'Hyderabadi lukhmi', description: 'Flaky minced-mutton pastries, green chilli relish', price: 520, veg: false, spice: 2, chefsPick: true },
    { name: 'Kurkuri bhindi', description: 'Crisp okra, chaat masala, lime', price: 360, veg: true, spice: 1 },
    { name: 'Prawn koliwada', description: 'Mumbai-style fried prawns, kokum aioli', price: 640, veg: false, spice: 2 },
  ]},
  { key: 'tandoor', title: 'From the tandoor', note: 'Kissed by fire', image: 'dish-tandoor.jpg', dishes: [
    { name: 'Smoked paneer tikka', description: 'Hung-curd marinade, charred peppers, mint', price: 560, veg: true, spice: 1 },
    { name: 'Malai broccoli', description: 'Cream cheese, cardamom, toasted almond', price: 480, veg: true, spice: 0 },
    { name: 'Tandoori chicken, our way', description: 'Overnight marinade, smoked butter', price: 720, veg: false, spice: 2, chefsPick: true },
    { name: 'Lamb seekh', description: 'Hand-minced lamb, onion salad, roomali roti', price: 780, veg: false, spice: 2 },
  ]},
  { key: 'mains', title: 'Signature mains', note: 'Slow-cooked and fragrant', image: 'dish-mains.jpg', dishes: [
    { name: 'Dum ki biryani', description: 'Hyderabadi kacchi biryani, mirchi ka salan, raita', price: 890, veg: false, spice: 2, chefsPick: true },
    { name: 'Subz dum biryani', description: 'Seasonal vegetables, saffron, fried onions', price: 690, veg: true, spice: 1 },
    { name: 'Butter chicken', description: 'Tandoor-roasted chicken, tomato-fenugreek makhani', price: 780, veg: false, spice: 1 },
    { name: 'Dal Maison', description: 'Black lentils slow-cooked overnight', price: 520, veg: true, spice: 0 },
    { name: 'Chettinad prawn curry', description: 'Roasted spices, coconut, curry leaf', price: 920, veg: false, spice: 3 },
  ]},
  { key: 'sweet', title: 'Something sweet', note: 'Classics with a Maison touch', image: 'dish-dessert.jpg', dishes: [
    { name: 'Double ka meetha', description: 'Hyderabadi bread pudding, saffron rabri', price: 380, veg: true, spice: 0, chefsPick: true },
    { name: 'Gulab jamun, warm', description: 'Rose syrup, pistachio, vanilla cream', price: 340, veg: true, spice: 0 },
    { name: 'Filter-coffee kulfi', description: 'South Indian coffee, condensed milk', price: 360, veg: true, spice: 0 },
  ]},
  { key: 'drinks', title: 'Coolers', note: 'Non-alcoholic', image: 'dish-drinks.jpg', dishes: [
    { name: 'Kokum & ginger fizz', description: 'Kokum, ginger, soda, black salt', price: 260, veg: true, spice: 0 },
    { name: 'Smoked mango lassi', description: 'Alphonso, yoghurt, cardamom', price: 280, veg: true, spice: 0 },
    { name: 'Masala chai', description: 'Brewed to order', price: 180, veg: true, spice: 0 },
  ]},
];
export const menuNote = 'Sample menu for this concept site. Prices are illustrative and exclude taxes. Please tell us about allergies when you book.';

export const tasting = {
  eyebrow: 'The tasting menu',
  title: ['Seven courses.', 'One journey across India.'],
  body: 'A chef-led journey from the coasts to the hills, changing with the seasons. Served Thursday to Sunday, dinner only.',
  courses: ['Amuse: dahi puri', 'Coastal: prawn koliwada', 'Fire: tandoori course', 'Palate cleanser: kokum granita', 'Main: dum ki biryani', 'Pre-dessert: filter-coffee kulfi', 'Dessert: double ka meetha'],
  prices: [ { label: 'Vegetarian', price: 2800, veg: true }, { label: 'Non-vegetarian', price: 3200, veg: false } ], // illustrative, per person
  image: 'tasting-plate.jpg',
  days: [0, 4, 5, 6], // 0 = Sunday. Thursday to Sunday only, dinner service only.
  daysLabel: 'Thursday to Sunday, dinner only',
};

export const experience = {
  title: ['Come for the food.', 'Stay for the feeling.'],
  body: 'Intimate dinners, family celebrations or an unhurried evening with friends: the room is designed to make every gathering feel special.',
  images: ['interior-main.jpg', 'interior-table.jpg'],
};

export const privateDining = {
  title: ['Private dining', '& celebrations'],
  body: 'A private room for up to 24 guests (illustrative), with set menus planned with you for birthdays, anniversaries and business dinners.',
  points: ['Private room for 10–24 guests', 'Set menus from ₹2,400 per person (illustrative)', 'Decor and cake on request'],
  image: 'private-dining.jpg',
  enquiryText: 'Hello Maison Spice, I would like to enquire about a private dining event. Preferred date, number of guests and occasion: ',
};

export const gallery = ['gallery-chef.jpg', 'wide-plates.jpg', 'gallery-spices.jpg'];

export const reviews = [
  { quote: 'The biryani tasted like Sunday lunch at my grandmother’s, only somehow better.', name: 'Illustrative guest', role: 'Dinner guest' },
  { quote: 'We booked the private room for my parents’ anniversary and the team thought of everything.', name: 'Illustrative guest', role: 'Private dining' },
  { quote: 'The tasting menu is a proper journey. The kokum granita is a revelation.', name: 'Illustrative guest', role: 'Tasting menu' },
]; // illustrative, not real reviews

export const faqs = [
  { q: 'Do you take walk-ins?', a: 'Yes, when tables are free. We recommend booking for dinner on weekends.' },
  { q: 'Can you cater for allergies?', a: 'Yes. Tell us when you book and our team will guide you through the menu.' },
  { q: 'Is there a dress code?', a: 'Smart casual. Come comfortable.' },
  { q: 'Is there parking?', a: 'Valet parking is available at dinner (illustrative).' },
  { q: 'Can I book for a large group?', a: 'Up to 10 guests can book online. For larger groups, ask about private dining.' },
];

export const reservation = {
  times: { Lunch: ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30'], Dinner: ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'] },
  maxGuests: 10,
  occasions: ['None', 'Birthday', 'Anniversary', 'Date night', 'Business', 'Other'],
};
