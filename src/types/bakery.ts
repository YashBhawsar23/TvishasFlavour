export type CategoryId =
  | "birthday"
  | "anniversary"
  | "chocolate"
  | "designer"
  | "customised";

export type ImageAspectRatio = "4/5" | "9/10" | "1/1" | "4/3" | "16/10" | "16/9";
export type ImageFitMode = "contain" | "cover";
export type ImageFocalPosition = "center" | "top" | "bottom" | "hero-upper";

export interface ImagePresentation {
  aspectRatio?: ImageAspectRatio;
  fit?: ImageFitMode;
  position?: ImageFocalPosition;
}

export interface CakeCategory {
  id: CategoryId;
  name: string;
  shortLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePresentation?: ImagePresentation;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePresentation?: ImagePresentation;
  category: CategoryId;
  flavours: string[];
  sizes: string[];
  /**
   * Optional starting price in INR (₹).
   * Leave undefined until actual bakery pricing is confirmed.
   */
  startingPrice?: number;
  featured: boolean;
  available: boolean;
  /** Marks demo showcase items that should be replaced with real bakery products */
  isPlaceholder?: boolean;
}

export type OrderType = "Pickup" | "Delivery";

export interface ProductOrderFormValues {
  customerName: string;
  selectedCake: string;
  flavour: string;
  weight: string;
  quantity: string;
  occasion: string;
  requiredDate: string;
  orderType: OrderType;
  additionalInstructions: string;
}

export interface CustomCakeFormValues {
  customerName: string;
  occasion: string;
  preferredFlavour: string;
  approximateWeight: string;
  preferredDate: string;
  designDescription: string;
  referenceImageUrl: string;
  additionalRequirements: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: "sparkles" | "heart" | "award" | "palette" | "cake";
}

export interface CustomerReview {
  id: string;
  authorLabel: string;
  occasionLabel: string;
  quote: string;
  isPlaceholder: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  caption: string;
  postUrl?: string;
  imagePresentation?: ImagePresentation;
}
