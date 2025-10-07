import React, { createContext, useContext, useEffect } from "react"

function useLocalStorage(key, initial) {
  const [value, setValue] = React.useState(() => {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : initial }
    catch { return initial }
  })
  React.useEffect(() => { localStorage.setItem(key, JSON.stringify(value)) }, [key, value])
  return [value, setValue]
}

const ThemeCtx = createContext()
export const useTheme = () => useContext(ThemeCtx)

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("theme", "light")
  useEffect(() => {
    const root = document.documentElement
    theme === "dark" ? root.classList.add("dark") : root.classList.remove("dark")
  }, [theme])
  return <ThemeCtx.Provider value={{ theme, setTheme }}>{children}</ThemeCtx.Provider>
}
