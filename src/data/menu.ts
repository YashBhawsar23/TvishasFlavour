/**
 * Tvisha's Flavour - Official Cake Menu
 * Source: Bakery menu flyer, April 2026
 *
 * IMPORTANT:
 * Preserve the prices and product names as extracted.
 * Confirm pricing with the bakery before publishing.
 */

export type CakePrice =
  | number
  | {
      min: number;
      max: number;
    };

export interface MenuFlavourItem {
  id: string;
  name: string;
  isNew?: boolean;
}

export interface CakePriceGroup {
  id: string;
  title: string | null;
  onePound: CakePrice;
  twoPound: CakePrice;
  products: MenuFlavourItem[];
}

export const bakeryDetails = {
  name: "Tvisha's Flavour",
  tagline: "Baked with Love, Made for Your Moments.",
  contactPerson: "Mrs. Kiran Bhagwat Bhawsar",
  address: "Gouridham Colony, Khargone",
  phoneNumbers: ["9893731957", "7694087878"],
  whatsappNumber: "919893731957",
  currency: "INR",
  currencySymbol: "₹",
  menuDate: "April 2026",
} as const;

export const cakePriceGroups: CakePriceGroup[] = [
  {
    id: "regular",
    title: "Regular",
    onePound: 350,
    twoPound: 550,
    products: [
      { id: "pineapple", name: "Pineapple" },
      { id: "vanilla", name: "Vanilla" },
      { id: "red-rose", name: "Red Rose" },
      { id: "strawberry", name: "Strawberry" },
    ],
  },
  {
    id: "special",
    title: "Special",
    onePound: 400,
    twoPound: 600,
    products: [
      { id: "kesar-pineapple", name: "Kesar Pineapple" },
      { id: "gulab-gulkand", name: "Gulab Gulkand" },
      { id: "kesar-pista", name: "Kesar Pista" },
      { id: "black-forest", name: "Black Forest" },
      { id: "white-forest", name: "White Forest" },
      { id: "paan", name: "Paan" },
      { id: "american-ice-cream", name: "American Ice Cream" },
      { id: "caramel", name: "Caramel" },
      { id: "ice-cream-kulfi", name: "Ice Cream & Kulfi Flavour" },
      { id: "choco-vanilla-strawberry", name: "Choco Vanilla/Strawberry" },
      { id: "butterscotch", name: "Butterscotch" },
      { id: "cranberry", name: "Cranberry", isNew: true },
    ],
  },
  {
    id: "tvishas-special",
    title: "Tvisha's Special",
    onePound: 450,
    twoPound: 650,
    products: [
      { id: "rose-rabadi", name: "Rose Rabadi" },
      { id: "thandai-rabadi", name: "Thandai Rabadi" },
      { id: "paan-rabadi", name: "Paan Rabadi" },
      { id: "rabadi-rasgulla", name: "Rabadi Rasgulla" },
      { id: "rose-rabadi-rasgulla", name: "Rose Rabadi Rasgulla" },
      { id: "red-velvet", name: "Red Velvet" },
      { id: "full-chocolate", name: "Full Chocolate" },
      { id: "choco-strawberry", name: "Choco Strawberry" },
      { id: "paan-chocolate", name: "Paan Chocolate" },
    ],
  },
  {
    id: "flavour-selection-420",
    title: null,
    onePound: 420,
    twoPound: 620,
    products: [
      { id: "cassata", name: "Cassata" },
      { id: "mango-kesar", name: "Mango Kesar" },
      { id: "mango-rose", name: "Mango Rose" },
      { id: "mango-coconut", name: "Mango Coconut" },
    ],
  },
  {
    id: "flavour-selection-480",
    title: null,
    onePound: 480,
    twoPound: 680,
    products: [
      { id: "thandai-rabadi-rasgulla", name: "Thandai Rabadi Rasgulla" },
      { id: "choco-berry-bliss", name: "Choco Berry Bliss" },
      { id: "chocolate-oreo", name: "Chocolate Oreo" },
      { id: "cheesy-berry-bliss", name: "Cheesy Berry Bliss" },
      { id: "choco-carmel", name: "Choco Carmel" },
    ],
  },
  {
    id: "mango-rabadi-rasgulla",
    title: null,
    onePound: 500,
    twoPound: 700,
    products: [{ id: "mango-rabadi-rasgulla", name: "Mango Rabadi Rasgulla" }],
  },
  {
    id: "fresh-fruit-rasmalai",
    title: null,
    onePound: { min: 500, max: 550 },
    twoPound: { min: 700, max: 750 },
    products: [
      { id: "fresh-fruit", name: "Fresh Fruit" },
      { id: "rasmalai", name: "Rasmalai" },
    ],
  },
  {
    id: "lotus-biscoff",
    title: null,
    onePound: 600,
    twoPound: 800,
    products: [{ id: "lotus-biscoff", name: "Lotus Biscoff" }],
  },
];

export const customizationPolicy = {
  additionalChargesApply: true,
  applicableTo: [
    "Heart shape",
    "Customisation",
    "Toys",
    "Photo print",
    "Chocolate decoration",
    "Doll",
    "Other changes",
  ],
  message:
    "Additional charges will apply for heart-shaped cakes, " +
    "customisation, toys, photo prints, chocolate decorations, " +
    "dolls and other requested changes.",
};

/**
 * Formats a CakePrice value (fixed or min-max range) in INR.
 */
export function formatCakePrice(price: CakePrice): string {
  const sym = bakeryDetails.currencySymbol;
  if (typeof price === "number") {
    return `${sym}${price}`;
  }
  return `${sym}${price.min} – ${sym}${price.max}`;
}

/**
 * Finds the pricing group for a given flavour name, if present in the official menu.
 */
export function findMenuGroupByFlavour(
  flavourName: string
): CakePriceGroup | undefined {
  const normalized = flavourName.trim().toLowerCase();
  return cakePriceGroups.find((group) =>
    group.products.some((item) => item.name.toLowerCase() === normalized)
  );
}
