import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import type { User, AuthContextType } from '../types';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

function readStoredUser(): User | null {
    try {
        const savedUser = localStorage.getItem(USER_KEY);
        if (!savedUser) return null;
        return JSON.parse(savedUser) as User;
    } catch {
        localStorage.removeItem(USER_KEY);
        return null;
    }
}

function readStoredToken(): string | null {
    try {
        return localStorage.getItem(TOKEN_KEY) || null;
    } catch {
        return null;
    }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(readStoredUser);
    const [token, setToken] = useState<string | null>(readStoredToken);
    const [isLoading] = useState<boolean>(false);

    const login = useCallback((newToken: string, userData: User) => {
        setToken(newToken);
        setUser(userData);
        try {
            localStorage.setItem(TOKEN_KEY, newToken);
            localStorage.setItem(USER_KEY, JSON.stringify(userData));
        } catch {
            // Ignorar errores de cuota o modo privado restringido
        }
    }, []);

    const logout = useCallback(() => {
        setToken(null);
        setUser(null);
        try {
            localStorage.removeItem(TOKEN_KEY);
            localStorage.removeItem(USER_KEY);
        } catch {
            // Ignorar errores de almacenamiento
        }
    }, []);

    useEffect(() => {
        const handleStorageChange = (event: StorageEvent) => {
            if (event.key === TOKEN_KEY) {
                setToken(event.newValue || null);
            }
            if (event.key === USER_KEY) {
                setUser(readStoredUser());
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const isAuthenticated = Boolean(token && user);

    const value = useMemo<AuthContextType>(
        () => ({
            user,
            token,
            isAuthenticated,
            isLoading,
            login,
            logout,
        }),
        [user, token, isAuthenticated, isLoading, login, logout]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};