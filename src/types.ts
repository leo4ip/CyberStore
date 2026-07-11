export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: string;
  badgeColor?: string;
  rating: number;
  reviews: number;
  specs: string[];
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}
