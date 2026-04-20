import React, { createContext, useState, useContext, useEffect, type ReactNode } from 'react';

export interface Alert {
    id: string;
    type: string;
    severity: string;
    location: string;
    description: string;
    timestamp: number;
    createdBy: string;
}

interface AlertContextType {
    alerts: Alert[];
    addAlert: (alert: Omit<Alert, 'id' | 'timestamp'>) => void;
    updateAlert: (id: string, data: Partial<Alert>) => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const AlertProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [alerts, setAlerts] = useState<Alert[]>([]);

    // Load from local storage on mount
    useEffect(() => {
        const storedAlerts = localStorage.getItem('mockAlerts');
        if (storedAlerts) {
            setAlerts(JSON.parse(storedAlerts));
        }

        // Listen for storage events to sync across tabs
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'mockAlerts' && e.newValue) {
                setAlerts(JSON.parse(e.newValue));
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const addAlert = (newAlertData: Omit<Alert, 'id' | 'timestamp'>) => {
        const newAlert: Alert = {
            ...newAlertData,
            id: Date.now().toString(),
            timestamp: Date.now(),
        };

        const updatedAlerts = [newAlert, ...alerts];
        setAlerts(updatedAlerts);
        localStorage.setItem('mockAlerts', JSON.stringify(updatedAlerts));
    };

    const updateAlert = (id: string, updatedData: Partial<Alert>) => {
        const updatedAlerts = alerts.map(alert =>
            alert.id === id ? { ...alert, ...updatedData } : alert
        );
        setAlerts(updatedAlerts);
        localStorage.setItem('mockAlerts', JSON.stringify(updatedAlerts));
    };

    return (
        <AlertContext.Provider value={{ alerts, addAlert, updateAlert }}>
            {children}
        </AlertContext.Provider>
    );
};

export const useAlerts = () => {
    const context = useContext(AlertContext);
    if (!context) {
        throw new Error('useAlerts must be used within an AlertProvider');
    }
    return context;
};
