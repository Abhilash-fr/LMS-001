
import StudentSidebar from './StudentSidebar'
import './StudentLayout.css'

function StudentLayout({ children }) {
  return (
    <div className="student-layout">
      <StudentSidebar />

      <main className="student-content">
        {children}
      </main>
    </div>
  )
}

export default StudentLayout
