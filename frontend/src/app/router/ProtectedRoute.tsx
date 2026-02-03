import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';

// [Feature: System] [Ticket: PAD-SYS-000-FE-T04]

export function ProtectedRoute() {
    const { token } = useAuth();

    // If there is no token (and thus no user loaded yet or failed), redirect to login
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // If token exists but user is null (still loading profile), we might show spinner
    // For now, we trust presence of token + http interceptor handling 401 to logout

    return <Outlet />;
}
