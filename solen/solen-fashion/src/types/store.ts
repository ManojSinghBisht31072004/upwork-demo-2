export type ProductCategory =
  | 'All'
  | 'Tees'
  | 'Hoodies & Crewnecks'
  | 'Lounge Sets'
  | 'Essentials';

export interface ProductColor {
  name: string;
  hex: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'All'>;
  price: number;
  tag?: string;
  description: string;
  affirmationNote: string;
  fabricDetails: string;
  careInstructions: string;
  fitNotes: string;
  colors: ProductColor[];
  sizes: string[];
  gallery: string[];
  featured?: boolean;
  bestseller?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  colorName: string;
  colorHex: string;
  size: string;
  quantity: number;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  productPurchased: string;
}

export interface InstagramPost {
  id: string;
  title: string;
  type: 'Campaign' | 'Quote' | 'Product' | 'Journal';
  image?: string;
  caption: string;
  bgHex: string;
  textHex: string;
  headline?: string;
  subline?: string;
}
