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
    [key: string]: unknown;
}

export interface CategoryProduct {
    id: number;
    name: string;
    slug: string;
    [key: string]: unknown;
}

interface CartItem {
    id: number;
    quantity: number;
    product: {
        id: number;
        name: string;
        price: number;
        image: string | null;
    };
}

export interface AdminUser {
    id: number;
    name: string;
    username: string;
    email: string;
    category_id: number;
    category_admin?: CategoryAdmin;
}

// types.ts
export interface TransactionDetail {
    id: number;
    transaction_id: number;
    product_id: number;
    product_name: string;
    product_price: string; // as string from API
    quantity: number;
    subtotal: string;      // as string from API
    notes: string | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}

export interface Transaction {
    id: number;
    user_id: number;
    code: string;
    total: string;
    status: string;
    address: string;
    notes: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    details: TransactionDetail[];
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
    id: number;
    name: string;
    image: string;
    deleted_at: null | string;
    created_at: string;
    updated_at: string;
}

export interface Products {
    id: number;
    name: string;
    description: string;
    image: string | null;
    slug: string;
    price: number;
    stock: number;
    deleted_at: null | string;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
    category_product?: CategoryProduct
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
    categoriesProduct: CategoryProduct[];
    cartCount: number;
};