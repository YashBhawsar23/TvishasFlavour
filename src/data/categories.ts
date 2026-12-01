import type { CakeCategory } from "@/types/bakery";

/**
 * Editable Cake Categories for Tvisha's Flavour.
 * Representative images for cake categories are sourced from @tvishasflavour's Instagram.
 */
export const cakeCategories: CakeCategory[] = [
  {
    id: "birthday",
    name: "Birthday Cakes",
    shortLabel: "Birthday",
    description:
      "Joyful, celebratory cakes crafted to match every milestone, age, and party theme.",
    image: "/images/instagram/butterfly-princess-cake.jpg",
    imageAlt:
      "Eggless pink and white 1st birthday butterfly fairy cake by Tvisha's Flavour",
  },
  {
    id: "anniversary",
    name: "Anniversary Cakes",
    shortLabel: "Anniversary",
    description:
      "Romantic, understated floral and pearl-accented cakes made for timeless celebrations together.",
    image: "/images/instagram/anniversary-gold-pearl-cake.jpg",
    imageAlt:
      "Ivory and gold pearl Happy Anniversary cake with white florals by Tvisha's Flavour",
  },
  {
    id: "chocolate",
    name: "Chocolate Cakes",
    shortLabel: "Chocolate",
    description:
      "Deep, velvety cocoa sponges layered with silky ganache and chocolate garnishes.",
    image: "/images/instagram/ig-panda-chocolate.jpg",
    imageAlt:
      "Panda topper cake bordered with chocolate wafer rolls and chocolate curls by Tvisha's Flavour",
  },
  {
    id: "designer",
    name: "Designer Cakes",
    shortLabel: "Designer",
    description:
      "Delicate floral artistry, textured cream finishes, and modern celebration silhouettes.",
    image: "/images/instagram/pink-lily-designer-cake.jpg",
    imageAlt:
      "Minimalist blush-cream cake topped with a pink lily flower by Tvisha's Flavour",
  },
  {
    id: "customised",
    name: "Customised Cakes",
    shortLabel: "Customised",
    description:
      "Bespoke multi-tier and themed cakes tailored around your story, colours, and message.",
    image: "/images/instagram/ig-baby-shower.jpg",
    imageAlt:
      "Two-tier pastel pink, blue, and gold baby shower cake by Tvisha's Flavour",
  },
];
