export const RESTAURANT = {
  name: "Swojskie Smaki",
  established: "EST. 2011",
  tagline: "Polish Heritage, Refined",
  subheadline:
    "A modern ode to the Polish family table — heirloom recipes, exceptional ingredients, and a dining room built for unhurried evenings in Wrocław.",
  rating: 4.8,
  reviewCount: 321,
  phone: "+48 517 017 527",
  phoneHref: "tel:+48517017527",
  address: {
    line1: "Inżynierska 17A",
    line2: "53-224 Wrocław, Poland",
  },
  hours: "Daily, from 12:00 — Last seating 21:30",
  facebook: "https://facebook.com",
  mapsEmbedQuery: "Inżynierska 17A, 53-224 Wrocław, Poland",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=In%C5%BCynierska+17A%2C+53-224+Wroc%C5%82aw%2C+Poland",
};

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
};

export const SIGNATURE_DISHES: Dish[] = [
  {
    id: "schabowy-xxl",
    name: "Kotlet Schabowy",
    description:
      "Heritage-breed pork, hand-breaded and pan-finished in clarified butter, served with juniper-braised cabbage and pommes purée.",
    price: "89 zł",
    image:
      "https://images.unsplash.com/photo-1432139509613-5c4255815697?q=80&w=1800&auto=format&fit=crop",
  },
  {
    id: "pierogi-ruskie",
    name: "Pierogi Ruskie",
    description:
      "Hand-pleated dumplings of potato and twaróg cheese, brought to the table in brown butter and crisped shallot.",
    price: "62 zł",
    image:
      "https://images.unsplash.com/photo-1601314002957-dd34865d5fc7?q=80&w=1800&auto=format&fit=crop",
  },
  {
    id: "zurek",
    name: "Żurek",
    description:
      "Slow-soured rye broth, smoked kiełbasa, and a soft egg, finished tableside with marjoram oil.",
    price: "48 zł",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1800&auto=format&fit=crop",
  },
  {
    id: "golabki",
    name: "Gołąbki",
    description:
      "Cabbage rolls of slow-braised beef and barley, glazed in a tomato and caraway reduction.",
    price: "68 zł",
    image:
      "https://images.unsplash.com/photo-1623426307752-c3e09a6ccab4?q=80&w=1800&auto=format&fit=crop",
  },
];

export const PHILOSOPHY_POINTS = [
  {
    title: "Heritage Recipes",
    description:
      "Every dish traces back to a family kitchen — reworked with restraint, never reinvented for its own sake.",
  },
  {
    title: "Considered Sourcing",
    description:
      "Heritage-breed pork, stone-ground rye, and produce drawn from growers within the Dolnośląskie region.",
  },
  {
    title: "An Unhurried Table",
    description:
      "Service paced for conversation. No turning of tables, no clock on the wall.",
  },
];

export type Testimonial = {
  id: string;
  name: string;
  context: string;
  text: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Magdalena K.",
    context: "Wrocław",
    text: "A dining room that understands restraint. The pierogi alone are worth the reservation — and the service never once felt rushed.",
  },
  {
    id: "t2",
    name: "Tomasz W.",
    context: "Warszawa",
    text: "Polish cooking taken seriously, without losing what made it worth preserving. The żurek is the finest I have had outside a family kitchen.",
  },
  {
    id: "t3",
    name: "James R.",
    context: "London",
    text: "We returned three nights running. A rare thing — food this generous, served in a room this composed.",
  },
];

export type MenuCategory = {
  id: string;
  title: string;
  note?: string;
  items: { name: string; description?: string; price: string }[];
};

export const MENU: MenuCategory[] = [
  {
    id: "starters",
    title: "To Begin",
    items: [
      { name: "Żurek", description: "Soured rye, smoked kiełbasa, soft egg", price: "48 zł" },
      { name: "Chłodnik", description: "Chilled beet and buttermilk, dill, radish", price: "42 zł" },
      { name: "Śledź", description: "Baltic herring, apple, caramelised onion", price: "46 zł" },
    ],
  },
  {
    id: "mains",
    title: "Main Courses",
    items: [
      { name: "Kotlet Schabowy", description: "Pork cutlet, juniper cabbage, pommes purée", price: "89 zł" },
      { name: "Kaczka", description: "Roast duck leg, plum, red cabbage", price: "112 zł" },
      { name: "Gołąbki", description: "Braised beef and barley, tomato, caraway", price: "68 zł" },
      { name: "Pstrąg", description: "River trout, brown butter, almond", price: "98 zł" },
    ],
  },
  {
    id: "pierogi",
    title: "Pierogi",
    note: "Hand-pleated daily",
    items: [
      { name: "Ruskie", description: "Potato, twaróg, brown butter", price: "62 zł" },
      { name: "Z Mięsem", description: "Braised veal and onion", price: "66 zł" },
      { name: "Ze Szpinakiem", description: "Spinach, ricotta, nutmeg", price: "62 zł" },
    ],
  },
  {
    id: "desserts",
    title: "To Finish",
    items: [
      { name: "Sernik", description: "Baked twaróg cheesecake, vanilla", price: "38 zł" },
      { name: "Naleśniki", description: "Crepes, sour cherry, mascarpone", price: "36 zł" },
      { name: "Szarlotka", description: "Warm apple tart, cinnamon ice", price: "38 zł" },
    ],
  },
];

export const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1432139509613-5c4255815697?q=80&w=1600&auto=format&fit=crop",
    caption: "Kotlet Schabowy, finished tableside",
  },
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop",
    caption: "The dining room, evening service",
  },
  {
    src: "https://images.unsplash.com/photo-1601314002957-dd34865d5fc7?q=80&w=1600&auto=format&fit=crop",
    caption: "Pierogi Ruskie, hand-pleated",
  },
  {
    src: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1600&auto=format&fit=crop",
    caption: "The pass, before doors open",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop",
    caption: "Wine, by the glass and bottle",
  },
  {
    src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1600&auto=format&fit=crop",
    caption: "Inżynierska 17A, after dark",
  },
];

export const NAV_LINKS = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservations", href: "#reservation" },
  { label: "Visit", href: "#visit" },
];
