export type Product = {
  id: string;
  sku: string;
  slug: string;
  name: string;
  brand: string;
  form: string;      // tablet, capsule, etc.
  strength?: string; // e.g., 500 mg
  category: string;  // Pain Relief, Vitamins...
  price: number;
  stock: number;
  images: string[];
  description: string;
  ingredients?: string[];
  warnings?: string;
};
