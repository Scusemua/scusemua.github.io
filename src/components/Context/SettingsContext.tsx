import React, { createContext, useContext, useState, useMemo, ReactNode } from "react";

export type CardStyle = 'dark-glass' | 'white';

interface SettingsContextType {
    rotationMultiplier: number;
    setRotationMultiplier: (value: number) => void;
    darkCardActionArea: boolean;
    setDarkCardActionArea: (value: boolean) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(
    undefined
);

export const DefaultRotationMultiplier: number = 5;
export const MaxRotationMultiplier: number = 100.0;
export const DefaultUseDarkCardActionArea: boolean = false;

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
    const [rotationMultiplier, setRotationMultiplier] = useState<number>(DefaultRotationMultiplier);
    const [darkCardActionArea, setDarkCardActionArea] = useState<boolean>(DefaultUseDarkCardActionArea);

    const value = useMemo(() => ({
        rotationMultiplier,
        setRotationMultiplier,
        darkCardActionArea,
        setDarkCardActionArea,
    }), [rotationMultiplier, darkCardActionArea, setRotationMultiplier, setDarkCardActionArea]);

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error("useSettings must be used within a SettingsProvider");
    }
    return context;
};
