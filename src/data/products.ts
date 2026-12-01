import type { Product } from "@/types/bakery";

/**
 * Editable Product Catalog for Tvisha's Flavour.
 *
 * Showcase creations below feature real cakes shared on @tvishasflavour's
 * Instagram profile. Flavours, sizes, and optional starting prices can be
 * tailored here at any time without modifying UI components.
 *
 * Pricing guideline: Leave `startingPrice` undefined when pricing varies or is
 * shared on enquiry. Only add a number when you have confirmed pricing in INR (₹).
 */
export const products: Product[] = [
  {
    id: "red-rose-wreath-cake",
    name: "Crimson Rose Wreath Celebration Cake",
    description:
      "Textured cream round cake crowned with a lush wreath of fresh red roses, baby's breath, and satin ribbon accents.",
    image: "/images/instagram/crimson-rose-wreath-cake.jpg",
    imageAlt:
      "Crimson Rose Wreath Celebration Cake with fresh red roses and ribbons by Tvisha's Flavour",
    category: "anniversary",
    flavours: ["Red Rose", "Red Velvet", "Rose Rabadi", "Strawberry"],
    sizes: ["1 Pound", "2 Pound", "Custom Weight"],
    featured: true,
    available: true,
  },
  {
    id: "panda-chocolate-wafer-cake",
    name: "Panda & Chocolate Wafer Roll Cake",
    description:
      "Soft cream-frosted cake encircled with crisp chocolate wafer rolls, rich chocolate curls, and an adorable panda topper.",
    image: "/images/instagram/ig-panda-chocolate.jpg",
    imageAlt:
      "Panda and Chocolate Wafer Roll Cake by Tvisha's Flavour",
    category: "chocolate",
    flavours: ["Full Chocolate", "Chocolate Oreo", "Black Forest", "Choco Carmel"],
    sizes: ["1 Pound", "2 Pound", "Custom Weight"],
    featured: true,
    available: true,
  },
  {
    id: "butterfly-princess-birthday-cake",
    name: "Eggless Butterfly Princess Tier Cake",
    description:
      "Pastel pink-and-white two-tier eggless celebration cake styled with delicate butterfly wings, pearls, and milestone toppers.",
    image: "/images/instagram/butterfly-princess-cake.jpg",
    imageAlt:
      "Eggless Butterfly Princess Tier Cake in pastel pink and white by Tvisha's Flavour",
    category: "birthday",
    flavours: ["Vanilla", "Strawberry", "Pineapple", "Butterscotch"],
    sizes: ["2 Pound (2-Tier)", "3 Pound (2-Tier)", "Custom Weight"],
    featured: true,
    available: true,
  },
  {
    id: "pink-lily-designer-cake",
    name: "Blush Pink Lily Designer Cake",
    description:
      "Minimalist ivory-and-blush cream cake finished with sugar pearls and a statement pink lily bloom.",
    image: "/images/instagram/pink-lily-designer-cake.jpg",
    imageAlt:
      "Blush Pink Lily Designer Cake decorated with sugar pearls by Tvisha's Flavour",
    category: "designer",
    flavours: ["Gulab Gulkand", "Kesar Pista", "Cranberry", "Lotus Biscoff"],
    sizes: ["1 Pound", "2 Pound", "Custom Weight"],
    featured: true,
    available: true,
  },
  {
    id: "pastel-baby-shower-tier-cake",
    name: "Two-Tier Pastel Baby Shower Cake",
    description:
      "Custom two-tier celebration cake adorned with pastel pink, sky-blue, and gold accents, delicate baby's breath, and custom toppers.",
    image: "/images/instagram/ig-baby-shower.jpg",
    imageAlt:
      "Two-Tier Pastel Baby Shower Cake with pink, blue, and gold spheres by Tvisha's Flavour",
    category: "customised",
    flavours: ["Rasmalai", "Fresh Fruit", "Choco Berry Bliss", "Kesar Pineapple"],
    sizes: ["2 Pound (2-Tier)", "3 Pound (2-Tier)", "Custom Weight"],
    featured: true,
    available: true,
  },
  {
    id: "ivory-gold-anniversary-cake",
    name: "Ivory & Gold Pearl Anniversary Cake",
    description:
      "Smooth ivory cream cake adorned with delicate gold pearls, white floral accents, golden foliage, and a Happy Anniversary topper.",
    image: "/images/instagram/anniversary-gold-pearl-cake.jpg",
    imageAlt:
      "Ivory and Gold Pearl Anniversary Cake with white peonies, golden leaves, and Happy Anniversary topper by Tvisha's Flavour",
    category: "anniversary",
    flavours: ["Red Velvet", "Rose Rabadi Rasgulla", "White Forest", "Full Chocolate"],
    sizes: ["1 Pound", "2 Pound", "Custom Weight"],
    featured: true,
    available: true,
  },
  {
    id: "masha-bear-birthday-cake",
    name: "Custom Character Theme Birthday Cake",
    description:
      "Customised pastel whipped-cream birthday cake personalised with your child's favourite theme, characters, and name.",
    image: "/images/instagram/ig-birthday-masha.jpg",
    imageAlt:
      "Custom Character Theme Birthday Cake in light pink cream by Tvisha's Flavour",
    category: "birthday",
    flavours: ["Vanilla", "Choco Vanilla/Strawberry", "Pineapple", "Butterscotch"],
    sizes: ["1 Pound", "2 Pound", "Custom Weight"],
    featured: false,
    available: true,
  },
];
