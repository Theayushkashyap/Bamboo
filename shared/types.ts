export type UserRole = 'BUYER' | 'SELLER' | 'ADMIN';

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface Supplier {
  id: string;
  name: string;
  rating?: number;
  gst?: string;
  warehouse: GeoPoint;
  serviceRadiusKm: number;
  about?: string;
  logo?: string;
  contactEmail?: string;
  contactPhone?: string;
}

export interface Species {
  id: string;
  name: string;
  description?: string;
}

export type UOM = 'PIECE' | 'KG' | 'TON';

export interface Product {
  id: string;
  supplierId: string;
  speciesId: string;
  grade: string;
  lengthMm?: number;
  diameterMm?: number;
  price: number;
  uom: UOM;
  minOrderQty: number;
  stockQty: number;
  origin?: string;
  images: string[];
  active: boolean;
  description?: string;
}

export type RFQStatus = 'OPEN' | 'QUOTED' | 'REJECTED' | 'ACCEPTED' | 'EXPIRED';

export interface RFQItem {
  productId: string;
  qty: number;
  targetPrice?: number;
}

export interface RFQ {
  id: string;
  buyerId: string;
  supplierId: string;
  items: RFQItem[];
  notes?: string;
  status: RFQStatus;
  validityDate?: string;
  createdAt: string;
  quotedPrice?: number;
  quotedNotes?: string;
}

export type PaymentStatus = 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED';
export type FulfillmentStatus = 'PLACED' | 'CONFIRMED' | 'PACKED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export interface OrderItem {
  productId: string;
  qty: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  buyerId: string;
  supplierId: string;
  items: OrderItem[];
  currency: 'INR';
  subtotal: number;
  commissionFee: number;
  taxes: number;
  shippingFee: number;
  total: number;
  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
  createdAt: string;
  invoiceUrl?: string;
  shippingAddress?: ShippingAddress;
  deliveryNotes?: string;
}

export interface CartItem {
  productId: string;
  qty: number;
  unitPrice: number;
}

export interface ShippingAddress {
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface FilterState {
  speciesIds: string[];
  grades: string[];
  priceRange: [number, number];
  radiusKm: number;
  searchQuery: string;
}

export interface Payout {
  id: string;
  sellerId: string;
  amount: number;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  createdAt: string;
  processedAt?: string;
}
