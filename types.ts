
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  images: string[]; 
  videoUrl?: string; 
  description: string;
  category: string;
  status: 'active' | 'out_of_stock' | 'hidden';
  stock: number;
  sku: string;
  variants: {
    sizes: string[];
    colors: string[];
  };
  isFeatured: boolean;
  isTrending: boolean;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'PERCENT' | 'FIXED';
  value: number;
  minOrderAmount: number;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export enum OrderStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  SHIPPED = 'Shipped',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled',
  RETURNED = 'Returned'
}

export enum PaymentMethod {
  COD = 'Cash on Delivery',
  UPI = 'UPI Payment'
}

export interface Order {
  id: string;
  customerName: string;
  phoneNumber: string;
  address: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  createdAt: string;
  utr?: string;
}

export interface SiteConfig {
  storeName: string;
  logo: string;
  favicon: string;
  announcementBar: {
    enabled: boolean;
    text: string;
  };
  hero: {
    title: string;
    subtitle: string;
    bgImage: string;
    ctaText: string;
  };
  shipping: {
    baseFee: number;
    freeThreshold: number;
  };
  contact: {
    phone: string;
    email: string;
    whatsapp: string;
    address: string;
  };
  payment: {
    upiId: string;
    merchantName: string;
    enableUpi: boolean;
    enableCod: boolean;
  };
  notifications: {
    telegramEnabled: boolean;
    telegramBotToken: string;
    telegramChatId: string;
    discordEnabled: boolean;
    discordWebhookUrl: string;
    oneSignalEnabled: boolean;
    oneSignalAppId: string;
    oneSignalRestApiKey: string;
    browserEnabled: boolean;
  };
  policies: {
    terms: string;
    privacy: string;
    refund: string;
  };
  maintenanceMode: boolean;
}
