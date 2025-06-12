import { useEffect, useState } from 'react';
import { pdf } from '@react-pdf/renderer';
import InvoicePDF from '@/components/invoice/InvoicePDF';

export default function Success({ transactionId }: { transactionId: string }) {
    const [transaction, setTransaction] = useState<any>(null);

    // Ambil data transaksi dari API
    useEffect(() => {
        fetch(`/api/transaction/${transactionId}`)
            .then(res => res.json())
            .then(data => setTransaction(data));
    }, [transactionId]);

    // Auto-download PDF dan langsung redirect ke /
    useEffect(() => {
        if (transaction) {
            pdf(<InvoicePDF transaction={transaction} />)
                .toBlob()
                .then(blob => {
                    const url = window.URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', `invoice-${transaction.code}.pdf`);
                    document.body.appendChild(link);
                    link.click();
                    link.parentNode?.removeChild(link);

                    // Redirect ke home sesegera mungkin (0-200ms)
                    setTimeout(() => {
                        window.URL.revokeObjectURL(url);
                        window.location.href = '/';
                    }, 0);
                });
        }
    }, [transaction]);

    // Tidak ada tampilan sama sekali
    return null;
}
