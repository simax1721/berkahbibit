import AdminLayout from '@/Layouts/AdminLayout';
import { useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Edit({ product, categories }) {
    const { data, setData, post } = useForm({
        name: product.name,
        price: product.price,
        stock: product.stock,
        category: product.category,
        description: product.description || '',
        embed_code: product.embed_code || '',
        image: null,
    });

    const [preview, setPreview] = useState(
        product.image ? `/storage/${product.image}` : null
    );

    const handleImage = (e) => {
        const file = e.target.files[0];
        setData('image', file);

        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(`/admin/products/${product.id}`, {
            _method: 'put',
            forceFormData: true
        });
    };

    return (
        <AdminLayout>
            <h3>Edit Produk</h3>

            <div className="card card-body shadow">
                <form onSubmit={submit}>
                    <input
                        className="form-control mb-2"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                    />

                    <input
                        className="form-control mb-2"
                        value={data.price}
                        onChange={(e) => setData('price', e.target.value)}
                    />

                    <input
                        className="form-control mb-2"
                        value={data.stock}
                        onChange={(e) => setData('stock', e.target.value)}
                    />
                    <select
                        className="form-control mb-2"
                        value={data.category_id || ''}
                        onChange={(e) => setData('category_id', e.target.value)}
                    >
                        <option value="" disabled>-- Kategori --</option>

                        {categories.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name}
                            </option>
                        ))}
                    </select>

                    <textarea
                        className="form-control mb-2"
                        placeholder='Deskripsi'
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                    />

                    <textarea
                        className="form-control mb-2"
                        placeholder="Embed Video"
                        value={data.embed_code}
                        rows={7}
                        onChange={(e) => setData('embed_code', e.target.value)}
                    />

                    <input
                        type="file"
                        className="form-control mb-2"
                        onChange={handleImage}
                    />
                    {/* {errors.image && <div>{errors.image}</div>} */}

                    {preview && (
                        <img src={preview} width="150" className="mb-2" />
                    )}

                    <button className="btn btn-primary">Update</button>
                </form>
            </div>
        </AdminLayout>
    );
}