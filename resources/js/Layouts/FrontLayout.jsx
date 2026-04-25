import { Link, usePage } from '@inertiajs/react';
import { CartDash, CartDashFill, Facebook, Instagram, Tiktok } from 'react-bootstrap-icons';

export default function FrontLayout({ children }) {
    const { auth } = usePage().props;

    return (
        <div>

            {/* 🔹 TOP BAR */}
            <div
                className="border-bottom small"
                style={{ background: '#1B5E20', color: 'white' }}
            >
                <div className="container d-flex justify-content-between align-items-center py-1">

                    <div>
                        berkahbibitaceh@gmail.com | 08xx-xxxx-xxxx
                    </div>

                    <div className="d-flex align-items-center gap-3">

                        {/* SOCIAL */}
                        <Link className='text-white'>
                            <Tiktok size={14} />
                        </Link>
                        <Link className='text-white'>
                            <Facebook size={14} />
                        </Link>
                        <Link className='text-white'>
                            <Instagram size={14} />
                        </Link>

                        {/* AUTH */}
                        {!auth.user ? (
                            <Link
                                href="/login"
                                className='btn btn-sm fw-bolder'
                                style={{
                                    background: '#fff',
                                    color: '#000'
                                }}
                            >
                                Login
                            </Link>
                        ) : (
                            <div className="dropdown">
                                <button
                                    className="btn btn-sm dropdown-toggle"
                                    data-bs-toggle="dropdown"
                                    style={{
                                        background: '#fff',
                                        color: '#000'
                                    }}
                                >
                                    {auth.user.name}
                                </button>

                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li>
                                        <Link className="dropdown-item" href="/profile">
                                            Profil
                                        </Link>
                                    </li>

                                    <li>
                                        <Link className="dropdown-item" href="/orders">
                                            Pesanan Saya
                                        </Link>
                                    </li>

                                    <li><hr /></li>

                                    <li>
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="dropdown-item text-danger"
                                        >
                                            Logout
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* 🔹 NAVBAR */}
            <nav className="navbar navbar-expand-lg shadow-sm" style={{ background: '#FFFFFF' }}>
                <div className="container">

                    {/* LOGO */}
                    <Link href="/" className="navbar-brand d-flex align-items-center gap-2">
                        <img
                            src="/logo.png"
                            alt="logo"
                            style={{ width: 40, height: 40, objectFit: 'contain' }}
                        />
                        <span style={{ color: '#1B5E20', fontWeight: 'bold' }}>
                            BERKAH BIBIT ACEH
                        </span>
                    </Link>

                    {/* SEARCH */}
                    <div className="flex-grow-1 mx-4">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Cari produk bibit disini..."
                            style={{
                                borderRadius: 8,
                                borderColor: '#66BB6A'
                            }}
                        />
                    </div>

                    {/* MENU */}
                    <div className="d-flex align-items-center gap-3">
                        <Link
                            href="/"
                            style={{ color: '#2E7D32', textDecoration: 'none', fontWeight: 500 }}
                        >
                            Katalog
                        </Link>

                        <Link
                            href="/orders"
                            style={{
                                background: '#2E7D32',
                                color: 'white',
                                padding: '6px 12px',
                                borderRadius: 8,
                                textDecoration: 'none'
                            }}
                            className='d-flex align-items-center gap-2'

                        >
                            <CartDashFill /> Keranjang
                        </Link>
                    </div>
                </div>
            </nav>

            {/* 🔹 CONTENT */}
            <div className="container mt-4">
                {children}
            </div>

        </div>
    );
}