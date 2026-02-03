import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { AuthLayout } from '@/app/layout/AuthLayout';
import { MainLayout } from '@/app/layout/MainLayout';
import { ProtectedRoute } from './ProtectedRoute';

// [Feature: System] [Ticket: PAD-SYS-000-FE-T04]

export function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes (Auth) */}
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={<LoginPage />} />
                </Route>

                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<MainLayout />}>
                        <Route path="/" element={<div>Dashboard Placeholder</div>} />
                        {/* Future routes will go here */}
                    </Route>
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
