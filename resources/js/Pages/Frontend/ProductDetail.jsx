import FrontLayout from '@/Layouts/FrontLayout';
import { Link, useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function ProductDetail({ product, ordercode }) {

    // return product;

    useEffect(() => {
        if (!product.embed_code) return;

        // hapus script lama kalau ada
        const oldScript = document.querySelector('script[src="https://www.tiktok.com/embed.js"]');
        if (oldScript) oldScript.remove();

        // inject ulang
        const script = document.createElement('script');
        script.src = "https://www.tiktok.com/embed.js";
        script.async = true;

        document.body.appendChild(script);
    }, [product.embed_code]);

    const { data, setData, post } = useForm({
        qty: 1
    });

    // console.log(product);


    const submit = () => {
        // post(`/checkout/${product.id}`);
    };

    return (
        <FrontLayout>

            <div className="row">

                {/* 🔹 LEFT + CENTER (DIGABUNG) */}
                <div className="col-md-8">

                    <div className="row">

                        {/* IMAGE */}
                        <div className="col-md-6">
                            <div style={{
                                height: '300px',
                                background: '#F1F8F4',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: 10
                            }}>
                                {product.image ? (
                                    <img
                                        src={`/storage/${product.image}`}
                                        style={{
                                            maxWidth: '100%',
                                            maxHeight: '100%',
                                            objectFit: 'contain'
                                        }}
                                    />
                                ) : (
                                    <span>No Image</span>
                                )}
                            </div>
                        </div>

                        {/* INFO */}
                        <div className="col-md-6">

                            <h5 style={{ color: '#1B5E20', fontWeight: 'bold' }}>
                                {product.name}
                            </h5>

                            <div style={{ color: '#2E7D32', fontWeight: 'bold' }}>
                                Rp {Number(product.price).toLocaleString()}
                            </div>

                            <div className="d-flex gap-2 my-2">
                                <span className="badge bg-secondary">Stok</span>
                                <span className={product.stock > 0 ? `badge bg-success` : 'badge bg-danger'}>
                                    {product.stock > 0 ? '✔ Tersedia' : 'Habis'}
                                    : {product.stock}
                                </span>
                            </div>

                            <div className="mb-2">
                                <small>Kategori</small><br />
                                <strong>
                                    {(product.category?.name || '-')
                                        .toLowerCase()
                                        .replace(/\b\w/g, l => l.toUpperCase())
                                    }
                                </strong>
                            </div>

                            <div className="d-flex gap-2 align-items-center mt-3">
                                <input
                                    type="number"
                                    min="1"
                                    value={data.qty}
                                    onChange={(e) => setData('qty', e.target.value)}
                                    className="form-control"
                                    style={{ width: '80px' }}
                                />


                                {product.stock > 0 ? (

                                    <>
                                        {data.qty > product.stock ? (
                                            <>
                                                <button
                                                    className="btn"
                                                    disabled
                                                    style={{ background: '#2E7D32', color: 'white' }}
                                                >
                                                    Beli Sekarang
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <Link
                                                    href={`/checkout?product_id=${product.id}&qty=${data.qty}`}
                                                    className="btn"
                                                    style={{ background: '#2E7D32', color: 'white' }}

                                                >
                                                    Beli Sekarang
                                                </Link>
                                            </>
                                        )}
                                    </>

                                ) : (<></>)}
                            </div>

                        </div>
                    </div>

                    {/* 🔥 DESKRIPSI (NYAMBUNG KE ATAS) */}
                    <div className="mt-4 p-3" style={{
                        background: '#F1F8F4',
                        borderRadius: 10
                    }}>
                        <h6 style={{ color: '#1B5E20' }}>
                            Deskripsi Produk
                        </h6>

                        <p className="small">
                            {product.description || 'Belum ada deskripsi'}
                        </p>
                    </div>

                </div>

                {/* 🔹 RIGHT */}
                <div className="col-md-4">

                    <div className="p-3 mb-3" style={{
                        background: '#F1F8F4',
                        borderRadius: 10
                    }}>
                        <h6 style={{ color: '#1B5E20' }}>
                            Tips Perawatan
                        </h6>

                        <ol className="small">
                            <li>Siram secara rutin</li>
                            <li>Pastikan terkena sinar matahari</li>
                            <li>Gunakan pupuk organik</li>
                            <li>Jaga kelembaban tanah</li>
                            <li>Hindari hama</li>
                        </ol>
                    </div>

                    {/* 🔥 TIKTOK */}
                    <div
                        dangerouslySetInnerHTML={{
                            __html: product.embed_code || ''
                        }}
                    />

                </div>

            </div>

        </FrontLayout>
    );
}