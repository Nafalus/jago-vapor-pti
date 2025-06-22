import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { NavItem } from '@/types';
import { BarChart2, Box, Compass, FileText, LayoutGrid, Package, Tags, UserCircle, User, BadgeCheck, CreditCard, Handshake } from 'lucide-react';
import { NavUser } from './nav-user';
import { NavMain } from './nav-main';
import { Link } from '@inertiajs/react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Admin',
        icon: UserCircle,
        children: [
            {
                title: 'Kategori Admin',
                href: '/admin/category-admin',
                icon: BadgeCheck,
            },
            {
                title: 'Admin',
                href: '/admin/admin-user',
                icon: User,
            },
        ],
        href: ''
    },
    {
        title: 'Produk',
        icon: Box,
        children: [
            {
                title: 'Kategori Produk',
                href: '/admin/category-product',
                icon: Tags,
            },
            {
                title: 'Produk',
                href: '/admin/product',
                icon: Package,
            },
        ],
        href: ''
    },
    {
        title: 'Transaksi',
        href: '/admin/transaction',
        icon: CreditCard,
    },
    {
        title: 'Mitra',
        href: '/admin/collaboration',
        icon: Handshake,
    }

];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/admin/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
