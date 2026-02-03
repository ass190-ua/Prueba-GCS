import { http } from '@/api/http';
import { LoginCredentials, AuthResponse, UserProfile } from '../types';

// [Feature: System] [Ticket: PAD-SYS-000-FE-T04]

export const authApi = {
    login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
        const { data } = await http.post<AuthResponse>('/auth/token', credentials, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });
        return data;
    },

    getMe: async (): Promise<UserProfile> => {
        const { data } = await http.get<UserProfile>('/users/me');
        return data;
    }
};
