import AdminLayout from '@/Layouts/AdminLayout';

export default function Dashboard({ widget }) {

    console.log(widget);



    return (
        <AdminLayout>
            <h3 className="mb-4">Dashboard</h3>

            <div className="row">
                <div className="col-md-4">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h6>Total Produk</h6>
                            <h3>{widget.produks}</h3>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h6>Total Order</h6>
                            <h3>{widget.orders}</h3>
                        </div>
                    </div>
                </div>

                {/* <div className="col-md-4">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h6>Pendapatan</h6>
                            <h3>Rp 10jt</h3>
                        </div>
                    </div>
                </div> */}
            </div>
        </AdminLayout>
    );
}