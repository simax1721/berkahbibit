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

    return (
        <FrontLayout>
            <h3>Pesanan Saya</h3>

            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Kode</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(o => (
                        <tr key={o.id}>
                            <td>{o.order_code}</td>
                            <td>Rp {o.total_price}</td>
                            <td>
                                <span className={
                                    o.status === 'paid' ? 'badge bg-success' :
                                        o.status === 'pending' ? 'badge bg-warning' :
                                            'badge bg-danger'
                                }>
                                    {o.status}
                                </span>
                            </td>

                            <td>
                                {o.status === 'pending' && (
                                    <button
                                        onClick={() => handleClickPayback(o.id)}
                                        className="btn btn-success btn-sm"
                                    >
                                        Bayar / Cek
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </FrontLayout>
    );
}