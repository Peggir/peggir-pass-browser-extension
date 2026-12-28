import {createContext, type ReactNode, useCallback, useContext, useEffect, useState,} from "react";

type ToggleThemeFn = () => void;

type ThemeData = {
    isDark: boolean,
    toggleTheme: ToggleThemeFn
};

const themeKey = "theme";

const ThemeContext = createContext<ThemeData | null>(null);

export const useTheme = (): ThemeData => {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used within ThemeProvider");
    }

    return context;
}

type Props = {
    children: ReactNode;
};

export const ThemeProvider = ({children}: Props) => {
    const [isDark, setDark] = useState(() => localStorage.getItem(themeKey) === "dark");
    const toggleTheme: ToggleThemeFn = useCallback(() => setDark(prev => !prev), []);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDark);

        if (isDark) {
            localStorage.setItem(themeKey, "dark");
        } else {
            localStorage.removeItem(themeKey);
        }
    }, [isDark]);

    return (
        <ThemeContext.Provider
            value={{
                isDark,
                toggleTheme,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}