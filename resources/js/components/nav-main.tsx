import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { useAppearance } from '@/hooks/use-appearance';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function NavMain({ items = [] }: { items: NavItem[] }) {
    const page = usePage();
    const { appearance } = useAppearance();
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    const handleToggleDropdown = (title: string) => {
        setOpenDropdown(openDropdown === title ? null : title);
    };

    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
                {items.map((item) => {
                    const isActive = item.href === page.url || (item.children && item.children.some(c => c.href === page.url));

                    if (item.children && item.children.length > 0) {
                        return (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton
                                    onClick={() => handleToggleDropdown(item.title)}
                                    aria-expanded={openDropdown === item.title}
                                    tooltip={{ children: item.title }}
                                    className={cn(
                                        'flex items-center justify-between w-full',
                                        isActive
                                            ? appearance === 'light'
                                                ? 'bg-black text-white'
                                                : 'bg-white text-black'
                                            : 'text-gray-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700',
                                    )}
                                >
                                    <div className="flex items-center gap-2">
                                        {item.icon && <item.icon className="w-4 h-5" />}
                                        <span>{item.title}</span>
                                    </div>
                                    <span>
                                        {openDropdown === item.title ? (
                                            <ChevronUp size={16} />
                                        ) : (
                                            <ChevronDown size={16} />
                                        )}
                                    </span>
                                </SidebarMenuButton>

                                {openDropdown === item.title && (
                                    <SidebarMenu>
                                        {item.children.map((child) => {
                                            const childActive = child.href === page.url;
                                            return (
                                                <SidebarMenuItem key={child.title}>
                                                    <SidebarMenuButton
                                                        asChild
                                                        isActive={childActive}
                                                        tooltip={{ children: child.title }}
                                                    >
                                                        <Link
                                                            href={child.href}
                                                            prefetch
                                                            className={cn(
                                                                'pl-6 flex items-center gap-2',
                                                                childActive
                                                                    ? appearance === 'light'
                                                                        ? 'bg-black text-white'
                                                                        : 'bg-white text-black'
                                                                    : 'text-gray-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700',
                                                            )}
                                                        >
                                                            {child.icon && <child.icon />}
                                                            <span>{child.title}</span>
                                                        </Link>
                                                    </SidebarMenuButton>
                                                </SidebarMenuItem>
                                            );
                                        })}
                                    </SidebarMenu>
                                )}
                            </SidebarMenuItem>
                        );
                    }

                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={isActive}
                                tooltip={{ children: item.title }}
                            >
                                <Link
                                    href={item.href}
                                    prefetch
                                    className={cn(
                                        'flex items-center gap-2',
                                        isActive
                                            ? appearance === 'light'
                                                ? 'bg-black text-white'
                                                : 'bg-white text-black'
                                            : 'text-gray-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700',
                                    )}
                                >
                                    {item.icon && <item.icon />}
                                    <span>{item.title}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}
