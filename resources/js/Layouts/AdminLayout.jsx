import { Link, usePage } from '@inertiajs/react';

export default function AdminLayout({ children }) {
    const { url } = usePage();

    return (
        <div className="d-flex">
            {/* SIDEBAR */}
            <div className="bg-dark text-white p-3 vh-100" style={{ width: '250px' }}>
                <h4 className="mb-4">Admin Panel</h4>

                <ul className="nav flex-column">
                    <li className="nav-item">
                        <Link
                            href="/admin/dashboard"
                            className={`nav-link text-white ${url === '/admin/dashboard' ? 'active bg-primary rounded' : ''
                                }`}
                        >
                            Dashboard
                        </Link>
                    </li>

                    <li className="nav-item">
                        <Link
                            href="/admin/products"
                            className={`nav-link text-white ${url === '/admin/products' ? 'active bg-primary rounded' : ''
                                }`}
                        >
                            Produk
                        </Link>
                    </li>

                    <li className="nav-item">
                        <Link
                            href="/admin/orders"
                            className="nav-link text-white"
                        >
                            Transaksi
                        </Link>
                    </li>
                </ul>
            </div>

            {/* CONTENT */}
            <div className="flex-grow-1">
                {/* NAVBAR */}
                <nav className="navbar navbar-light bg-light px-4 shadow-sm">
                    <span className="navbar-brand mb-0 h5">Dashboard</span>

                    <Link
                        href="/admin/logout"
                        method="post"
                        as="button"
                        className="btn btn-danger btn-sm"
                    >
                        Logout
                    </Link>
                </nav>

                {/* MAIN */}
                <div className="container-fluid p-4">
                    {children}
                </div>
            </div>
        </div>
    );
}