
import { useLocation } from 'react-router-dom'
import './TeacherTopbar.css'

function TeacherTopbar({ onMenuClick }) {
  const location = useLocation()

  const pageTitles = {
    '/teacher/dashboard': 'Dashboard',
    '/teacher/classes': 'My Classes',
    '/teacher/students': 'Students',
    '/teacher/attendance': 'Attendance',
    '/teacher/timetable': 'Timetable',
    '/teacher/payments': 'Payments',
    '/teacher/reports': 'Reports',
    '/teacher/profile': 'My Profile',
  }

  const pageTitle =
    pageTitles[location.pathname] || 'Teacher Portal'

  return (
    <header className="teacher-topbar">

      <div className="topbar-left">
        <button
          className="teacher-menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>
        <h2>{pageTitle}</h2>
        <p>Welcome back! Manage your tuition activities.</p>
      </div>

      <div className="topbar-right">

        <div className="topbar-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search anything..."
          />
        </div>

        <button className="notification-btn" aria-label="Notifications">
          🔔
          <span className="notification-dot"></span>
        </button>

        <div className="teacher-profile">
          <div className="profile-avatar">T</div>
          <div className="profile-info">
            <h4>Teacher Name</h4>
            <span>Teacher</span>
          </div>
        </div>

      </div>

    </header>
  )
}

export default TeacherTopbar
