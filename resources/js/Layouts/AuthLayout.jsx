import { Link } from "@inertiajs/react";

export default function AuthLayout({ children }) {
    return (
        <div className="d-flex vh-100">

            {/* 🔹 LEFT - FORM */}
            <div
                className="col-md-4 d-flex flex-column justify-content-center px-5"
                style={{ background: '#F1F8F4' }}
            >
                {/* LOGO */}
                <Link href="/" className="mb-4 d-flex justify-content-center  gap-2 text-decoration-none">
                    <img
                        src="/logo.png"
                        alt="Logo"
                        style={{
                            width: "50%",
                            // height: 45,
                            objectFit: 'contain'
                        }}
                    />
                    {/* <div style={{ color: '#1B5E20', fontWeight: 'bold' }}>
                        BERKAH <br /> BIBIT ACEH
                    </div> */}
                </Link>

                {/* CONTENT */}
                {children}
            </div>

            {/* 🔹 RIGHT - BRANDING */}
            <div
                className="col-md-8 d-none d-md-flex flex-column justify-content-center align-items-center"
                style={{
                    background: 'linear-gradient(135deg, #4CAF50, #2E7D32, #0D3B1E)',
                    color: 'white'
                }}
            >

                <img
                    src="/logo.png"
                    alt="Logo"
                    style={{
                        width: 320,
                        height: 220,
                        objectFit: 'contain',
                        // background: '#A5D6A7',
                        borderRadius: 10,
                        padding: 20
                    }}
                />

                <h5 className="text-center fw-bold mt-4">
                    WEBSITE <br /> BERKAH BIBIT ACEH
                </h5>

                <small className="mt-5" style={{ opacity: 0.8 }}>
                    Managed by: @berkahbibitaceh2026
                </small>
            </div>

        </div>
    );
}