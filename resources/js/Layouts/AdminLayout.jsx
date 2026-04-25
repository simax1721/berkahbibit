import { Link, usePage } from '@inertiajs/react';
import { CashStack, GraphDown, GraphUpArrow, Tree, TreeFill } from 'react-bootstrap-icons';

export default function AdminLayout({ children }) {
    const { url } = usePage();

    const isActive = (path) => url.startsWith(path);

    return (
        <div className="d-flex">

            {/* 🔹 SIDEBAR (PUTIH) */}
            <div
                className="p-3 border-end position-fixed"
                style={{
                    width: '250px',
                    height: '100vh',
                    background: '#FFFFFF',
                    top: 0,
                    left: 0,
                    overflowY: 'auto'
                }}
            >
                {/* LOGO */}
                <div className="d-flex align-items-center gap-2 mb-4">
                    <img
                        src="/logo.png"
                        style={{ width: 35, height: 35 }}
                    />
                    <div style={{ color: '#1B5E20' }}>
                        <strong>Admin</strong><br />
                        <small>Berkah Bibit</small>
                    </div>
                </div>

                {/* MENU */}
                <ul className="nav flex-column gap-1">

                    <li>
                        <Link
                            href="/admin/dashboard"
                            className={`nav-link d-flex gap-3 align-items-center ${isActive('/admin/dashboard') ? 'active-menu' : ''}`}
                        >
                            <GraphUpArrow /> <div>Dashboard</div>
                        </Link>
                    </li>

                    <li>
                        <Link
                            href="/admin/products"
                            className={`nav-link d-flex gap-3 align-items-center ${isActive('/admin/products') ? 'active-menu' : ''}`}
                        >
                            <TreeFill /> <div>Produk</div>
                        </Link>
                    </li>

                    <li>
                        <Link
                            href="/admin/orders"
                            className={`nav-link d-flex gap-3 align-items-center ${isActive('/admin/orders') ? 'active-menu' : ''}`}
                        >
                            <CashStack /> <div className="">Transaksi</div>
                        </Link>
                    </li>

                </ul>
            </div>

            {/* 🔹 CONTENT */}
            <div
                className="flex-grow-1"
                style={{ marginLeft: '250px' }}
            >

                {/* 🔹 NAVBAR (HIJAU) */}
                <nav
                    className="navbar px-4 shadow-sm d-flex justify-content-between"
                    style={{
                        background: 'linear-gradient(90deg, #2E7D32, #1B5E20)',
                        color: 'white'
                    }}
                >
                    <span style={{ fontWeight: 'bold' }}>
                        Admin Dashboard
                    </span>

                    <Link
                        href="/admin/logout"
                        method="post"
                        as="button"
                        className="btn btn-sm"
                        style={{
                            background: '#fff',
                            color: '#000'
                        }}
                    >
                        Logout
                    </Link>
                </nav>

                {/* MAIN */}
                <div
                    className="p-4 min-h-screen"
                    style={{
                        background: '#F1F8F4',
                        // minHeight: '100vh'
                    }}
                >
                    {children}
                </div>

            </div>

            {/* 🔥 STYLE */}
            <style>
                {`
                    .nav-link {
                        border-radius: 8px;
                        padding: 8px 12px;
                        color: #1B5E20;
                        transition: 0.2s;
                    }

                    .nav-link:hover {
                        background: #E8F5E9;
                    }

                    .active-menu {
                        background: #2E7D32 !important;
                        color: white !important;
                        font-weight: bold;
                    }
                `}
            </style>

        </div>
    );
}