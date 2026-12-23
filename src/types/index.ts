export type CategorySlug =
  | 'textiles-fabrics'
  | 'garments'
  | 'fashion-accessories'
  | 'cosmetics-beauty';

export type AvailabilityStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  route: string;
  description: string;
  eyebrow: string;
  image: string;
  accentLabel: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: CategorySlug;
  description: string;
  highlights: string[];
  originalPrice: number;
  offerPrice: number;
  unit: string;
  stock: number;
  availability: AvailabilityStatus;
  image: string;
  gallery?: string[];
  brand: string;
  gtin?: string;
  featured: boolean;
  bestSeller: boolean;
  popularity: number;
  isDemoPrice: boolean;
  isDemoImage?: boolean;
  createdAt: string;
}

export interface PrintingService {
  id: string;
  slug: string;
  division: 'promotional' | 'custom';
  title: string;
  description: string;
  demoOriginalPrice: number;
  demoOfferPrice: number;
  unit: string;
  image: string;
  features: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type OrderStatus =
  | 'pending_payment'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'payment_failed'
  | 'cancelled';

export type PaymentMethod = 'razorpay_test' | 'cod';

export interface CustomerDetails {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  notes?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  unitPrice: number;
  originalPrice: number;
  quantity: number;
  unit: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: CustomerDetails;
  items: OrderItem[];
  subtotal: number;
  discountTotal: number;
  shippingFee: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'pending' | 'paid' | 'failed';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  status: OrderStatus;
  isDemoOrder: boolean;
}

export interface Enquiry {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'reviewed' | 'resolved';
  source: 'contact' | 'printing' | 'home';
  deliveredVia: 'api' | 'demo_local';
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}

export interface StoreSettings {
  codEnabled: boolean;
  freeShippingThreshold: number;
  standardShippingFee: number;
  demoBannerDismissed?: boolean;
}

export interface AdminSession {
  authenticated: boolean;
  username: string;
  mode: 'api' | 'demo_local';
  token?: string;
}
