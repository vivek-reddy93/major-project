import React, { createContext, useState, useContext, useEffect, type ReactNode } from 'react';

interface User {
    username: string;
    role: 'Admin' | 'User';
}

interface MockAuthContextType {
    user: User | null;
    login: (username: string, pass: string) => Promise<boolean>;
    register: (username: string, pass: string) => Promise<boolean>;
    signOut: () => void;
    isAuthenticated: boolean;
}

const MockAuthContext = createContext<MockAuthContextType | undefined>(undefined);

export const MockAuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('mockUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = async (username: string, pass: string): Promise<boolean> => {
        await new Promise(resolve => setTimeout(resolve, 500)); // Mock delay

        // 1. Check Hardcoded Admin
        if (username === 'vivek' && pass === 'vivekreddy') {
            const userData: User = { username, role: 'Admin' };
            setUser(userData);
            localStorage.setItem('mockUser', JSON.stringify(userData));
            return true;
        }

        // 2. Check Registered Users
        const storedUsersStr = localStorage.getItem('registeredUsers');
        const storedUsers = storedUsersStr ? JSON.parse(storedUsersStr) : {};

        if (storedUsers[username] && storedUsers[username] === pass) {
            const userData: User = { username, role: 'User' };
            setUser(userData);
            localStorage.setItem('mockUser', JSON.stringify(userData));
            return true;
        }

        return false;
    };

    const register = async (username: string, pass: string): Promise<boolean> => {
        await new Promise(resolve => setTimeout(resolve, 500));

        const storedUsersStr = localStorage.getItem('registeredUsers');
        const storedUsers = storedUsersStr ? JSON.parse(storedUsersStr) : {};

        if (storedUsers[username] || username === 'vivek') {
            return false; // User already exists
        }

        storedUsers[username] = pass;
        localStorage.setItem('registeredUsers', JSON.stringify(storedUsers));

        // Auto-login after register
        const userData: User = { username, role: 'User' };
        setUser(userData);
        localStorage.setItem('mockUser', JSON.stringify(userData));
        return true;
    };

    const signOut = () => {
        setUser(null);
        localStorage.removeItem('mockUser');
    };

    return (
        <MockAuthContext.Provider value={{ user, login, register, signOut, isAuthenticated: !!user }}>
            {children}
        </MockAuthContext.Provider>
    );
};

export const useMockAuth = () => {
    const context = useContext(MockAuthContext);
    if (!context) {
        throw new Error('useMockAuth must be used within a MockAuthProvider');
    }
    return context;
};
