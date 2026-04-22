import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ products }) {
    return (
        <AdminLayout>

            <Head title='Produk' />
            <div className="flex justify-between mb-4">
                <h1 className="text-xl font-bold">Produk</h1>

                <Link
                    href="/admin/products/create"
                    className="btn btn-primary"
                >
                    + Tambah
                </Link>
            </div>

            <div className='card card-body'>
                <table className="table table-bordered table-hover table-striped">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="p-2">Nama</th>
                            <th className="p-2">Harga</th>
                            <th className="p-2">Stock</th>
                            <th className="p-2">Gambar</th>
                            <th className="p-2">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            <tr key={p.id} className="border-t">
                                <td className="p-2">{p.name}</td>
                                <td className="p-2">Rp {p.price}</td>
                                <td className="p-2">{p.stock}</td>
                                <td className="p-2"><img className='w-80' src={'/storage/' + p.image} alt="" /></td>
                                <td className="p-2 space-x-2">
                                    <Link
                                        href={`/admin/products/edit/${p.id}`}
                                        className="btn btn-warning"
                                    >
                                        Edit
                                    </Link>

                                    <Link
                                        href={`/admin/products/${p.id}`}
                                        method="delete"
                                        as="button"
                                        className="btn btn-danger"
                                    >
                                        Hapus
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}