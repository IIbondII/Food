
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  rating: number;
  calories: number;
  image: string;
  category: string;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
  isChefChoice?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export type View = 'home' | 'menu';

export interface CartItem extends Product {
  quantity: number;
}
