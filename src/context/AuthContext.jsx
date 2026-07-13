import { createContext, useContext, useState, useEffect } from 'react';
import { admin, employees } from '../data/user';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {
        try {
            const storedUser = localStorage.getItem("user");
            if (!storedUser) return null;
            const parsed = JSON.parse(storedUser);

            // Re-hydrate from source data so stale localStorage fields
            // (e.g. a missing/broken profile URL) are always overwritten
            // by the latest values from user.jsx on every page load.
            const freshSource = parsed.role === 'admin'
                ? admin
                : employees.find(e => e.id === parsed.id);

            return freshSource ? { ...parsed, ...freshSource } : parsed;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem('user', JSON.stringify(user));
        } else {
            localStorage.removeItem('user');
        }
    }, [user]);

    const login = (userData) => {
        setUser(userData)
    }

    const logout = () => {
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export default function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
}