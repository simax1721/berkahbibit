import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function Authenticated({ children }) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
    const { auth } = usePage().props;

    return (
        <div className="min-h-screen bg-light">

            {/* NAVBAR */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow">
                <div className="container">
                    <Link href="/" className="navbar-brand">
                        🌱 Berkah Bibit
                    </Link>

                    <div>
                        {!auth.user ? (
                            <Link href="/login" className="btn btn-light btn-sm">
                                Login
                            </Link>
                        ) : (
                            <div className="dropdown">
                                <button
                                    className="btn btn-light dropdown-toggle"
                                    data-bs-toggle="dropdown"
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
            </nav>

            {/* CONTENT */}
            <div className="container mt-4">
                {children}
            </div>
        </div>
    );
}