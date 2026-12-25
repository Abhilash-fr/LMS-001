import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <div className="logo">
        Smart Tuition
      </div>

      <nav className="navigation">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="header-buttons">
        <Link to="/login" className="login-btn">
          Login
        </Link>
        <Link to="/signup" className="signup-btn">
          Sign Up
        </Link>
      </div>
    </header>
  )
}

export default Header
