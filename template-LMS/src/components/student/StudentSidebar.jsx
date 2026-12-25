
import { NavLink, useNavigate } from 'react-router-dom'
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
    <aside className="student-sidebar">

      <div className="student-sidebar-logo">
        <div className="student-logo-icon">S</div>
        <div>
          <h2>Smart Tuition</h2>
          <span>Student Portal</span>
        </div>
      </div>

      <div className="student-sidebar-menu">
        <p className="student-menu-label">MAIN MENU</p>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? 'student-nav-link active' : 'student-nav-link'
            }
          >
            <span className="student-nav-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="student-sidebar-bottom">
        <div className="student-sidebar-user">
          <div className="student-user-avatar">ST</div>
          <div>
            <h4>Student Name</h4>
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

    </aside>
  )
}

export default StudentSidebar
