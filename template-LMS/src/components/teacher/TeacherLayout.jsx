import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

import TeacherSidebar from './TeacherSidebar'
import TeacherTopbar from './TeacherTopbar'
import './TeacherLayout.css'

function TeacherLayout({ children }) {

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  return (
    <div className="teacher-layout">

      <TeacherSidebar />

      {sidebarOpen && (
        <div
          className="teacher-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="teacher-main">

        <TeacherTopbar
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="teacher-content">
          {children}
        </main>

      </div>

    </div>
  )
}

export default TeacherLayout