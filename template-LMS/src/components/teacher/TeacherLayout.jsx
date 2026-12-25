
import TeacherSidebar from './TeacherSidebar'
import TeacherTopbar from './TeacherTopbar'
import './TeacherLayout.css'

function TeacherLayout({ children }) {
  return (
    <div className="teacher-layout">

      <TeacherSidebar />

      <main className="teacher-main">

        <TeacherTopbar />

        <div className="teacher-content">
          {children}
        </div>

      </main>

    </div>
  )
}

export default TeacherLayout

