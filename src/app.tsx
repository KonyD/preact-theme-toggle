import { useEffect } from 'preact/hooks';
import './app.css'
import { useThemeStore } from './lib/useThemeStore'

export function App() {
  const { theme, toggleTheme } = useThemeStore();
  
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <>
      <div>
        <button onClick={toggleTheme}>toggle theme</button>
      </div>
    </>
  )
}
