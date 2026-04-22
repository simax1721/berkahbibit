import FrontLayout from '@/Layouts/FrontLayout';
import { useForm } from '@inertiajs/react';

export default function Checkout({ product }) {
    const { data, setData, post } = useForm({
        qty: 1,
        address: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(`/checkout/${product.id}`);
    };

    return (
        <FrontLayout>
            <h3>Checkout</h3>

            <div className="card p-3 mb-3">
                <h5>{product.name}</h5>
                <p>Rp {product.price}</p>
            </div>

            <form onSubmit={submit}>
                <input
                    type="number"
                    className="form-control mb-2"
                    value={data.qty}
                    onChange={(e) => setData('qty', e.target.value)}
                />

                <textarea
                    className="form-control mb-2"
                    placeholder="Alamat"
                    onChange={(e) => setData('address', e.target.value)}
                />

                <button className="btn btn-success">
                    Bayar
                </button>
            </form>
        </FrontLayout>
    );
}