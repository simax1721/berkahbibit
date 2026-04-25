import { useEffect } from 'react';
import Checkbox from '@/Components/Checkbox';
import AuthLayout from '@/Layouts/AuthLayout';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post('/admin/login');
    };

    return (
        <AuthLayout>
            <Head title="Login" />

            <h1 style={{ color: '#1B5E20' }}>Halo Admin,</h1>
            <h2 className="mb-4 fw-bold" style={{ color: '#0D3B1E' }}>
                Login Sebagai admin !
            </h2>

            {status && (
                <div className="alert" style={{ background: '#A5D6A7' }}>
                    {status}
                </div>
            )}

            <form onSubmit={submit}>

                {/* EMAIL */}
                <div className="mb-3">
                    <input
                        type="email"
                        className="form-control"
                        placeholder="Email / Username"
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
                    <InputError message={errors.password} className="text-danger small" />
                </div>

                {/* REMEMBER */}
                <div className="d-flex justify-content-between mb-3">
                    <label className="small">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                        /> Ingat Saya
                    </label>

                    <Link href="#" className="small" style={{ color: '#2E7D32' }}>
                        Lupa Password?
                    </Link>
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
                    {processing ? 'Loading...' : 'Login'}
                </button>
            </form>

            <div className="mt-3 text-center">
                {/* <small>
                    Belum punya akun?{' '}
                    <Link href="/register" style={{ color: '#2E7D32' }}>
                        Daftar
                    </Link>
                </small> */}
            </div>
        </AuthLayout>
    );
}