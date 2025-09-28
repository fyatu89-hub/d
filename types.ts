
export interface Category {
    id: string;
    name: string;
    description: string;
}

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    category: string; // Category ID
}

export interface CartItem extends Product {
    quantity: number;
}

export interface CustomerInfo {
    name: string;
    address: string;
    city: string;
    phone: string;
}

export type OrderStatus = 'pending' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
    id: string;
    date: string; // ISO string
    customerInfo: CustomerInfo;
    items: CartItem[];
    subtotal: number;
    shippingCost: number;
    total: number;
    status: OrderStatus;
}

export interface ShippingTier {
    id: string;
    from: number;
    to: number | null; // null means infinity
    cost: number;
}

export interface Settings {
    minimumOrderValue: number;
    shippingTiers: ShippingTier[];
}

export type NavLinkType = 'page' | 'category' | 'custom';

export interface NavLink {
    id: string;
    text: string;
    linkType: NavLinkType;
    pageId?: string;
    categoryId?: string;
    url?: string;
    enabled: boolean;
}

export interface HeaderSettings {
    storeName: string;
    logoUrl: string;
    faviconUrl: string;
    navLinks: NavLink[];
}

export type SocialLinkType = 'facebook' | 'twitter' | 'instagram' | 'whatsapp' | 'youtube' | 'telegram';

export interface SocialLink {
    id: SocialLinkType;
    url: string;
    enabled: boolean;
}

export type FooterLinkType = 'page' | 'category' | 'custom';

export interface FooterLink {
    id: string;
    text: string;
    linkType: FooterLinkType;
    pageId?: string;
    categoryId?: string;
    url?: string;
    enabled: boolean;
}

export interface FooterLinkColumn {
    id: string;
    title: string;
    links: FooterLink[];
}

export interface FooterSettings {
    description: string;
    copyrightText: string;
    socialLinks: SocialLink[];
    linkColumns: FooterLinkColumn[];
}

export interface ChatbotSettings {
    enabled: boolean;
    welcomeMessage: string;
    systemPrompt: string;
}

export interface Page {
    id: string;
    title: string;
    slug: string;
    content: string;
}

export interface User {
    id: string;
    email: string;
    password: string; // In a real app, this would be a hash
}

export interface AIValidationError {
    field: 'name' | 'address' | 'city' | 'phone' | 'general';
    message: string;
}

export interface AIValidationResult {
    isValid: boolean;
    errors: AIValidationError[];
}

export type View =
  | { type: 'home' }
  | { type: 'productDetail'; data: Product }
  | { type: 'cart' }
  | { type: 'checkout' }
  | { type: 'page'; data: Page | string } // Can navigate by slug (string) or object
  | { type: 'adminLogin' }
  | { type: 'adminDashboard' }
  | { type: 'category'; data: string }; // data is categoryId

export type ChatMessage = {
    sender: 'user' | 'bot';
    text: string;
    productSuggestion?: Product;
};