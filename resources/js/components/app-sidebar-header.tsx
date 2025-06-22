import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import AdminNavbarNotif from '@/components/AdminNavbarNotif';
import { usePage } from '@inertiajs/react';
import type { BreadcrumbItem, PageProps } from '@/types';

export function AppSidebarHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItem[] }) {
    const { unreadCount, unreadTransactions } = usePage<PageProps>().props;

    return (
        <header className="border-sidebar-border/50 flex h-16 shrink-0 items-center gap-2 border-b px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center gap-2 flex-1">
                <SidebarTrigger className="-ml-1" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>
            <div className="flex items-center gap-4">
                <AdminNavbarNotif unreadCount={unreadCount} unreadTransactions={unreadTransactions} />
            </div>
        </header>
    );
}
