
import TeacherSidebar from './TeacherSidebar'
import './TeacherLayout.css'

function TeacherLayout({ children }) {
  return (
    <div className="teacher-layout">
      <TeacherSidebar />

      <main className="teacher-content">
        {children}
      </main>
    </div>
  )
}

export default TeacherLayout
