
import { NavLink, useNavigate } from 'react-router-dom'
import ThemeToggle from '../common/ThemeToggle'
import './StudentSidebar.css'

function StudentSidebar() {
  const navigate = useNavigate()

  const menuItems = [
    { name: 'Dashboard', path: '/student/dashboard', icon: '🏠' },
    { name: 'My Classes', path: '/student/classes', icon: '📚' },
    { name: 'My Timetable', path: '/student/timetable', icon: '🗓️' },
    { name: 'Attendance', path: '/student/attendance', icon: '✅' },
    { name: 'Payments', path: '/student/payments', icon: '💳' },
    { name: 'Learning Materials', path: '/student/materials', icon: '📖' },
    { name: 'Results & Reports', path: '/student/results', icon: '📊' },
    { name: 'My Profile', path: '/student/profile', icon: '👤' }
  ]

  return (
    <nav className="student-navbar">
      <div className="student-navbar-brand">
        <div className="student-logo-icon">S</div>
        <div>
          <h2>Smart Tuition</h2>
          <span>Student Portal</span>
        </div>
      </div>

      <div className="student-navbar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/student/dashboard'}
            className={({ isActive }) =>
              isActive ? 'student-nav-link active' : 'student-nav-link'
            }
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="student-navbar-account">
        <ThemeToggle />

        <div className="student-navbar-user">
          <div className="student-user-avatar">ST</div>
          <div className="student-user-info">
            <strong>Student Name</strong>
            <span>Student Account</span>
          </div>
        </div>

        <button
          className="student-logout-btn"
          onClick={() => navigate('/login')}
        >
          🚪 Logout
        </button>
      </div>
    </nav>
  )
}

export default StudentSidebar
