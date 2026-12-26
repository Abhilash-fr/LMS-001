import { Link } from 'react-router-dom'
import ThemeToggle from '../common/ThemeToggle'


function Header() {
  return (
    <header className="header">
      
      <div className="logo">
        Smart Tuition
      </div>

      <nav className="navigation">
        <Link to="/">Home</Link>
        <Link to="/features">Features</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="customer-header-actions">

        <ThemeToggle />
        <div className="header-buttons">
        <Link to="/Login" className="login-btn">
          Login
        </Link>
        <Link to="/Signup" className="signup-btn">
          Sign Up
        </Link>
      </div>
      

      </div>
      
    </header>
  )
}

export default Header
