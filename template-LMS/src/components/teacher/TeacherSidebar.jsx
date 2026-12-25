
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
    { name: 'Reports', path: '/teacher/reports', icon: '📈' }
  ]

  return (
    <aside className="teacher-sidebar">

      <div className="sidebar-logo">
        <h2>Smart Tuition</h2>
        <p>Teacher Portal</p>
        
      </div>

      <div className="sidebar-menu">
        <p className="sidebar-label">MAIN MENU</p>

        {menuItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? 'sidebar-link active' : 'sidebar-link'
            }
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="sidebar-bottom">

        <p className="sidebar-label">ACCOUNT</p>

        <NavLink to="/teacher/profile" className="sidebar-link">
          <span>👤</span>
          <span>My Profile</span>
        </NavLink>

        <NavLink to="/login" className="sidebar-link logout-link">
          <span>🚪</span>
          <span>Logout</span>
        </NavLink>

      </div>

    </aside>
  )
}

export default TeacherSidebar
