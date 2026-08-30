import { useEffect, useState } from 'react'

export function useSidebarTheme() {
  const [theme, setTheme] = useState<'red' | 'ivory'>('red')

  useEffect(() => {
    const saved = localStorage.getItem('sidebar-theme') as 'red' | 'ivory'
    if (saved) {
      setTheme(saved)
    }
  }, [])

  useEffect(() => {
    const handleThemeChange = () => {
      const saved = localStorage.getItem('sidebar-theme') as 'red' | 'ivory'
      if (saved) {
        setTheme(saved)
      }
    }
    window.addEventListener('sidebar-theme-changed', handleThemeChange)
    return () => window.removeEventListener('sidebar-theme-changed', handleThemeChange)
  }, [])

  const changeTheme = (newTheme: 'red' | 'ivory') => {
    setTheme(newTheme)
    localStorage.setItem('sidebar-theme', newTheme)
    window.dispatchEvent(new Event('sidebar-theme-changed'))
  }

  return { theme, changeTheme }
}
