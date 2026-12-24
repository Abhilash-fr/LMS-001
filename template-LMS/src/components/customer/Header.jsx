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
        <button className="login-btn">Login</button>
        <button className="signup-btn">Sign Up</button>
      </div>
    </header>
  )
}

export default Header
