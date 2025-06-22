import { Bell } from 'lucide-react';
import React, { useRef, useEffect } from 'react';
import { Link, router } from '@inertiajs/react';
import { TransactionNotif } from '@/types';

interface Props {
    unreadCount: number;
    unreadTransactions: TransactionNotif[];
}

function formatDate(dateStr: string) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    }) + ' • ' +
        date.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
        });
}

export default function AdminNavbarNotif({ unreadCount, unreadTransactions }: Props) {
    const [open, setOpen] = React.useState(false);
    const [localUnread, setLocalUnread] = React.useState<TransactionNotif[]>(unreadTransactions);
    const notifRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setLocalUnread(unreadTransactions);
    }, [unreadTransactions]);

    useEffect(() => {
        if (!open) return;
        function handleClickOutside(event: MouseEvent) {
            if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [open]);

    function handleClickNotif(code: string) {
        setLocalUnread(list => list.filter(tx => tx.code !== code));
        setOpen(false);
    }

    return (
        <div className="relative" ref={notifRef}>
            <button
                className="relative rounded-full p-2 transition hover:bg-neutral-100"
                onClick={() => setOpen(v => !v)}
                aria-label="Notifikasi transaksi baru"
            >
                <Bell className="w-6 h-6" />
                {localUnread.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow">
                        {localUnread.length}
                    </span>
                )}
            </button>
            {open && (
                <div className="absolute right-0 z-50 mt-2 w-80 rounded-2xl bg-white shadow-2xl border border-neutral-200 animate-fade-in">
                    <div className="p-4">
                        <div className="font-bold text-lg mb-3 flex items-center gap-2">
                            <span className="inline-block bg-primary-100 text-primary-700 rounded-full px-3 py-1 text-xs font-semibold">Transaksi Baru</span>
                        </div>
                        {localUnread.length === 0 && (
                            <div className="text-gray-500 text-center py-4">Tidak ada transaksi baru</div>
                        )}
                        <ul className="divide-y divide-gray-100">
                            {localUnread.map(tx => (
                                <li key={tx.id}>
                                    <Link
                                        href={`/admin/transaction/${tx.code}`}
                                        className="flex flex-col gap-1 px-2 py-3 rounded-lg hover:bg-gray-50 transition group"
                                        onClick={() => handleClickNotif(tx.code)}
                                        preserveState={false}
                                    >
                                        <span className="font-medium text-gray-800 group-hover:text-primary-700 transition">#{tx.code}</span>
                                        <span className="text-xs text-gray-500">{formatDate(tx.created_at)}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
}
