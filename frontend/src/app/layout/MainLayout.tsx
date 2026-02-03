import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';
import { Button } from '@/components/ui/button';

// [Feature: System] [Ticket: PAD-SYS-000-FE-T04]

export function MainLayout() {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar Placeholder */}
            <aside className="w-64 bg-white border-r px-4 py-6">
                <h1 className="text-2xl font-bold text-primary mb-8">Padel System</h1>
                <nav className="space-y-2">
                    <Button variant="ghost" className="w-full justify-start">Dashboard</Button>
                    <Button variant="ghost" className="w-full justify-start">Reservations</Button>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white border-b h-16 flex items-center justify-between px-6">
                    <h2 className="text-xl font-semibold">Welcome, {user?.email}</h2>
                    <Button variant="outline" onClick={handleLogout}>Logout</Button>
                </header>

                <main className="flex-1 overflow-auto p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
