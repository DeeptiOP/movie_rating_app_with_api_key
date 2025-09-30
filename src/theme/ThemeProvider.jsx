import React, { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }){
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('theme_pref')
      if(saved) return saved
      if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
    } catch(e){}
    return 'light'
  })

  useEffect(()=>{
    try { localStorage.setItem('theme_pref', theme) } catch(e){}
    const root = document.documentElement
    if(theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
  }, [theme])

  function toggle(){ setTheme(t => t === 'dark' ? 'light' : 'dark') }

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}

export function useTheme(){ return useContext(ThemeContext) }
