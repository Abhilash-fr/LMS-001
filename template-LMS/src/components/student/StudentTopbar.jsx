
import { useLocation } from 'react-router-dom'
import './StudentTopbar.css'

function StudentTopbar({ onMenuClick }) {
  const location = useLocation()

  const pageTitles = {
    '/student/dashboard': 'Dashboard',
    '/student/classes': 'My Classes',
    '/student/timetable': 'My Timetable',
    '/student/attendance': 'Attendance',
    '/student/payments': 'Payments',
    '/student/materials': 'Learning Materials',
    '/student/results': 'Results & Reports',
    '/student/profile': 'My Profile'
  }

  const currentTitle =
    pageTitles[location.pathname] || 'Student Portal'

  return (
    <header className="student-topbar">

      <div className="student-topbar-left">
        <button
          className="student-menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle navigation menu"
        >
          ☰S
        </button>
        <h2>{currentTitle}</h2>
        <p>Welcome back! Here's your learning overview.</p>
      </div>

      <div className="student-topbar-right">

        <input
          type="text"
          placeholder="Search..."
          className="student-search"
        />

        <button className="student-notification-btn">
          🔔
          <span className="student-notification-dot"></span>
        </button>

        <div className="student-topbar-profile">
          <div className="student-profile-avatar">ST</div>
          <div>
            <h4>Student Name</h4>
            <span>Student</span>
          </div>
        </div>

      </div>

    </header>
  )
}

export default StudentTopbar
