import { useEffect } from 'react';
import AuthLayout from '@/Layouts/AuthLayout';
import InputError from '@/Components/InputError';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <AuthLayout>
            <Head title="Register" />

            <h2 style={{ color: '#1B5E20' }}>Daftar Akun</h2>
            <p className="mb-4" style={{ color: '#4E342E' }}>
                Buat akun untuk mulai membeli bibit 🌱
            </p>

            <form onSubmit={submit}>

                {/* NAME */}
                <div className="mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Nama Lengkap"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        style={{
                            borderRadius: 8,
                            borderColor: '#66BB6A'
                        }}
                    />
                    <InputError message={errors.name} className="text-danger small" />
                </div>

                {/* EMAIL */}
                <div className="mb-3">
                    <input
                        type="email"
                        className="form-control"
                        placeholder="Email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        style={{
                            borderRadius: 8,
                            borderColor: '#66BB6A'
                        }}
                    />
                    <InputError message={errors.email} className="text-danger small" />
                </div>

                {/* PASSWORD */}
                <div className="mb-3">
                    <input
                        type="password"
                        className="form-control"
                        placeholder="Password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        style={{
                            borderRadius: 8,
                            borderColor: '#66BB6A'
                        }}
                    />
                    {/* <span></span> */}
                    <InputError message={errors.password} className="text-danger small" />
                </div>

                {/* CONFIRM PASSWORD */}
                <div className="mb-3">
                    <input
                        type="password"
                        className="form-control"
                        placeholder="Konfirmasi Password"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        style={{
                            borderRadius: 8,
                            borderColor: '#66BB6A'
                        }}
                    />
                    <InputError message={errors.password_confirmation} className="text-danger small" />
                </div>

                {/* BUTTON */}
                <button
                    className="btn w-100"
                    disabled={processing}
                    style={{
                        background: '#2E7D32',
                        color: 'white',
                        borderRadius: 8
                    }}
                >
                    {processing ? 'Loading...' : 'Daftar'}
                </button>
            </form>

            {/* LOGIN LINK */}
            <div className="mt-3 text-center">
                <small>
                    Sudah punya akun?{' '}
                    <Link href={route('login')} style={{ color: '#2E7D32' }}>
                        Login
                    </Link>
                </small>
            </div>

        </AuthLayout>
    );
}