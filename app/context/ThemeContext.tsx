import { error } from 'console';
import React, { ReactNode, useContext,createContext, useEffect,useState } from 'react'
import { useTheme as useNextTheme} from 'next-themes';

type ThemeContextType = {
  theme: string;
  navbarBg: string;
  setNavbarBg: (value: string) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({children} : {children : ReactNode}) => {
  const {theme} = useNextTheme();
  const [navbarBg,setNavbarBg] = useState("bg-light-gradient");

  useEffect(()=>{
    if (theme === "light") {
      setNavbarBg("bg-light-gradient");
    } else if (theme === "dark") {
      setNavbarBg("bg-dark-gradient");
    }
  },[theme])

  return (
    <ThemeContext.Provider value={{theme:theme || 'light', navbarBg, setNavbarBg }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const ustThemeContext = () => {
  const ctx = useContext(ThemeContext);
  if(!ctx) throw new Error("Theme not valid");
  return ctx;
}