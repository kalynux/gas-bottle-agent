import React, { createContext, useState, useContext } from 'react';

const userData: User = {
    id: 'user123',
    name: 'John Doe',
    address: '123 Main St',
    addressDescription: 'Around the house',
    phone1: '123-456-7890',
    otherPhones: ['987-654-3210', '654-734-8343'],
    bottles: [],
};

export interface GasBottle {
    id: string;
    name: string;
    brand: string;
    size: string;
    createdAt: string;
    lastUpdated: string;
    lastPrice?: number;
    duration?: number;
    image?: string;
}

interface User {
    id: string;
    name: string;
    address: string;
    addressDescription: string;
    phone1: string;
    otherPhones: string[];
    bottles: GasBottle[];
}

interface UserContextType {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(userData);

    return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};

export const useForm = () => {
    const [formData, setFormData] = useState(userData);
    const [isDirty, setIsDirty] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        setIsDirty(true);
    };

    const handlePhoneChange = (index: number, value: string) => {
        setFormData((prev) => {
            const newPhones = [...prev.otherPhones];
            newPhones[index] = value;
            return { ...prev, otherPhones: newPhones };
        });
        setIsDirty(true);
    };

    const addPhone = () => {
        if (formData.otherPhones.length < 5) {
            setFormData((prev) => ({ ...prev, otherPhones: [...prev.otherPhones, ''] }));
            setIsDirty(true);
        }
    };

    const removePhone = (index: number) => {
        setFormData((prev) => ({
            ...prev,
            otherPhones: prev.otherPhones.filter((_, i) => i !== index),
        }));
        setIsDirty(true);
    };

    const resetForm = () => {
        setFormData(userData);
        setIsDirty(false);
    };

    return { formData, handleChange, handlePhoneChange, addPhone, removePhone, isDirty, resetForm };
};
