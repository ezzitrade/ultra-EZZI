import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import type { AppProps } from 'next/app';
import '../../app/globals.css'; // Import global styles from app directory

export default function App({ Component, pageProps }: AppProps) {
    const router = useRouter();
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        // Check admin auth for admin routes
        if (router.pathname.startsWith('/admin')) {
            if (router.pathname !== '/admin/login') {
                const token = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
                if (!token) {
                    router.push('/admin/login');
                }
            }
        }
        setIsReady(true);
    }, [router.pathname, router]);

    if (!isReady) return null;

    return <Component {...pageProps} />;
}
