import { apiFetch } from './api';
import type { AuthResponse, LoginCredentials, User } from '../types';

export type { AuthResponse, LoginCredentials };

export const authService = {
    login: (credentials: LoginCredentials, signal?: AbortSignal) =>
        apiFetch<AuthResponse>('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
            signal,
        }),

    getProfile: (token: string, signal?: AbortSignal) =>
        apiFetch<User>('/auth/profile', {
            method: 'GET',
            token,
            signal,
        }),
};