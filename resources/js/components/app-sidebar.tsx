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
import { BarChart2, Box, Compass, FileText, LayoutGrid, Package, Tags, UserCircle, User, BadgeCheck, CreditCard } from 'lucide-react';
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
                title: 'Category Admin',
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
        title: 'Product',
        icon: Box,
        children: [
            {
                title: 'Category Product',
                href: '/admin/category-product',
                icon: Tags,
            },
            {
                title: 'Product',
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
    }

    // {
    //     title: 'Laporan',
    //     href: '/laporan',
    //     icon: BarChart2,
    // },
    // {
    //     title: 'Transaksi',
    //     href: '/transaksi',
    //     icon: FileText,
    // },
    // {
    //     title: 'Riwayat Transaksi',
    //     href: '/riwayat_transaksi',
    //     icon: FileText,
    // },
    // {
    //     title: 'Tes',
    //     href: '/tes',
    //     icon: Compass,
    // },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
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
