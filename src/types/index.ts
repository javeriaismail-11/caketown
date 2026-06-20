export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  category: string;
  image: string;
  isBestSeller?: boolean;
  ingredients?: string[];
  nutritionalInfo?: {
    calories: number;
    fat: string;
    carbs: string;
    protein: string;
  };
}

export type CategoryName =
  | 'Brownies'
  | 'Bento Cakes'
  | 'Glass Cakes'
  | 'Cupcakes'
  | 'Donuts'
  | 'Cookies'
  | 'Cold Coffees'
  | 'Signature Drinks';

export interface Category {
  id: string;
  name: CategoryName;
  description: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minSpend?: number;
}

export interface OrderDetails {
  shippingInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    zipCode: string;
    notes?: string;
  };
  paymentMethod: 'card' | 'paypal' | 'cash';
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
}
