export interface Product {
  id: string;
  name: string;
  frenchName?: string;
  arabicName?: string;
  category: string;
  price: number; // in Dinar (DA)
  oldPrice?: number;
  description: string;
  arabicDescription?: string;
  images: string[];
  sizes: string[];
  colors: { name: string; hex?: string; value?: string; frenchName?: string; arabicName?: string }[];
  isNew?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  details: string[];
  arabicDetails?: string[];
  rating?: number;
  reviewsCount?: number;
}

export interface Category {
  id: string;
  name: string;
  nameFr: string;
  nameAr?: string;
  image?: string;
  count?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface OrderInfo {
  fullName: string;
  phone: string;
  phone2?: string;
  wilaya: string;
  commune: string;
  address: string;
  deliveryMethod: 'home' | 'stopdesk';
  notes?: string;
}

export interface Wilaya {
  code: string;
  name: string;
  nameAr?: string;
  shippingHome: number;
  shippingDesk: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  comment: string;
  rating: number;
  date: string;
}
