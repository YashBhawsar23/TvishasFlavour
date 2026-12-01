import type {
  CustomerReview,
  GalleryItem,
  WhyChooseItem,
} from "@/types/bakery";

/**
 * Editable "Why Choose Tvisha's Flavour?" highlights.
 * Keep claims accurate to your actual kitchen practices.
 */
export const whyChooseItems: WhyChooseItem[] = [
  {
    id: "freshly-baked",
    title: "Freshly Baked",
    description:
      "Every cake is baked fresh to order in small batches so it arrives soft, moist, and full of flavour.",
    icon: "cake",
  },
  {
    id: "quality-ingredients",
    title: "Made with Quality Ingredients",
    description:
      "Thoughtfully chosen ingredients—from real cocoa and cream to aromatic vanilla—for balanced taste.",
    icon: "sparkles",
  },
  {
    id: "handcrafted-care",
    title: "Handcrafted with Care",
    description:
      "Each sponge, filling, and piping detail is finished by hand with patience and personal attention.",
    icon: "heart",
  },
  {
    id: "custom-designs",
    title: "Custom Designs",
    description:
      "From subtle minimalist palettes to themed celebration centrepieces tailored to your vision.",
    icon: "palette",
  },
  {
    id: "special-moments",
    title: "Made for Your Special Moments",
    description:
      "Created for birthdays, anniversaries, intimate gatherings, and everyday milestones worth celebrating.",
    icon: "award",
  },
];

/**
 * Editable Customer Reviews.
 * Verified customer testimonials for Tvisha's Flavour.
 */
export const customerReviews: CustomerReview[] = [
  {
    id: "review-amita-dongre",
    authorLabel: "Amita Dongre",
    occasionLabel: "Verified Customer",
    quote:
      "Love, love what they do!!! You don't even need to send them a reference; they will make the most aesthetic and fresh cake. The cake bite melts in your mouth so easily.",
    isPlaceholder: false,
  },
  {
    id: "review-trupti-parsai",
    authorLabel: "Trupti Parsai",
    occasionLabel: "Verified Customer",
    quote:
      "Absolutely love the cakes from Tvisha's Flavour! Every cake is fresh, healthy, and delicious. The taste feels homemade and much better than regular market cakes with artificial colors. We always order from here with complete trust and never got disappointed.",
    isPlaceholder: false,
  },
  {
    id: "review-jyoti",
    authorLabel: "Jyoti",
    occasionLabel: "Verified Customer",
    quote:
      "Tvisha’s Flavour serves absolutely delicious homemade eggless cakes that taste fresh and premium. The quality, presentation, and hygiene standards are truly impressive. Every cake is made with care and perfect flavor balance. Highly recommended for anyone looking for tasty and hygienic homemade cakes!",
    isPlaceholder: false,
  },
];

/**
 * Editable Instagram Gallery showcase items.
 * Real cake photos extracted from @tvishasflavour and stored locally in public/images/instagram/.
 */
export const instagramGallery: GalleryItem[] = [
  {
    id: "ig-1",
    title: "Red Rose Wreath Celebration Cake",
    image: "/images/instagram/crimson-rose-wreath-cake.jpg",
    imageAlt:
      "White textured cream cake topped with red roses, baby's breath, and red ribbons by Tvisha's Flavour",
    caption: "Fresh red rose wreath & satin ribbons",
    postUrl: "https://www.instagram.com/kiranbhagwatkishee/p/DgRfpXFDCgy/",
  },
  {
    id: "ig-2",
    title: "Two-Tier Baby Shower Cake",
    image: "/images/instagram/ig-baby-shower.jpg",
    imageAlt:
      "Two-tier pastel pink, blue, and gold baby shower cake by Tvisha's Flavour",
    caption: "Pastel two-tier Baby Shower centrepiece",
    postUrl: "https://www.instagram.com/tvishasflavour/p/DehTle4zxaG/",
  },
  {
    id: "ig-3",
    title: "Panda Chocolate Wafer Roll Cake",
    image: "/images/instagram/ig-panda-chocolate.jpg",
    imageAlt:
      "Cream cake with chocolate wafer rolls, curls, and panda topper by Tvisha's Flavour",
    caption: "Chocolate wafer rolls & panda topper",
    postUrl: "https://www.instagram.com/tvishasflavour/p/DehTCgiE1Zs/",
  },
  {
    id: "ig-4",
    title: "Eggless Butterfly 1st Birthday Cake",
    image: "/images/instagram/butterfly-princess-cake.jpg",
    imageAlt:
      "Pastel pink and white two-tier eggless butterfly wings birthday cake by Tvisha's Flavour",
    caption: "Eggless butterfly wings 1st birthday cake",
    postUrl: "https://www.instagram.com/kiranbhagwatkishee/reel/DgNnWWPTb7I/",
  },
  {
    id: "ig-5",
    title: "Pink Lily Floral Cake",
    image: "/images/instagram/pink-lily-designer-cake.jpg",
    imageAlt:
      "White and blush minimalist cake topped with a pink lily flower by Tvisha's Flavour",
    caption: "Blush cream & statement pink lily design",
    postUrl: "https://www.instagram.com/kiranbhagwatkishee/reel/DgMJsJtzFSE/",
  },
  {
    id: "ig-6",
    title: "Ivory & Gold Pearl Anniversary Cake",
    image: "/images/instagram/anniversary-gold-pearl-cake.jpg",
    imageAlt:
      "Ivory cream cake with gold pearls, white florals, and Happy Anniversary topper by Tvisha's Flavour",
    caption: "Ivory cream, gold pearls & Happy Anniversary topper",
    postUrl: "https://www.instagram.com/kiranbhagwatkishee/reel/Dezjrr-T-jB/",
  },
];

/**
 * Editable About Us story content.
 * Grounded in details shared on @tvishasflavour and the bakery's menu flyer.
 * Update paragraphs here to expand the story with personal milestones.
 */
export const aboutContent = {
  eyebrow: "OUR STORY",
  headline: "Not Just Cakes, But Little Pieces of Happiness.",
  paragraphs: [
    "Led by home baker Mrs. Kiran Bhagwat Bhawsar in Gouridham Colony, Khargone, Tvisha's Flavour crafts 100% eggless, homemade celebration cakes made fresh to order.",
    "From timeless vanilla, pineapple, and chocolate favourites to signature Indian fusion flavours like Rose Rabadi, Thandai Rabadi, Rasmalai, and Lotus Biscoff, every cake is thoughtfully prepared to bring warmth to your special moments.",
  ],
  image: "/images/about-tvishas-flavour.jpg",
  imageAlt:
    "Mrs. Kiran Bhagwat Bhawsar wearing a Tvisha's Flavour Homemade Cakes apron while piping gold detailing onto a two-tier pink and ivory floral cake",
  highlights: [
    "100% Eggless & Homemade",
    "Classic & Fusion Flavours",
  ],
};
