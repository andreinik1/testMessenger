import React, { createContext, useContext, useEffect, useState } from 'react';
import { Users } from '@/types/users';
import { getUsers } from '@/api/users';

interface AuthContextType {
    currentUser: Users | null;
    setCurrentUser: (user: Users | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [currentUser, setCurrentUser] = useState<Users | null>(null);

    useEffect(() => {
        getUsers()
            .then(users => {
                const user = users.find((u) => u.id === 1) ?? null;
                setCurrentUser(user);
            })
            .catch(() => {
                setCurrentUser(null);
            });
    }, []);

    return (
        <AuthContext.Provider value={{ currentUser, setCurrentUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
