import FrontLayout from '@/Layouts/FrontLayout';
import { useEffect } from 'react';

export default function Payment({ order, clientKey }) {

    useEffect(() => {
        window.snap.pay(order.midtrans_snap_token, {
            onSuccess: function (result) {
                window.location.href = '/orders';
            },
            onPending: function (result) {
                window.location.href = '/orders';
            },
            onError: function (result) {
                alert('Pembayaran gagal');
            },
            onClose: function () {
                alert('Kamu menutup popup');
            }
        });
    }, []);

    return (
        <FrontLayout>
            <h3>Memproses pembayaran...</h3>
        </FrontLayout>
    );
}