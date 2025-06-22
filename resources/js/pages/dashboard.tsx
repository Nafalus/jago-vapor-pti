import { Head, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { FormatRupiah } from '@arismun/format-rupiah';
import { ChangeEvent } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

interface DashboardProps {
    year: number;
    availableYears: number[];
    totalTransactions: number;
    totalSales: number;
    topProducts: {
        name: string;
        total_sold: number;
    }[];
    salesChart: Record<number, number>;
}

export default function Dashboard({
    year,
    availableYears,
    totalTransactions,
    totalSales,
    topProducts,
    salesChart,
}: DashboardProps) {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

    const chartData = Array.from({ length: 12 }, (_, i) => ({
        name: monthNames[i],
        total: salesChart[i + 1] ?? 0,
    }));

    const handleChangeYear = (e: ChangeEvent<HTMLSelectElement>) => {
        const selectedYear = e.target.value;
        router.get(route('admin.dashboard'), { year: selectedYear }, { preserveScroll: true })
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex flex-1 flex-col gap-6 rounded-xl p-4">
                <div className="flex justify-end">
                    <select
                        className="border rounded-md px-3 py-1 text-sm dark:bg-[#0e0e0e]"
                        value={year}
                        onChange={handleChangeYear}
                    >
                        {availableYears.map((y) => (
                            <option key={y} value={y}>
                                {y}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="rounded-xl border p-4 bg-white dark:bg-[#0e0e0e]">
                        <p className="text-sm text-muted-foreground">Total Transaksi Selesai</p>
                        <h2 className="text-2xl font-bold">{totalTransactions}</h2>
                    </div>
                    <div className="rounded-xl border p-4 bg-white dark:bg-[#0e0e0e]">
                        <p className="text-sm text-muted-foreground">Penjualan Bulan Ini</p>
                        <h2 className="text-2xl font-bold">
                            <FormatRupiah value={totalSales} />
                        </h2>
                    </div>
                    <div className="rounded-xl border p-4 bg-white dark:bg-[#0e0e0e]">
                        <p className="text-sm text-muted-foreground">Produk Terlaris</p>
                        <ul className="mt-2 space-y-1 text-sm">
                            {topProducts.map((p, i) => (
                                <li key={i} className="flex justify-between">
                                    <span>{p.name}</span>
                                    <span className="font-semibold">{p.total_sold}x</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="rounded-xl border p-4 bg-white dark:bg-[#0e0e0e]">
                    <h3 className="text-lg font-semibold mb-4">Grafik Penjualan ({year})</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData}>
                            <XAxis dataKey="name" stroke="#8884d8" />
                            <YAxis stroke="#8884d8" />
                            <Tooltip
                                formatter={(value: number) => <FormatRupiah value={value} />}
                            />
                            <Bar dataKey="total" fill="#10b981" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </AppLayout>
    );
}
