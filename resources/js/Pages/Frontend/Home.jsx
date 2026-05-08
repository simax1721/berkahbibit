import FrontLayout from '@/Layouts/FrontLayout';
import { Head, Link } from '@inertiajs/react';

export default function Home({ products }) {
    return (
        <FrontLayout>

            <Head title='Beranda' />

            {/* 🔹 HEADER */}
            <div className="mb-4">
                <h4 style={{ color: '#1B5E20', fontWeight: 'bold' }}>
                    🌱 Katalog Bibit
                </h4>
                <small style={{ color: '#4E342E' }}>
                    Temukan berbagai bibit tanaman terbaik untuk kebun Anda
                </small>
            </div>

            {/* 🔹 GRID PRODUK */}
            <div className="row">
                {products.map((p) => (
                    <div className="col-md-3 mb-4" key={p.id}>
                        <div
                            className="card h-100 border shadow-sm"
                            style={{
                                borderRadius: 12,
                                overflow: 'hidden',
                                transition: '0.2s'
                            }}
                        >

                            {/* IMAGE */}
                            <div
                                style={{
                                    // height: '180px',
                                    background: '#F1F8F4',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                {p.image ? (
                                    <img
                                        src={`/storage/${p.image}`}
                                        style={{
                                            maxHeight: '100%',
                                            maxWidth: '100%',
                                            objectFit: 'contain'
                                        }}
                                    />
                                ) : (
                                    <span style={{ color: '#81C784' }}>
                                        no image
                                    </span>
                                )}
                            </div>

                            {/* BODY */}
                            <div className="card-body text-center">

                                <h6
                                    className="mb-1"
                                    style={{ color: '#1B5E20' }}
                                >
                                    {p.name}
                                </h6>

                                <div
                                    className="fw-bold mb-3"
                                    style={{ color: '#2E7D32' }}
                                >
                                    Rp {Number(p.price).toLocaleString()}
                                </div>

                                <Link
                                    href={`/product/${p.id}`}
                                    className="btn w-100"
                                    style={{
                                        background: '#2E7D32',
                                        color: 'white',
                                        borderRadius: 8
                                    }}
                                >
                                    Lihat Produk
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </FrontLayout>
    );
}