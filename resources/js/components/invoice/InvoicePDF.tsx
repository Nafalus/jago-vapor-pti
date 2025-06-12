import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
    page: { padding: 30, fontSize: 12 },
    section: { marginBottom: 8 },
    table: { width: 'auto', marginVertical: 10 },
    row: { flexDirection: 'row' },
    cellHeader: { width: '30%', fontWeight: 'bold', backgroundColor: '#eee', padding: 5, borderWidth: 1, borderColor: '#ccc' },
    cell: { width: '30%', padding: 5, borderWidth: 1, borderColor: '#ccc' },
    cellWide: { width: '40%', padding: 5, borderWidth: 1, borderColor: '#ccc' },
    total: { marginTop: 10, textAlign: 'right', fontWeight: 'bold' }
});

interface TransactionDetail {
    product_name: string;
    product_price: number;
    quantity: number;
}

interface Transaction {
    code: string;
    user: { name: string };
    address: string;
    created_at: string;
    total: number;
    details: TransactionDetail[];
}

interface Props {
    transaction: Transaction;
}

export default function InvoicePDF({ transaction }: Props) {
    return (
        <Document>
            <Page style={styles.page}>
                <Text style={{ fontSize: 16, marginBottom: 10 }}>Invoice #{transaction.code}</Text>
                <View style={styles.section}>
                    <Text>Pembeli: {transaction.user.name}</Text>
                    <Text>Alamat: {transaction.address}</Text>
                    <Text>Tanggal: {transaction.created_at}</Text>
                </View>
                <View style={styles.table}>
                    <View style={styles.row}>
                        <Text style={styles.cellWide}>Produk</Text>
                        <Text style={styles.cellHeader}>Harga</Text>
                        <Text style={styles.cellHeader}>Qty</Text>
                        <Text style={styles.cellHeader}>Subtotal</Text>
                    </View>
                    {transaction.details.map((item, i) => (
                        <View style={styles.row} key={i}>
                            <Text style={styles.cellWide}>{item.product_name}</Text>
                            <Text style={styles.cell}>Rp {item.product_price.toLocaleString()}</Text>
                            <Text style={styles.cell}>{item.quantity}</Text>
                            <Text style={styles.cell}>Rp {(item.product_price * item.quantity).toLocaleString()}</Text>
                        </View>
                    ))}
                </View>
                <Text style={styles.total}>Total: Rp {transaction.total.toLocaleString()}</Text>
            </Page>
        </Document>
    );
}
