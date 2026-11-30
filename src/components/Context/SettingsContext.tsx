import React, { createContext, useContext, useState, useMemo, ReactNode } from "react";

export type CardStyle = 'dark-glass' | 'white';
export type ProjectCardStyle = 'white' | 'dark-glass';

interface SettingsContextType {
    rotationMultiplier: number;
    setRotationMultiplier: (value: number) => void;
    projectCardStyle: ProjectCardStyle;
    setProjectCardStyle: (value: ProjectCardStyle) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(
    undefined
);

export const DefaultRotationMultiplier: number = 5;
export const MaxRotationMultiplier: number = 100.0;
export const DefaultProjectCardStyle: ProjectCardStyle = 'white';

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
    const [rotationMultiplier, setRotationMultiplier] = useState<number>(DefaultRotationMultiplier);
    const [projectCardStyle, setProjectCardStyle] = useState<ProjectCardStyle>(DefaultProjectCardStyle);

    const value = useMemo(() => ({
        rotationMultiplier,
        setRotationMultiplier,
        projectCardStyle,
        setProjectCardStyle,
    }), [rotationMultiplier, projectCardStyle, setRotationMultiplier, setProjectCardStyle]);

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
