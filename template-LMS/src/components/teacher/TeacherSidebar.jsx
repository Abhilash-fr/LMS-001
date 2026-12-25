import { NavLink } from 'react-router-dom'
import './TeacherSidebar.css'

function TeacherSidebar() {
  const menuItems = [
    { name: 'Dashboard', path: '/teacher/dashboard', icon: '📊' },
    { name: 'My Classes', path: '/teacher/classes', icon: '📚' },
    { name: 'Students', path: '/teacher/students', icon: '👨‍🎓' },
    { name: 'Attendance', path: '/teacher/attendance', icon: '📋' },
    { name: 'Timetable', path: '/teacher/timetable', icon: '📅' },
    { name: 'Payments', path: '/teacher/payments', icon: '💳' },
    { name: 'Reports', path: '/teacher/reports', icon: '📈' },
  ]

  return (
    <aside className="teacher-sidebar">

      <div className="teacher-logo">
        <div className="logo-icon">S</div>
        <div>
          <h2>Smart Tuition</h2>
          <span>Teacher Portal</span>
        </div>
      </div>

      <div className="sidebar-menu">
        <p className="menu-heading">MAIN MENU</p>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? 'sidebar-link active' : 'sidebar-link'
            }
          >
            <span className="menu-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="sidebar-bottom">
        <NavLink to="/teacher/profile" className="sidebar-link">
          <span className="menu-icon">👤</span>
          <span>My Profile</span>
        </NavLink>

        <NavLink to="/login" className="sidebar-link">
          <span className="menu-icon">↪️</span>
          <span>Logout</span>
        </NavLink>
      </div>

    </aside>
  )
}

export default TeacherSidebar
