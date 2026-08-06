// ─────────────────────────────────────────────
// ENUMS
// ─────────────────────────────────────────────

export type Role = "USER" | "ADMIN";
export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "RETURNED"
  | "REFUNDED";
export type PayStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";
export type PayMethod = "RAZORPAY" | "COD";
export type DiscountType = "PERCENTAGE" | "FIXED";
export type ReviewStatus = "PENDING" | "APPROVED" | "REJECTED";
export type NotificationType =
  | "INFO"
  | "SUCCESS"
  | "WARNING"
  | "ERROR"
  | "ORDER"
  | "PROMO";

// ─────────────────────────────────────────────
// USER
// ─────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: Role;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthUser {
  userId: string;
  email: string;
  role: Role;
}

// ─────────────────────────────────────────────
// CATEGORY
// ─────────────────────────────────────────────

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isActive: boolean;
  sortOrder: number;
  subCategories?: SubCategory[];
  _count?: { products: number };
}

export interface SubCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isActive: boolean;
  categoryId: string;
  category?: Category;
}

// ─────────────────────────────────────────────
// PRODUCT
// ─────────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDesc?: string;
  price: number;
  discountPrice?: number;
  discountPct?: number;
  brand?: string;
  sku: string;
  stock: number;
  thumbnail: string;
  images: string[];
  specifications?: Record<string, string>;
  features: string[];
  tags: string[];
  isFeatured: boolean;
  isTrending: boolean;
  isBestSeller: boolean;
  isActive: boolean;
  categoryId: string;
  category?: Category;
  subCategoryId?: string;
  subCategory?: SubCategory;
  reviews?: Review[];
  avgRating?: number;
  reviewCount?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductCard {
  id: string;
  name: string;
  slug: string;
  price: number;
  discountPrice?: number;
  discountPct?: number;
  thumbnail: string;
  brand?: string;
  stock: number;
  avgRating?: number;
  reviewCount?: number;
}

// ─────────────────────────────────────────────
// CART
// ─────────────────────────────────────────────

export interface CartItem {
  id: string;
  quantity: number;
  product: ProductCard;
  productId: string;
}

export interface Cart {
  id: string;
  userId: string;
  items: CartItem[];
}

// ─────────────────────────────────────────────
// WISHLIST
// ─────────────────────────────────────────────

export interface WishlistItem {
  id: string;
  product: ProductCard;
  productId: string;
  addedAt: Date;
}

// ─────────────────────────────────────────────
// ADDRESS
// ─────────────────────────────────────────────

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  isDefault: boolean;
}

// ─────────────────────────────────────────────
// ORDER
// ─────────────────────────────────────────────

export interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  total: number;
  product: ProductCard;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: PayStatus;
  paymentMethod: PayMethod;
  subtotal: number;
  discount: number;
  shippingCharge: number;
  gst: number;
  total: number;
  trackingNumber?: string;
  trackingUrl?: string;
  deliveredAt?: Date;
  cancelledAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  address: Address;
  items: OrderItem[];
  coupon?: Coupon;
}

// ─────────────────────────────────────────────
// COUPON
// ─────────────────────────────────────────────

export interface Coupon {
  id: string;
  code: string;
  description?: string;
  discountType: DiscountType;
  discountValue: number;
  minOrderAmt: number;
  maxDiscount?: number;
  usageLimit?: number;
  usageCount: number;
  isActive: boolean;
  expiresAt?: Date;
}

// ─────────────────────────────────────────────
// REVIEW
// ─────────────────────────────────────────────

export interface Review {
  id: string;
  rating: number;
  title?: string;
  body: string;
  images: string[];
  isVerified: boolean;
  status: ReviewStatus;
  helpful: number;
  createdAt: Date;
  user: Pick<User, "id" | "name" | "avatar">;
}

// ─────────────────────────────────────────────
// NOTIFICATION
// ─────────────────────────────────────────────

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  link?: string;
  createdAt: Date;
}

// ─────────────────────────────────────────────
// API RESPONSES
// ─────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasMore: boolean;
}

// ─────────────────────────────────────────────
// FILTERS
// ─────────────────────────────────────────────

export interface ProductFilters {
  categoryId?: string;
  subCategoryId?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStock?: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  isBestSeller?: boolean;
  search?: string;
  sort?: "price_asc" | "price_desc" | "rating" | "newest" | "popular";
  page?: number;
  limit?: number;
}

// ─────────────────────────────────────────────
// CHECKOUT
// ─────────────────────────────────────────────

export interface CheckoutData {
  addressId: string;
  paymentMethod: PayMethod;
  couponCode?: string;
  notes?: string;
}

export interface OrderSummary {
  subtotal: number;
  discount: number;
  shipping: number;
  gst: number;
  total: number;
  couponApplied?: Coupon;
}
