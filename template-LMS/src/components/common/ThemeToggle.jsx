import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import './ThemeToggle.css'

function ThemeToggle() {

  const { theme, toggleTheme } = useTheme()

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
    >

      <span className={`theme-icon ${theme}`}>
        {theme === 'light' ? (
          <Sun size={21} />
        ) : (
          <Moon size={21} />
        )}
      </span>

    </button>
  )
}

export default ThemeToggle