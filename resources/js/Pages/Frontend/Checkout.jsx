import FrontLayout from '@/Layouts/FrontLayout';
import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Trash2Fill } from 'react-bootstrap-icons';

export default function Checkout({ order }) {

    const items = order?.items || [];

    const { post, data, setData } = useForm();

    const [qtyState, setQtyState] = useState(
        Object.fromEntries(items.map(i => [i.id, i.qty]))
    );

    // 🔹 UPDATE QTY
    let updateQty = (itemId, value) => {
        if (value < 1) return;

        // console.log(value);


        // update UI (instant)
        setQtyState(prev => ({
            ...prev,
            [itemId]: value
        }));

        // kirim ke backend TANPA reload
        router.post(`/checkout/update-item/${itemId}`, { qty: value }, {
            // data: { qty: value },
            preserveScroll: true,
            preserveState: true,
            replace: true
        });
    };

    // 🔹 TOTAL REALTIME
    const total = items.reduce((sum, i) => {
        return sum + (i.price * (qtyState[i.id] || i.qty));
    }, 0);

    const deleteItem = (itemId) => {

        // 🔹 hapus dari UI langsung (biar smooth)
        setQtyState(prev => {
            const newState = { ...prev };
            delete newState[itemId];
            return newState;
        });

        // 🔹 kirim ke backend
        router.post(`/checkout/delete-item/${itemId}`, {}, {
            preserveScroll: true,
            preserveState: true,
            replace: true
        });
    };

    const submit = (e) => {
        e.preventDefault();
        router.post('/checkout', { 'order_id': order.id });
    };

    return (
        <FrontLayout>

            {/* STEP */}
            {/* <div className="mb-4 fw-bold" style={{ color: '#1B5E20' }}>
                KERANJANG BELANJA → RINCIAN PEMBAYARAN → PESANAN SUKSES
            </div> */}

            <div className="row">

                {/* LEFT */}
                <div className="col-md-8">

                    <div className="card p-3 mb-3">

                        {/* HEADER */}
                        <div className="row fw-bold border-bottom pb-2 mb-2">
                            <div className="col-md-4">Produk</div>
                            <div className="col-md-2">Harga</div>
                            <div className="col-md-2">Jumlah</div>
                            <div className="col-md-4">Subtotal</div>
                        </div>

                        {/* ITEMS */}
                        {items.map(item => (
                            <div key={item.id} className="row align-items-center mb-2">

                                {/* IMAGE */}
                                <div className="col-md-4 d-flex align-items-center gap-2">
                                    <div style={{
                                        width: 60,
                                        height: 60,
                                        background: '#F1F8F4'
                                    }}>
                                        {item.product?.image && (
                                            <img
                                                src={`/storage/${item.product.image}`}
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                        )}
                                    </div>

                                    <small>{item.product?.name}</small>
                                </div>

                                {/* PRICE */}
                                <div className="col-md-2">
                                    Rp {Number(item.price).toLocaleString()}
                                </div>

                                {/* QTY */}
                                <div className="col-md-2">
                                    {order.status === 'draft' ? (
                                        <div className="d-flex align-items-center gap-2">

                                            <button
                                                className="btn btn-sm btn-success"
                                                onClick={() => updateQty(item.id, qtyState[item.id] - 1)}
                                            >
                                                -
                                            </button>

                                            <span style={{ minWidth: '20px', textAlign: 'center' }}>
                                                {qtyState[item.id]}
                                            </span>

                                            <button
                                                className="btn btn-sm btn-success"
                                                onClick={() => updateQty(item.id, qtyState[item.id] + 1)}
                                            >
                                                +
                                            </button>

                                        </div>
                                    ) : (
                                        <span>{item.qty}</span>
                                    )}
                                </div>

                                {/* SUBTOTAL */}
                                <div className="col-md-4 fw-bold text-success d-flex justify-content-between align-items-center">

                                    <span>
                                        Rp {Number(item.price * (qtyState[item.id] || item.qty)).toLocaleString()}
                                    </span>

                                    {order.status === 'draft' && (
                                        <button
                                            className="btn btn-sm btn-outline-danger ms-2"
                                            onClick={() => deleteItem(item.id)}
                                        >
                                            <Trash2Fill />
                                        </button>
                                    )}
                                </div>



                            </div>
                        ))}

                    </div>

                    {/* ADDRESS */}
                    {/* <div className="card p-3">
                        <h6>Alamat Pengiriman</h6>
                        <textarea
                            className="form-control"
                            placeholder="Masukkan alamat lengkap..."
                            disabled={order.status !== 'draft'}
                            onChange={(e) => setData('address', e.target.value)}
                        />
                    </div> */}

                </div>

                {/* RIGHT */}
                <div className="col-md-4">

                    <div className="card p-3">

                        <h6>Total Keranjang</h6>

                        <div className="d-flex justify-content-between">
                            <span>Subtotal</span>
                            <span>Rp {Number(total).toLocaleString()}</span>
                        </div>

                        <div className="d-flex justify-content-between">
                            <span>Pengiriman</span>
                            <span>-</span>
                        </div>

                        <hr />

                        <div className="d-flex justify-content-between fw-bold">
                            <span>Total</span>
                            <span>Rp {Number(total).toLocaleString()}</span>
                        </div>

                        {order.status === 'draft' && (
                            <button
                                onClick={submit}
                                className="btn mt-3"
                                style={{
                                    background: '#2E7D32',
                                    color: 'white'
                                }}
                            >
                                Lanjutkan Pembayaran
                            </button>
                        )}

                    </div>

                </div>

            </div>

        </FrontLayout>
    );
}