import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import AuthLayout from '@/layouts/auth-layout';

type LoginForm = {
    email: string;
    password: string;
    remember: boolean;
};

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function LoginGoogle({ status }: LoginProps) {

    return (
        <AuthLayout
            title="Masuk ke Akun Anda"
            description="Masukkan email dan kata sandi Anda untuk masuk"
        >
            <Head title="Masuk" />

            <Button
                type="button"
                onClick={() => window.location.href = route('login.google.redirect')}
                className="
                w-full
                flex items-center justify-center
                gap-3
                bg-white
                border border-gray-300
                text-gray-900
                font-medium
                py-2
                rounded-lg
                hover:bg-gray-100
                transition
                duration-150
                cursor-pointer
                "
                style={{ minHeight: 44, maxWidth: 400 }}
            >
                <svg width="20" height="20" viewBox="0 0 20 20">
                    <g>
                        <path fill="#4285F4" d="M19.6 10.23c0-.68-.06-1.36-.17-2H10v3.78h5.48a4.7 4.7 0 0 1-2.06 3.09v2.56h3.32c1.95-1.8 3.08-4.46 3.08-7.43z" />
                        <path fill="#34A853" d="M10 20c2.7 0 4.97-.9 6.63-2.44l-3.32-2.56c-.92.62-2.1.99-3.31.99-2.55 0-4.71-1.73-5.48-4.06H1.12v2.6A10 10 0 0 0 10 20z" />
                        <path fill="#FBBC05" d="M4.52 12.93A5.98 5.98 0 0 1 4.01 10c0-.51.09-1 .16-1.93V5.47H1.12A10 10 0 0 0 0 10c0 1.61.39 3.15 1.12 4.53l3.4-2.6z" />
                        <path fill="#EA4335" d="M10 4.02c1.47 0 2.8.51 3.85 1.52l2.89-2.89A9.97 9.97 0 0 0 10 0C6.13 0 2.77 2.13 1.12 5.47l3.4 2.6C5.29 6.75 7.46 4.02 10 4.02z" />
                    </g>
                </svg>
                <span>Continue with Google</span>
            </Button>

            {status && (
                <div className="mb-4 text-center text-sm font-medium text-green-600">
                    {status}
                </div>
            )}
        </AuthLayout>
    );
}
