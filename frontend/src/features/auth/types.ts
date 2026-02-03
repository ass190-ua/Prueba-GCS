export interface LoginCredentials {
    username: string; // Email
    password: string;
}

export interface AuthResponse {
    access_token: string;
    token_type: string;
}

export interface UserProfile {
    id: number;
    email: string;
    role: string;
}
