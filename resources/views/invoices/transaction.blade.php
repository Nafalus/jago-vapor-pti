<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <title>Nota Transaksi Pembayaran</title>
    <style>
        body {
            font-family: sans-serif;
            font-size: 12px;
            color: #000;
        }

        .header,
        .footer {
            width: 100%;
            margin-bottom: 20px;
        }

        .header h2 {
            margin: 0;
            color: #0d47a1;
        }

        .detail-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 10px;
        }

        .info-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }

        .detail-table th {
            background-color: #e3f2fd;
        }

        .info-table td {
            padding: 5px;
        }

        .detail-table td,
        .detail-table th {
            border: 1px solid #ddd;
            padding: 6px;
        }

        .signature {
            width: 100%;
            margin-top: 40px;
        }

        .signature td {
            padding-top: 20px;
            text-align: center;
        }

        .status {
            padding: 4px 8px;
            background-color: #c8e6c9;
            color: green;
            border-radius: 4px;
            font-weight: bold;
            display: inline-block;
        }

        .total-box {
            margin-top: 10px;
        }

        .total-box td {
            padding: 4px 6px;
        }

        .note {
            font-size: 10px;
            margin-top: 30px;
        }
    </style>
</head>

<body>
    <table class="header" style="border-bottom: 2px solid #0d47a1; padding-bottom: 5px">
        <tr>
            <td>
                <img src="{{ public_path('images/logo stai.png') }}" height="40" alt="LOGO">
            </td>
            <td>
                <h2 style="font-size: 12px">NOTA TRANSAKSI PEMBAYARAN</h2>
                <small>STAI Taswirul Afkar</small>
            </td>
            <td class="right">
                <strong style="color: #0d47a1">No. Nota: {{ $transaction->code }}</strong><br>
                <small>Tanggal: {{ \Carbon\Carbon::parse($transaction->created_at)->format('d F Y') }}</small>
            </td>
        </tr>
    </table>

    <table class="info-table">
        <tr>
            <td style="width: 50%">Nama Pembeli:</td>
            <td>Alamat Pengiriman:</td>
        </tr>
        <tr>
            <td><strong>{{ $transaction->user->name }}</strong></td>
            <td><strong>{{ $transaction->address }}</strong></td>
        </tr>
        <tr>
            <td>Email: {{ $transaction->user->email }}</td>
            <td>Catatan: {{ $transaction->notes ?? '-' }}</td>
        </tr>
        <tr>
            <td>Status:</td>
            <td><span class="status">{{ strtoupper($transaction->status) }}</span></td>
        </tr>
    </table>

    <table class="detail-table">
        <thead>
            <tr>
                <th>No</th>
                <th>Produk</th>
                <th>Harga Satuan</th>
                <th>Qty</th>
                <th>Subtotal</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($transaction->details as $i => $item)
                <tr>
                    <td>{{ $i + 1 }}</td>
                    <td>{{ $item->product_name }}</td>
                    <td>Rp {{ number_format($item->product_price, 0, ',', '.') }}</td>
                    <td>{{ $item->quantity }}</td>
                    <td>Rp {{ number_format($item->subtotal, 0, ',', '.') }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <table class="total-box" style="width: 60%; margin-left: auto;">
        <tr>
            <td class="right" colspan="4">Subtotal</td>
            <td>:</td>
            <td style="text-align: right" class="right">
                Rp {{ number_format($transaction->details->sum('subtotal'), 0, ',', '.') }}
            </td>
        </tr>
        <tr>
            <td class="right" colspan="4"><strong>TOTAL</strong></td>
            <td>:</td>
            <td style="text-align: right" class="right">
                <strong style="color: #0d47a1;">Rp {{ number_format($transaction->total, 0, ',', '.') }}</strong>
            </td>
        </tr>
    </table>

    <table class="signature">
        <tr>
            <td>Tanda tangan penerima:</td>
        </tr>
        <tr>
            <td><br><br><strong>Bagian Keuangan</strong></td>
        </tr>
    </table>

    <div class="note">
        <p><strong>Catatan:</strong></p>
        <ol>
            <li>Nota ini adalah bukti pembayaran sah.</li>
            <li>Pembayaran yang sudah dilakukan tidak dapat dikembalikan.</li>
            <li>Simpan nota ini sebagai bukti pembayaran.</li>
        </ol>
    </div>
</body>

</html>
