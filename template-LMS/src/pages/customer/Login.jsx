
import { Link } from 'react-router-dom'

function Login() {
  return (
    <div className="auth-page">

      <div className="auth-card">

        <h1>Welcome Back!</h1>

        <p className="auth-description">
          Login to your Smart Tuition account.
        </p>

        <form>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <div className="auth-options">
            <label className="remember-label">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#forgot-password">
              Forgot Password?
            </a>
          </div>

          <button type="submit" className="auth-button">
            Login
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account?
          <Link to="/signup"> Sign Up</Link>
        </p>

      </div>

    </div>
  )
}

export default Login
