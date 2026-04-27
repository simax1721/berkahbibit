import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Create({ categories }) {
    const { data, setData, post } = useForm({
        name: '',
        price: '',
        stock: '',
        category_id: null,
        description: '',
        embed_code: null,
        image: null,
    });

    const [preview, setPreview] = useState(null);

    const handleImage = (e) => {
        const file = e.target.files[0];
        setData('image', file);

        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        console.log(data);

        post('/admin/products', {
            forceFormData: true
        });
    };

    return (
        <AdminLayout>

            <Head title='Tambah Produk' />
            <h3>Tambah Produk</h3>

            <div className="card card-body shadow">
                <form onSubmit={submit} encType="multipart/form-data">
                    <input
                        className="form-control mb-2"
                        placeholder="Nama"
                        onChange={(e) => setData('name', e.target.value)}
                    />

                    <input
                        className="form-control mb-2"
                        placeholder="Harga"
                        onChange={(e) => setData('price', e.target.value)}
                    />

                    <input
                        className="form-control mb-2"
                        placeholder="Stock"
                        onChange={(e) => setData('stock', e.target.value)}
                    />

                    <select
                        className="form-control mb-2"
                        value={data.category_id ?? ''}
                        onChange={(e) => {
                            const val = e.target.value;
                            setData('category_id', val === '' ? null : parseInt(val));
                        }}
                    >
                        <option value="">-- Tanpa Kategori --</option>

                        {categories.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name}
                            </option>
                        ))}
                    </select>

                    <textarea
                        className="form-control mb-2"
                        placeholder="Deskripsi"
                        onChange={(e) => setData('description', e.target.value)}
                    />

                    <textarea
                        className="form-control mb-2"
                        placeholder="Embed Video"
                        onChange={(e) => setData('embed_code', e.target.value)}
                    />
                    {/* UPLOAD */}
                    <input
                        type="file"
                        className="form-control mb-2"
                        onChange={handleImage}
                    />


                    {/* PREVIEW */}
                    {preview && (
                        <img src={preview} className="mb-2" width="150" />
                    )}

                    <button className="btn btn-primary">Simpan</button>
                </form>
            </div>
        </AdminLayout>
    );
}