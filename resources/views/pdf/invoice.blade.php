<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Invoice {{ $order->order_code }}</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            font-size: 14px;
            color: #333;
        }

        .container {
            padding: 20px;
        }

        .header {
            border-bottom: 3px solid #2E7D32;
            padding-bottom: 10px;
            margin-bottom: 20px;
        }

        .brand {
            font-size: 22px;
            font-weight: bold;
            color: #1B5E20;
        }

        .invoice-title {
            float: right;
            background: #2E7D32;
            color: white;
            padding: 8px 15px;
            border-radius: 5px;
        }

        .clearfix {
            clear: both;
        }

        .status {
            margin-top: 15px;
        }

        .badge {
            padding: 5px 10px;
            border-radius: 20px;
            color: white;
            font-size: 12px;
        }

        .paid { background: #2E7D32; }
        .pending { background: #FFA000; }
        .draft { background: gray; }
        .failed { background: red; }

        .section {
            margin-top: 20px;
        }

        .box {
            border: 1px solid #ddd;
            padding: 10px;
            border-radius: 8px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
        }

        th {
            background: #2E7D32;
            color: white;
            padding: 10px;
            text-align: left;
        }

        td {
            padding: 10px;
            border-bottom: 1px solid #eee;
        }

        .text-right {
            text-align: right;
        }

        .total-box {
            margin-top: 20px;
            width: 40%;
            float: right;
            border: 1px solid #ddd;
            padding: 15px;
            border-radius: 10px;
        }

        .total-box h3 {
            color: #1B5E20;
        }

        .footer {
            margin-top: 50px;
            text-align: center;
            font-size: 12px;
            color: #777;
        }
    </style>
</head>
<body>

<div class="container">

    {{-- HEADER --}}
    <div class="header">
        <span class="brand"> BERKAH BIBIT ACEH</span>

        <span class="invoice-title">
            INVOICE
        </span>

        <div class="clearfix"></div>

        <p>
            Order Code: <strong>{{ $order->order_code }}</strong><br>
            Tanggal: {{ $order->created_at->format('d M Y H:i') }}
        </p>

        {{-- STATUS --}}
        <div class="status">
            Status:
            <span class="badge 
                {{ $order->status == 'paid' ? 'paid' : '' }}
                {{ $order->status == 'pending' ? 'pending' : '' }}
                {{ $order->status == 'draft' ? 'draft' : '' }}
                {{ $order->status == 'failed' ? 'failed' : '' }}
            ">
                {{ strtoupper($order->status) }}
            </span>
        </div>
    </div>

    {{-- CUSTOMER --}}
    <div class="section">
        <div class="box">
            <strong>Informasi Pelanggan</strong><br><br>

            Nama: {{ $order->user->name }} <br>
            Email: {{ $order->user->email }} <br>
        </div>
    </div>

    {{-- TABLE --}}
    <div class="section">
        <table>
            <thead>
                <tr>
                    <th>Produk</th>
                    <th>Harga</th>
                    <th>Jumlah</th>
                    <th class="text-right">Subtotal</th>
                </tr>
            </thead>

            <tbody>
                @foreach($order->items as $item)
                <tr>
                    <td>{{ $item->product->name }}</td>
                    <td>Rp {{ number_format($item->price) }}</td>
                    <td>{{ $item->qty }}</td>
                    <td class="text-right">
                        Rp {{ number_format($item->subtotal) }}
                    </td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    {{-- TOTAL --}}
    <div class="total-box">
        <p>Subtotal: <strong>Rp {{ number_format($order->total_price) }}</strong></p>
        <p>Pengiriman: -</p>
        <hr>
        <h3>Total: Rp {{ number_format($order->total_price) }}</h3>
    </div>

    <div class="clearfix"></div>

    {{-- FOOTER --}}
    <div class="footer">
        Terima kasih telah berbelanja di Berkah Bibit Aceh 
    </div>

</div>

</body>
</html>