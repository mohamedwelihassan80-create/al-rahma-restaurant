import React,{useEffect,useRef} from "react";

import React, { createContext, useState } from 'react';


export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  
    



function Input() {
  const inputRef = useRef(null)

  useEffect(()=> {
  inputRef.current.focus();
  },[]);

  function inputFocus(){
   inputRef.current.focus();
  
  }
  return (

    <>
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  
    <input ref={inputRef} className="bg-blue-400 p-2 border rounded-lg" />
    <button onClick={inputFocus}>Focus Input</button>
    </>

    
  )
}

export default Input;