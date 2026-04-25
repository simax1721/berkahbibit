import AdminLayout from '@/Layouts/AdminLayout';
import {
    LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell,
    Legend
} from 'recharts';

export default function Dashboard({ widget, chart, status }) {

    const COLORS = ['#2E7D32', '#FBC02D', '#9E9E9E', '#ff0000'];

    const pieData = [
        { name: 'Paid', value: status.paid || 0.01 },
        { name: 'Pending', value: status.pending || 0.01 },
        { name: 'Draft', value: status.draft || 0.01 },
        { name: 'Expired', value: status.expired || 0.01 },
    ];

    return (
        <AdminLayout>

            <h3 className="mb-4">Dashboard</h3>

            {/* 🔹 CARDS */}
            <div className="row mb-4">
                <div className="col-md-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-body">
                            <h6>Total Produk</h6>
                            <h3>{widget.produks}</h3>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-body">
                            <h6>Total Order</h6>
                            <h3>{widget.orders}</h3>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">

                {/* 🔹 LINE CHART */}
                <div className="col-md-8">
                    <div className="card shadow-sm border-0 p-3">
                        <h6 className="mb-3">Transaksi 7 Hari Terakhir</h6>

                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={chart}>
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Line type="monotone" dataKey="total" strokeWidth={3} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 🔹 PIE CHART */}
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 p-3">
                        <h6 className="mb-3">Status Order</h6>

                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    dataKey="value"
                                    nameKey="name"
                                    outerRadius={100}
                                    label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell
                                            key={index}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>
                                <Legend />
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>

        </AdminLayout>
    );
}