import { LucideIcon } from 'lucide-react';
import type { Config } from 'ziggy-js';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon | null;
    isActive?: boolean;

    children?: NavItem[];
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface CategoryAdmin {
    id: number;
    name: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface AdminUser {
  id: number;
  name: string;
  username: string;
  email: string;
  category_id: number;
  category_admin?: CategoryAdmin; // properti relasi
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface Collaboration {
    id: string;
    name: string;
    image: string;
    deleted_at: null | string;
    created_at: string;
    updated_at: string;
}

export interface Products {
    id: string;
    name: string;
    description: string;
    image: string | null;
    thickness: string;
    range: number;
    slug: string;
    pcs?: number;
    price: number;
    has_colors: boolean;
    has_mockups: boolean;
    price_per_square_meter?: number;
    width?: number;
    height?: number;
    type: string;
    sub_product_category_id: string;
    deleted_at: null | string;
    created_at: string;
    updated_at: string;
    imageColorState: ProductColor;
    sub_product_category: SubProductCategory;
    product_colors?: ProductColor[];
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>
> = T & {
    auth: {
        user: User;
    };
    flash: {
        error?: string | null;
        success?: string | null;
    };
    errors: Record<string, string>;
    categories: Category[];
    contact: ContactCenter;
};