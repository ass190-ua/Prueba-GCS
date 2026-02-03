import { Outlet } from 'react-router-dom';

// [Feature: System] [Ticket: PAD-SYS-000-FE-T04]

export function AuthLayout() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8">
                <Outlet />
            </div>
        </div>
    );
}
