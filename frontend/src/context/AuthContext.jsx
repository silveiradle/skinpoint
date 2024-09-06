import React, { createContext, useContext, useState, useEffect } from 'react';
import { getUser } from '../services/authService';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getUser().then(userData => {
            setLoading(false);
            setUser(userData);
        }).catch(() => {
            setLoading(false);
        });
    }, []);

    const logout = () => {
        setUser(null);
        window.location.href = 'http://localhost:3000/auth/logout';
    };

    return (
        <AuthContext.Provider value={{ user, loading, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}