
import { NavLink } from 'react-router-dom'
import ThemeToggle from '../common/ThemeToggle'
import { FilePenLine } from 'lucide-react'
import './TeacherSidebar.css'

function TeacherSidebar() {
  const menuItems = [
    { name: 'Dashboard', path: '/teacher/dashboard' },
    { name: 'My Classes', path: '/teacher/classes' },
    { name: 'Students', path: '/teacher/students' },
    { name: 'Attendance', path: '/teacher/attendance' },
    { name: 'Timetable', path: '/teacher/timetable' },
    { name: 'Payments', path: '/teacher/payments' },
    { name: 'Reports', path: '/teacher/reports' },
    { name: 'Marks', path: '/teacher/marks' },
    { name: 'My Profile', path: '/teacher/profile' }
  ]

  return (
    <nav className="teacher-navbar">
      <div className="teacher-navbar-brand">
        <div className="teacher-logo-icon">S</div>
        <div>
          <h2>Smart Tuition</h2>
          <span>Teacher Portal</span>
        </div>
      </div>

      <div className="teacher-navbar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/teacher/dashboard'}
            className={({ isActive }) =>
              isActive ? 'teacher-nav-link active' : 'teacher-nav-link'
            }
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
          
        ))}
      </div>

      <div className="teacher-navbar-account">
        <ThemeToggle />

        <div className="teacher-navbar-user">
          <div className="teacher-user-avatar">T</div>
          <div className="teacher-user-info">
            <strong>Teacher Name</strong>
            <span>Teacher Account</span>
          </div>
        </div>

        <NavLink to="/login" className="teacher-logout-btn">
          Logout
        </NavLink>
      </div>
    </nav>
  )
}

export default TeacherSidebar


