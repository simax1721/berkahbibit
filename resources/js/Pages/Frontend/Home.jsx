import FrontLayout from '@/Layouts/FrontLayout';
import { Link } from '@inertiajs/react';

export default function Home({ products }) {
    return (
        <FrontLayout>
            <h3 className="mb-4">Daftar Bibit</h3>

            <div className="row">
                {products.map((p) => (
                    <div className="col-md-3 mb-4" key={p.id}>
                        <div className="card h-100 shadow-sm">
                            {p.image && (
                                <img
                                    src={`/storage/${p.image}`}
                                    className="card-img-top"
                                    style={{ height: '200px', objectFit: 'cover' }}
                                />
                            )}

                            <div className="card-body">
                                <h6>{p.name}</h6>
                                <p>Rp {p.price}</p>

                                <Link
                                    href={`/product/${p.id}`}
                                    className="btn btn-success btn-sm w-100"
                                >
                                    Lihat
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </FrontLayout>
    );
}