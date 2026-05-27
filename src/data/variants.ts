import type { ColourOption, SizeOption, ProductVariant } from '@/types';

export const COLOURS: ColourOption[] = [
  { name: 'Forest', hex: '#2C4A2E', slug: 'forest' },
  { name: 'Slate',  hex: '#4A5568', slug: 'slate'  },
  { name: 'Ember',  hex: '#B8522A', slug: 'ember'  },
  { name: 'Stone',  hex: '#8C7B6B', slug: 'stone'  },
];

export const SIZES: SizeOption[] = [
  { label: 'XS',  stock: 5 },
  { label: 'S',   stock: 2 },
  { label: 'M',   stock: 8 },
  { label: 'L',   stock: 1 },
  { label: 'XL',  stock: 0 },
  { label: 'XXL', stock: 4 },
];

export const DEFAULT_VARIANT_DATA: ProductVariant = {
  colours: COLOURS,
  sizes: SIZES,
  deliveryDays: '3–5 business days',
};

export const SALE_PRODUCT_IDS = new Set<number>();

export const SALE_DISCOUNT = 0.2;
