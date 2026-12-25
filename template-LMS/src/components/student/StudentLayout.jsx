import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

import StudentSidebar from './StudentSidebar'
import StudentTopbar from './StudentTopbar'
import './StudentLayout.css'

function StudentLayout({ children }) {

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  return (
    <div className={`student-layout ${sidebarOpen ? 'sidebar-open' : ''}`}>

      <StudentSidebar />

      {sidebarOpen && (
        <div
          className="student-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="student-main">

        <StudentTopbar
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="student-content">
          {children}
        </main>

      </div>

    </div>
  )
}

export default StudentLayout