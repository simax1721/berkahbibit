import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';

export default function Show({ order }) {

    const total = order.items.reduce((sum, i) => {
        return sum + (i.price * i.qty);
    }, 0);

    return (
        <AdminLayout>
            <Head title="Detail Transaksi" />

            {/* HEADER */}
            <div className="mb-4">
                <h4 className="fw-bold">Detail Transaksi</h4>
                <small className="text-muted">
                    {order.order_code}
                </small>
            </div>

            <div className="row">

                {/* 🔹 LEFT */}
                <div className="col-md-8">

                    <div className="card shadow-sm border-0 mb-3">
                        <div className="card-body">

                            <h6 className="fw-bold mb-3">Daftar Produk</h6>

                            <table className="table align-middle">
                                <thead>
                                    <tr>
                                        <th>Produk</th>
                                        <th>Harga</th>
                                        <th>Qty</th>
                                        <th>Subtotal</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {order.items.map(item => (
                                        <tr key={item.id}>

                                            <td className="d-flex align-items-center gap-2">
                                                {item.product?.image && (
                                                    <img
                                                        src={`/storage/${item.product.image}`}
                                                        style={{
                                                            width: 50,
                                                            height: 50,
                                                            objectFit: 'cover',
                                                            borderRadius: 6
                                                        }}
                                                    />
                                                )}
                                                <span>{item.product?.name}</span>
                                            </td>

                                            <td>
                                                Rp {Number(item.price).toLocaleString()}
                                            </td>

                                            <td>
                                                {item.qty}
                                            </td>

                                            <td className="fw-semibold text-success">
                                                Rp {Number(item.subtotal).toLocaleString()}
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                        </div>
                    </div>

                </div>

                {/* 🔹 RIGHT */}
                <div className="col-md-4">

                    <div className="card shadow-sm border-0 mb-3">
                        <div className="card-body">

                            <h6 className="fw-bold mb-3">Informasi Order</h6>

                            <div className="mb-2">
                                <strong>User:</strong><br />
                                {order.user?.name}
                            </div>

                            <div className="mb-2">
                                <strong>Email:</strong><br />
                                {order.user?.email}
                            </div>

                            <div className="mb-2">
                                <strong>Status:</strong><br />
                                <span className={
                                    order.status === 'paid' ? 'badge bg-success' :
                                        order.status === 'pending' ? 'badge bg-warning' :
                                            order.status === 'draft' ? 'badge bg-secondary' :
                                                'badge bg-danger'
                                }>
                                    {order.status}
                                </span>
                            </div>

                            <div className="mb-2">
                                <strong>Total Item:</strong><br />
                                {order.items.length} produk
                            </div>

                        </div>
                    </div>

                    <div className="card shadow-sm border-0">
                        <div className="card-body">

                            <h6 className="fw-bold mb-3">Ringkasan</h6>

                            <div className="d-flex justify-content-between">
                                <span>Subtotal</span>
                                <span>Rp {Number(total).toLocaleString()}</span>
                            </div>

                            <div className="d-flex justify-content-between">
                                <span>Pengiriman</span>
                                <span>-</span>
                            </div>

                            <hr />

                            <div className="d-flex justify-content-between fw-bold">
                                <span>Total</span>
                                <span className="text-success">
                                    Rp {Number(total).toLocaleString()}
                                </span>
                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </AdminLayout>
    );
}