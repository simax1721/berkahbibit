import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function Index({ products, filters }) {

    const { data, setData } = useForm({
        search: filters.search || ''
    });

    const [loading, setLoading] = useState(false);

    // 🔥 AUTO SEARCH (3 detik)
    useEffect(() => {
        setLoading(true);

        const delay = setTimeout(() => {
            router.get('/admin/products', {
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
            <Head title='Produk' />

            {/* HEADER */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="fw-bold m-0">Manajemen Produk</h4>

                <Link
                    href="/admin/products/create"
                    className="btn btn-success"
                >
                    + Tambah Produk
                </Link>
            </div>

            {/* SEARCH */}
            <div className="mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Ketik untuk mencari produk..."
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
                                <th>Produk</th>
                                <th>Harga</th>
                                <th>Kategori</th>
                                <th>Stok</th>
                                <th>Gambar</th>
                                <th width="180">Aksi</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.data.length > 0 ? (
                                products.data.map((p) => (
                                    <tr key={p.id}>
                                        <td className="fw-semibold">{p.name}</td>

                                        <td>
                                            Rp {Number(p.price).toLocaleString()}
                                        </td>
                                        <td>
                                            {(p.category?.name || '-')
                                                .toLowerCase()
                                                .replace(/\b\w/g, l => l.toUpperCase())
                                            }
                                        </td>

                                        <td>
                                            <span className="badge bg-secondary">
                                                {p.stock}
                                            </span>
                                        </td>

                                        <td>
                                            {p.image && (
                                                <img
                                                    src={`/storage/${p.image}`}
                                                    style={{
                                                        width: '60px',
                                                        height: '60px',
                                                        objectFit: 'cover',
                                                        borderRadius: '8px'
                                                    }}
                                                />
                                            )}
                                        </td>

                                        <td>
                                            <div className="d-flex gap-2">
                                                <Link
                                                    href={`/admin/products/edit/${p.id}`}
                                                    className="btn btn-warning btn-sm"
                                                >
                                                    Edit
                                                </Link>

                                                <Link
                                                    href={`/admin/products/${p.id}`}
                                                    method="delete"
                                                    as="button"
                                                    className="btn btn-danger btn-sm"
                                                >
                                                    Hapus
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="text-center py-4">
                                        Produk tidak ditemukan
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    <div className="d-flex justify-content-between align-items-center mt-3 px-3 pb-3">

                        <small>
                            Menampilkan {products.from} - {products.to} dari {products.total} data
                        </small>

                        <div className="d-flex gap-1">
                            {products.links.map((link, index) => (
                                <button
                                    key={index}
                                    disabled={!link.url}
                                    onClick={() => link.url && router.visit(link.url, {
                                        preserveState: true,
                                        preserveScroll: true
                                    })}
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