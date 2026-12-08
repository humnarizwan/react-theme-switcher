import { createContext ,useContext,useEffect,useState,useMemo,useCallback } from "react";
const ThemeContext = createContext();
export function ThemeProvider ({children}) {

const [theme, setTheme] = useState(() => {
return localStorage.getItem('appTheme') || 'light'; });
 useEffect(() => {
localStorage.setItem('appTheme', theme);}, [theme]);

const toggleTheme = useCallback(() => {
setTheme((previousTheme) =>
previousTheme === 'light' ? 'dark' : 'light');}, []);

const contextValue = useMemo(() => {
return { theme,toggleTheme};
}, [theme, toggleTheme]);

 return (
 <ThemeContext.Provider value={contextValue}>
 {children}
 </ThemeContext.Provider>);}

  export function useTheme()
   { return useContext(ThemeContext); }
  