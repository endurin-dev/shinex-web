/**
 * SHINEX PRICING DATA
 * ------------------------------------------------------------------
 * This is the ONLY file you need to edit to change prices, add a
 * service, or remove a line. The pricing page builds itself from it.
 *
 *  - Change a price:     edit min / max in the relevant helper, e.g. range(300, 380)
 *  - Add a line:         copy a line inside `items` and change the name + price
 *  - Add a new service:  copy a whole category object and give it a new `slug`
 *  - Hide a service:     delete it (or comment it out)
 */

export type Price = {
  min?: number;
  max?: number;
  /** show the word "From" before the amount */
  from?: boolean;
  /** text shown under the price, e.g. "per cleaner / hour" */
  unit?: string;
  /** show "Request a Quote" instead of a price */
  quote?: boolean;
};

export type PriceItem = {
  name: string;
  note?: string;
  price: Price;
};

export type Category = {
  slug: string;
  icon: string;
  image?: string;
  title: string;
  /** short label used on the tab */
  short: string;
  summary: string;
  /** "hourly" shows the per-cleaner badge, "fixed" shows the fixed-price badge */
  type: "hourly" | "fixed" | "mixed";
  items: PriceItem[];
  extras?: { title: string; items: PriceItem[] };
  /** ongoing contract options (weekly, fortnightly, monthly) */
  contracts?: { title: string; text: string; options: string[] };
  /** adds the "anything else you need?" box to the quote link */
  customExtras?: boolean;
  notes?: string[];
};

/* ---------- price helpers ---------- */

const HOUR = "per cleaner / hour";

const range = (min: number, max: number, unit?: string): Price => ({ min, max, unit });
const single = (min: number, unit?: string): Price => ({ min, unit });
const from = (min: number, unit?: string): Price => ({ min, from: true, unit });
const hourly = (min: number, max?: number): Price => ({ min, max, unit: HOUR });
const quote: Price = { quote: true };

export const money = (n: number) => `$${n.toLocaleString("en-AU")}`;

export function formatPrice(p: Price): string {
  if (p.quote) return "Request a Quote";
  const amount =
    p.max !== undefined ? `${money(p.min ?? 0)}–${money(p.max)}` : money(p.min ?? 0);
  return `${p.from ? "From " : ""}${amount}${p.unit ? ` ${p.unit}` : ""}`;
}

/* ---------- site-wide pricing text ---------- */

export const PRICING_DISCLAIMER =
  "All prices are indicative starting prices, not guaranteed final quotes. The final price depends on property size, condition, cleaning requirements and location.";

export const HOURLY_NOTICE =
  "Hourly prices are charged per cleaner, per hour.";

export const SLOGAN = "We don’t just clean, we make it shine.";

export const PRICE_FACTORS = [
  {
    icon: "🏠",
    title: "Property size",
    text: "Number of bedrooms, bathrooms and overall floor area.",
  },
  {
    icon: "🧽",
    title: "Condition",
    text: "How much build-up, grease or neglect there is to deal with.",
  },
  {
    icon: "📋",
    title: "Cleaning requirements",
    text: "Standard clean, deep clean, or extras like ovens, windows and carpets.",
  },
  {
    icon: "📍",
    title: "Location",
    text: "Where the property is in and around Perth, Western Australia.",
  },
];

export const PRICING_FAQS = [
  {
    q: "Are these the final prices?",
    a: "No. They are indicative starting prices to help you plan. Final pricing depends on property size, condition, cleaning requirements and location, so we confirm an exact quote before any work begins.",
  },
  {
    q: "What does “per cleaner, per hour” mean?",
    a: "Hourly services are charged for each cleaner for each hour they work. For example, two cleaners working for three hours is six cleaner-hours at the listed hourly rate.",
  },
  {
    q: "Is there a minimum booking?",
    a: "Residential house cleaning has a minimum booking of 2 hours. High pressure cleaning has a minimum call-out of $100–$120.",
  },
  {
    q: "How do I get an exact price for a fixed-price service?",
    a: "Use the “Request a Free Quote” button on any service. Tell us about your property and we will come back with a clear, no-obligation quote.",
  },
  {
    q: "Do you offer regular commercial and restaurant cleaning?",
    a: "Yes. We offer ongoing weekly, fortnightly and monthly contracts for offices and restaurants, with a customised quote to suit your premises and schedule.",
  },
  {
    q: "Where do you work?",
    a: "We service Perth and surrounding areas, including Fremantle, Mandurah, Rockingham, Cockburn, Cannington, Melville, South Perth, Victoria Park, Como, Joondalup, Wanneroo, Balcatta, Osborne Park, Subiaco, Perth CBD, Malaga, Bull Creek, Riverton, Willetton, Booragoon, Murdoch, Success and Butler. Contact us if you are unsure whether your suburb is covered.",
  },
];

/* ---------- service categories ---------- */

const PRICING_CATEGORIES: Category[] = [
  {
    slug: "end-of-lease-cleaning",
    icon: "🔑",
    title: "End of Lease Cleaning",
    short: "End of Lease",
    summary:
      "A thorough, agent-ready clean so you can hand back the keys with confidence. Fixed starting price ranges by property size.",
    type: "fixed",
    customExtras: true,
    items: [
      { name: "1 Bedroom, 1 Bathroom", price: range(300, 380) },
      { name: "2 Bedrooms, 1 Bathroom", price: range(400, 480) },
      { name: "3 Bedrooms, 1 Bathroom", price: range(480, 550) },
      { name: "3 Bedrooms, 2 Bathrooms", price: range(550, 650) },
      { name: "4 Bedrooms, 2 Bathrooms", price: range(650, 780) },
      { name: "4 Bedrooms, 3 Bathrooms", price: range(750, 900) },
      { name: "5+ Bedrooms", price: quote },
    ],
    extras: {
      title: "Optional extras",
      items: [
        { name: "Outside Windows", price: range(60, 140) },
        { name: "Blinds", price: range(5, 12, "each") },
        { name: "Carpet Steam Cleaning", price: from(40, "per room") },
      ],
    },
  },
  {
    slug: "commercial-office-cleaning",
    icon: "🏢",
    title: "Office Cleaning",
    short: "Office",
    summary:
      "Reliable cleaning that keeps your workplace spotless and presentable, one-off or on an ongoing schedule.",
    type: "hourly",
    items: [
      { name: "Standard Office Cleaning", price: hourly(44, 52) },
      { name: "After-hours Cleaning", price: hourly(44, 55) },
      { name: "Deep Commercial Cleaning", price: hourly(50, 60) },
      { name: "Specialised Cleaning", price: hourly(55, 70) },
    ],
    contracts: {
      title: "Ongoing cleaning contracts",
      text: "Keep your premises consistently clean with a regular schedule. Request a customised quote built around your space and hours.",
      options: ["Weekly", "Fortnightly", "Monthly"],
    },
  },
  {
    slug: "residential-house-cleaning",
    icon: "🏡",
    title: "House Cleaning",
    short: "House Cleaning",
    summary:
      "Friendly, dependable home cleaning, from regular maintenance to a full deep clean or a one-off refresh.",
    type: "hourly",
    items: [
      { name: "Regular House Cleaning", price: hourly(46) },
      { name: "Deep House Cleaning", price: hourly(52) },
      { name: "One-off Cleaning", price: hourly(44, 58) },
    ],
    notes: ["Minimum booking: 2 hours."],
  },
  {
    slug: "restaurant-food-area-cleaning",
    icon: "🍽️",
    title: "Restaurant & Food Area Cleaning",
    short: "Restaurant & Food",
    summary:
      "Hygienic, hard-working cleaning for dining rooms, commercial kitchens and food preparation areas.",
    type: "hourly",
    items: [
      { name: "Restaurant Cleaning", price: hourly(50, 55) },
      { name: "Commercial Kitchen Deep Cleaning", price: hourly(52, 70) },
      { name: "Grease and Floor Cleaning", price: hourly(58, 70) },
      { name: "Dining Area Cleaning", price: hourly(45, 55) },
      { name: "Kitchen Equipment Exterior Cleaning", price: hourly(46, 65) },
    ],
    contracts: {
      title: "Ongoing restaurant contracts",
      text: "Customised quotes are available for regular restaurant and food area cleaning. Tell us your trading hours and we will build a plan around them.",
      options: ["Daily", "Weekly", "Custom schedule"],
    },
  },
  {
    slug: "professional-window-cleaning",
    icon: "🪟",
    title: "Window Cleaning",
    short: "Window Cleaning",
    summary:
      "Streak-free glass for homes, shopfronts and commercial frontages, priced by property type.",
    type: "fixed",
    items: [
      { name: "Small Residential Property", price: range(100, 150) },
      { name: "3 Bedroom House", price: range(140, 200) },
      { name: "4 Bedroom House", price: range(180, 250) },
      { name: "Large Residential Property", price: from(250) },
      { name: "Small Shopfront", price: range(50, 90) },
      { name: "Commercial Glass Frontage", price: range(80, 180) },
      { name: "Large Commercial Properties", price: quote },
    ],
  },
  {
    slug: "high-pressure-cleaning",
    icon: "💦",
    title: "High Pressure Cleaning",
    short: "Pressure Cleaning",
    summary:
      "Blast away grime, moss and stains from driveways, patios, paths and building exteriors.",
    type: "mixed",
    items: [
      { name: "Small Driveway", price: range(100, 150) },
      { name: "Double Driveway", price: range(150, 220) },
      { name: "Large Driveway", price: range(220, 350) },
      { name: "Patio / Outdoor Area", price: range(100, 180) },
      { name: "Small Pathway", price: range(60, 100) },
      { name: "House Exterior", price: range(250, 500) },
      { name: "Commercial Concrete Cleaning", price: range(3, 6, "per m²") },
      { name: "Commercial Car Parks", price: quote },
    ],
    notes: ["Minimum call-out: $100–$120."],
  },
  {
    slug: "deep-specialised-cleaning",
    icon: "✨",
    title: "Spring / Deep Cleaning",
    short: "Deep Cleaning",
    summary:
      "Targeted deep cleans for the jobs that need extra time, equipment and attention to detail.",
    type: "mixed",
    items: [
      { name: "Spring / Deep Cleaning", price: hourly(48, 55) },
      { name: "Post-construction Cleaning", price: hourly(50, 65) },
      { name: "Move-in Cleaning", price: hourly(45, 60) },
      { name: "Airbnb Cleaning", price: hourly(45, 55) },
      { name: "Fridge Cleaning", price: range(40, 70) },
      { name: "Oven Cleaning", price: range(50, 90) },
      { name: "Bathroom Deep Cleaning", price: range(60, 100) },
      { name: "Tile & Grout Cleaning", price: range(5, 10, "per m²") },
    ],
  },
  {
    slug: "carpet-cleaning",
    icon: "🧶",
    title: "Carpet Cleaning",
    short: "Carpet",
    summary:
      "Steam and surface carpet cleaning to lift dirt, refresh fibres and improve the look and feel of your rooms.",
    type: "fixed",
    items: [
      { name: "One Room", price: from(40, "per room") },
      { name: "Multiple Rooms", price: quote },
      { name: "Stain Treatment", price: quote },
      { name: "End-of-lease Carpet Cleaning", price: quote },
    ],
  },
  {
    slug: "yard-maintenance",
    icon: "🌿",
    title: "Yard Maintenance",
    short: "Yard",
    summary:
      "Practical lawn and garden care, including mowing, trimming, sweeping and outdoor tidy-ups.",
    type: "mixed",
    items: [
      { name: "Lawn Mowing", price: quote },
      { name: "Lawn and Edge Trimming", price: quote },
      { name: "Garden and Outdoor Tidy-up", price: quote },
      { name: "Green Waste Removal", price: quote },
    ],
  },
  {
    slug: "ndis-cleaning",
    icon: "🤝",
    title: "NDIS Cleaning",
    short: "NDIS",
    summary:
      "Flexible, respectful home cleaning support with tailored plans for NDIS participants and their support arrangements.",
    type: "hourly",
    items: [
      { name: "Participant Home Cleaning", price: quote },
      { name: "Regular Home Support Cleaning", price: quote },
      { name: "Yard Maintenance Support", price: quote },
      { name: "Tailored Cleaning Plan", price: quote },
    ],
  },
  {
    slug: "real-estate-pre-sale-cleaning",
    icon: "🏠",
    title: "Real Estate / Pre-Sale Cleaning",
    short: "Pre-Sale",
    summary:
      "Detailed property preparation for inspections and sale, presenting key areas cleanly and neatly for prospective buyers.",
    type: "fixed",
    items: [
      { name: "Pre-sale Property Clean", price: quote },
      { name: "Vacant Property Clean", price: quote },
      { name: "Inspection Presentation Clean", price: quote },
    ],
  },
  {
    slug: "post-construction-cleaning",
    icon: "🏗️",
    title: "Post Construction / Builders Cleaning",
    short: "Post Construction",
    summary:
      "Post-renovation and construction cleaning to remove dust and debris and prepare the space for handover or use.",
    type: "hourly",
    items: [
      { name: "Post-construction Cleaning", price: hourly(50, 65) },
      { name: "Renovation Dust and Debris Cleaning", price: quote },
      { name: "Builders Handover Clean", price: quote },
    ],
  },
  {
    slug: "dva-cleaning",
    icon: "🎖️",
    title: "DVA Cleaning",
    short: "DVA",
    summary:
      "Supportive, reliable home cleaning arranged around eligible veterans and their approved care requirements.",
    type: "hourly",
    items: [
      { name: "DVA Home Cleaning", price: quote },
      { name: "Regular Supported Cleaning", price: quote },
      { name: "Tailored DVA Cleaning Plan", price: quote },
    ],
  },
  {
    slug: "apartment-cleaning",
    icon: "🏢",
    title: "Apartment Cleaning",
    short: "Apartment",
    summary:
      "Room-by-room apartment cleaning for occupied homes, vacant rentals and one-off refreshes.",
    type: "hourly",
    items: [
      { name: "Regular Apartment Cleaning", price: hourly(46) },
      { name: "One-off Apartment Cleaning", price: hourly(44, 58) },
      { name: "Apartment Deep Cleaning", price: hourly(52) },
    ],
  },
  {
    slug: "rehabilitation-cleaning",
    icon: "🩺",
    title: "Rehabilitation Cleaning",
    short: "Rehabilitation",
    summary:
      "Assistance with home cleaning during recovery or periods when occupants cannot safely manage routine tasks.",
    type: "hourly",
    items: [
      { name: "Recovery Home Cleaning", price: quote },
      { name: "Regular Rehabilitation Support", price: quote },
      { name: "Tailored Recovery Cleaning Plan", price: quote },
    ],
  },
  {
    slug: "deceased-estate-cleaning",
    icon: "🕊️",
    title: "Deceased Estate Cleaning",
    short: "Estate",
    summary:
      "Respectful property clearing and cleaning support for families managing a deceased estate.",
    type: "fixed",
    items: [
      { name: "Deceased Estate Clean", price: quote },
      { name: "Property Clearing and Cleaning", price: quote },
      { name: "Final Presentation Clean", price: quote },
    ],
  },
  {
    slug: "gutter-cleaning",
    icon: "🏠",
    title: "Gutter Cleaning",
    short: "Gutters",
    summary:
      "Removal of leaves and debris from accessible gutters to help maintain water flow and reduce blockages.",
    type: "fixed",
    items: [
      { name: "Residential Gutter Cleaning", price: quote },
      { name: "Multi-storey Gutter Cleaning", price: quote },
      { name: "Gutter and Downpipe Clearing", price: quote },
    ],
  },
  {
    slug: "rubbish-removal",
    icon: "🗑️",
    title: "Rubbish Removal",
    short: "Rubbish",
    summary:
      "Removal of unwanted household and light property waste to leave indoor or outdoor areas clear and tidy.",
    type: "fixed",
    items: [
      { name: "Household Rubbish Removal", price: quote },
      { name: "Green Waste Removal", price: quote },
      { name: "Property and Garage Clean-out", price: quote },
    ],
  },
  {
    slug: "biohazard-cleaning",
    icon: "⚠️",
    title: "Biohazard Cleaning",
    short: "Biohazard",
    summary:
      "Assessment-led cleaning and sanitising for contaminated areas, subject to scope and required specialist requirements.",
    type: "fixed",
    items: [
      { name: "Biohazard Site Assessment", price: quote },
      { name: "Contaminated Area Cleaning", price: quote },
      { name: "Sanitising and Restoration", price: quote },
    ],
  },
];

export const CATEGORIES: Category[] = PRICING_CATEGORIES.map((category) => ({
  ...category,
  image: category.image ?? "/images/services.webp",
}));