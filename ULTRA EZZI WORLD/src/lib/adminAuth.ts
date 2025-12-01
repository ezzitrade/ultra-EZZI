import { GetServerSideProps } from 'next';

export const withAdminAuth = (gssp: GetServerSideProps): GetServerSideProps => {
    return async (context) => {
        const token = context.req.cookies.adminToken;

        if (!token) {
            return {
                redirect: {
                    destination: '/admin/login',
                    permanent: false,
                },
            };
        }

        return gssp(context);
    };
};

// Client-side check
export const checkAdminAuth = (): boolean => {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('adminToken');
};
