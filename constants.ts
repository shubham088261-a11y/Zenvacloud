
import { Product, Coupon, SiteConfig, Review } from './types';

export const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123'
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  storeName: 'QuickDrop OS',
  logo: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?w=100&h=100&fit=crop',
  favicon: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?w=32&h=32&fit=crop',
  announcementBar: {
    enabled: true,
    text: '🚀 FREE DELIVERY ON ALL ORDERS ABOVE ₹1,999!'
  },
  hero: {
    title: 'Future of Shopping.',
    subtitle: 'Quality dropshipped products delivered to your doorstep with zero friction.',
    bgImage: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=1600&q=80',
    ctaText: 'Explore Catalog'
  },
  shipping: {
    baseFee: 99,
    freeThreshold: 1999
  },
  contact: {
    email: 'support@quickdrop.in',
    phone: '+91 9999999999',
    whatsapp: '919999999999',
    address: 'Sector 62, Noida, UP, India'
  },
  payment: {
    upiId: 'merchant@upi',
    merchantName: 'QuickDrop OS',
    enableUpi: true,
    enableCod: true
  },
  notifications: {
    telegramEnabled: false,
    telegramBotToken: '',
    telegramChatId: '',
    discordEnabled: false,
    discordWebhookUrl: '',
    oneSignalEnabled: false,
    oneSignalAppId: '',
    oneSignalRestApiKey: '',
    browserEnabled: true
  },
  policies: {
    terms: 'By using this site, you agree to our terms of service.',
    privacy: 'We value your privacy and encrypt all payment data.',
    refund: '7-day easy returns if product is damaged or wrong.'
  },
  maintenanceMode: false
};

export const INITIAL_COUPONS: Coupon[] = [
  { id: 'c1', code: 'WELCOME20', discountType: 'PERCENT', value: 20, minOrderAmount: 500 }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'R1',
    productId: '1',
    customerName: 'Aman Singh',
    rating: 5,
    comment: 'The noise cancellation is actually insane for this price. Build quality is premium.',
    date: '2024-02-15'
  }
];

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Stealth Noise Cancelling Headphones',
    price: 4999,
    originalPrice: 7999,
    discount: 37,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'],
    description: 'High-end audio experience with immersive noise cancellation.',
    category: 'Electronics',
    status: 'active',
    stock: 5, 
    sku: 'SH-001',
    variants: { sizes: ['One Size'], colors: ['Black', 'Silver'] },
    isFeatured: true,
    isTrending: true
  }
];
