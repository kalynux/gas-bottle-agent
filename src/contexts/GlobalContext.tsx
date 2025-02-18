import React, { createContext, useContext, useState, useCallback, ReactNode, useLayoutEffect } from 'react';

// Define the shape of your global state
interface GlobalState {
    isMobileScreen: boolean;
}

// Define the shape of the context
interface GlobalContextType {
    state: GlobalState;
    updateState: <K extends keyof GlobalState>(key: K, value: GlobalState[K]) => void;
    resetState: () => void;
}

// Create the context
const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

// Initial state
const initialState: GlobalState = {
    isMobileScreen: false,
};

// Provider component
export const GlobalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, setState] = useState<GlobalState>(initialState);

    useLayoutEffect(() => {
        const handleResize = () => {
            setState((prevState) => ({ ...prevState, isMobileScreen: window.innerWidth < 768 }));
        };

        handleResize();

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const updateState = useCallback(
        <K extends keyof GlobalState>(key: K, value: GlobalState[K]) => {
            setState((prevState) => ({ ...prevState, [key]: value }));
        },
        []
    );

    const resetState = useCallback(() => {
        setState(initialState);
    }, []);

    return (
        <GlobalContext.Provider value={{ state, updateState, resetState }}>
            {children}
        </GlobalContext.Provider>
    );
};


export const useGlobalContext = (): GlobalContextType => {
    const context = useContext(GlobalContext);
    if (context === undefined) {
        throw new Error('useGlobalContext must be used within an GlobalProvider');
    }
    return context;
};
