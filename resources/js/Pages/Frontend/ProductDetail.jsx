import FrontLayout from '@/Layouts/FrontLayout';
import { Link } from '@inertiajs/react';

export default function ProductDetail({ product }) {
    return (
        <FrontLayout>
            <div className="row">
                <div className="col-md-6">
                    <img
                        src={`/storage/${product.image}`}
                        className="img-fluid"
                    />
                </div>

                <div className="col-md-6">
                    <h3>{product.name}</h3>
                    <h4 className="text-success">Rp {product.price}</h4>


                    <Link
                        href={`/checkout/${product.id}`}
                        className="btn btn-success"
                    >
                        Pesan Sekarang
                    </Link>
                </div>
            </div>
            <p>{product.description}</p>
        </FrontLayout>
    );
}

