import React, { createContext, useContext, useState, useEffect } from 'react';
import { DB } from '../services/db';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const cu = DB.getCurrentUser();
        if (cu) setUser(cu);
        setLoading(false);
    }, []);

    const login = (email, password) => {
        const u = DB.getUserByEmail(email);
        if (u && u.password === password) {
            DB.setCurrentUser(u);
            setUser(u);
            return true;
        }
        return false;
    };

    const signup = (userData) => {
        if (DB.getUserByEmail(userData.email)) return null;
        const newUser = DB.addUser(userData);
        DB.setCurrentUser(newUser);
        setUser(newUser);
        return newUser;
    };

    const logout = () => {
        DB.logout();
        setUser(null);
    };

    const updateUser = (id, updates) => {
        const updated = DB.updateUser(id, updates);
        if (updated) {
            DB.setCurrentUser(updated);
            setUser(updated);
        }
        return updated;
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
