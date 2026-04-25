// resources/js/Pages/Frontend/Orders.jsx
import FrontLayout from '@/Layouts/FrontLayout';
import { router } from '@inertiajs/react';
import { useEffect } from 'react';

export default function Orders({ orders }) {

    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         router.reload({ only: ['orders'] });
    //     }, 5000);

    //     return () => clearInterval(interval);
    // }, []);


    const handleClickPayback = (id) => {
        router.post(`/checkout/payback/${id}`);
    };
    const handleClickShowCheckout = (ordercode) => {
        router.get(`/checkout?ordercode=${ordercode}`);
    };

    return (
        <FrontLayout>
            <h3>Pesanan Saya</h3>

            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Kode</th>
                        <th>Produk</th>
                        <th>Qty</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Tanggal</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(o => {

                        const totalItem = o.items.length;
                        const totalQty = o.items.reduce((sum, i) => sum + i.qty, 0);

                        return (
                            <tr key={o.id}>
                                <td>{o.order_code}</td>

                                {/* 🔹 JUMLAH PRODUK */}
                                <td>{totalItem} item</td>

                                {/* 🔹 TOTAL QTY */}
                                <td>{totalQty}</td>

                                {/* 🔹 TOTAL HARGA */}
                                <td>Rp {Number(o.total_price).toLocaleString()}</td>

                                {/* 🔹 STATUS */}
                                <td>
                                    <span className={
                                        o.status === 'paid' ? 'badge bg-success' :
                                            o.status === 'pending' ? 'badge bg-warning text-dark' :
                                                o.status === 'draft' ? 'badge bg-secondary' :
                                                    'badge bg-danger'
                                    }>
                                        {o.status}
                                    </span>
                                </td>

                                {/* 🔹 TANGGAL */}
                                <td>
                                    {new Date(o.created_at).toLocaleDateString('id-ID')}
                                </td>

                                {/* 🔹 ACTION */}
                                <td>
                                    <div className="d-flex gap-1">

                                        <button
                                            onClick={() => handleClickShowCheckout(o.order_code)}
                                            className="btn btn-info btn-sm"
                                        >
                                            Detail
                                        </button>

                                        {o.status === 'pending' && (
                                            <button
                                                onClick={() => handleClickPayback(o.id)}
                                                className="btn btn-success btn-sm"
                                            >
                                                Bayar
                                            </button>
                                        )}

                                        {o.status === 'draft' && (
                                            <button
                                                onClick={() => handleClickShowCheckout(o.order_code)}
                                                className="btn btn-warning btn-sm"
                                            >
                                                Lanjutkan
                                            </button>
                                        )}

                                        {o.status === 'paid' && (
                                            <a
                                                href={`/orders/download/${o.id}`}
                                                className="btn btn-primary btn-sm"
                                            >
                                                Download
                                            </a>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </FrontLayout>
    );
}