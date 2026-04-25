import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function Index({ orders, filters }) {

    const { data, setData } = useForm({
        search: filters.search || ''
    });

    const [loading, setLoading] = useState(false);

    // 🔥 AUTO SEARCH (3 detik)
    useEffect(() => {
        setLoading(true);

        const delay = setTimeout(() => {
            router.get('/admin/orders', {
                search: data.search
            }, {
                preserveState: true,
                replace: true,
                onFinish: () => setLoading(false)
            });
        }, 3000);

        return () => clearTimeout(delay);
    }, [data.search]);

    return (
        <AdminLayout>
            <Head title="Transaksi" />

            {/* HEADER */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="fw-bold m-0">Manajemen Transaksi</h4>
            </div>

            {/* SEARCH */}
            <div className="mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Cari kode order / nama user..."
                    value={data.search}
                    onChange={(e) => setData('search', e.target.value)}
                />
                {loading && <small className="text-muted">Mencari...</small>}
            </div>

            {/* TABLE */}
            <div className="card shadow-sm border-0">
                <div className="card-body p-0">
                    <table className="table table-striped table-bordered align-middle mb-0">
                        <thead style={{ background: '#2E7D32', color: 'white' }}>
                            <tr>
                                <th>Kode Order</th>
                                <th>User</th>
                                <th>Total Item</th>
                                <th>Total Harga</th>
                                <th>Status</th>
                                <th width="150">Aksi</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.data.length > 0 ? (
                                orders.data.map((o) => (
                                    <tr key={o.id}>
                                        <td className="fw-semibold">{o.order_code}</td>
                                        <td>{o.user?.name}</td>
                                        <td>
                                            <span className="badge bg-secondary">
                                                {o.items_count} item
                                            </span>
                                        </td>
                                        <td>
                                            Rp {Number(o.total_price).toLocaleString()}
                                        </td>
                                        <td>
                                            <span className={
                                                o.status === 'paid' ? 'badge bg-success' :
                                                    o.status === 'pending' ? 'badge bg-warning' :
                                                        o.status === 'draft' ? 'badge bg-secondary' :
                                                            'badge bg-danger'
                                            }>
                                                {o.status}
                                            </span>
                                        </td>
                                        <td>
                                            <Link
                                                href={`/admin/orders/${o.id}`}
                                                className="btn btn-info btn-sm"
                                            >
                                                Detail
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="text-center py-4">
                                        Tidak ada transaksi
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                    <div className="d-flex justify-content-between align-items-center mt-3 px-3 pb-3">

                        <small>
                            Menampilkan {orders.from} - {orders.to} dari {orders.total} data
                        </small>

                        <div className="d-flex gap-1">
                            {orders.links.map((link, index) => (
                                <button
                                    key={index}
                                    disabled={!link.url}
                                    onClick={() => link.url && router.visit(link.url)}
                                    className={`btn btn-sm ${link.active ? 'btn-success' : 'btn-outline-success'
                                        }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>

                    </div>
                </div>
            </div>

        </AdminLayout>
    );
}