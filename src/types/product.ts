export interface FakeStoreProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number; };
}

export interface ColourOption { name: string; hex: string; slug: string; }

export interface SizeOption { label: string; stock: number; }

export interface ProductVariant {
  colours: ColourOption[];
  sizes: SizeOption[];
  originalPrice?: number;
  deliveryDays?: string;
}

export interface CartItem {
  productId: number; title: string; image: string; price: number;
  colour: string; size: string; quantity: number;
}

export interface SelectedVariant { colour: string; size: string; }
