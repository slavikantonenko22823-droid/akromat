export type Brand = 'Maison Margiela' | 'Balenciaga' | 'Rick Owens' | 'Jil Sander' | 'Raf Simons' | 'Ann Demeulemeester';

export type Category = 'Верхній одяг' | 'Одяг' | 'Взуття' | 'Аксесуари';

export interface Product {
  id: string;
  name: string;
  brand: Brand;
  category: Category;
  price: number; // in EUR or USD or UAH, let's standardise to EUR (with conversion to UAH) or direct EUR/UAH
  priceUah: number;
  image: string;
  images: string[];
  description: string;
  details: string[];
  sizes: string[];
  colors: string[];
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface SupportMessage {
  id: string;
  sender: 'user' | 'support';
  text: string;
  timestamp: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  customerInfo: {
    fullName: string;
    email: string;
    phone: string;
    deliveryCity: string;
    deliveryBranch: string;
  };
  paymentInfo: {
    cardNumber: string;
    expiry: string;
    cvv: string;
  };
  paymentStatus: 'pending' | 'success' | 'failed';
  timestamp: string;
}
