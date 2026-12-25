
import TeacherLayout from '../../components/teacher/TeacherLayout'
import './TeacherDashboard.css'

function TeacherDashboard() {

  const statistics = [
    { title: 'Total Students', value: '240', icon: '👨‍🎓', color: 'blue' },
    { title: 'Active Classes', value: '12', icon: '📚', color: 'purple' },
    { title: 'Attendance Rate', value: '85%', icon: '📋', color: 'green' },
    { title: 'Upcoming Classes', value: '08', icon: '📅', color: 'orange' },
  ]

  return (
    <TeacherLayout>

      <div className="dashboard-welcome">
        <h2>Good Morning, Teacher! 👋</h2>
        <p>Here is what's happening with your tuition classes today.</p>
      </div>

      <div className="statistics-grid">

        {statistics.map((item) => (
          <div className="stat-card" key={item.title}>

            <div className={`stat-icon ${item.color}`}>
              {item.icon}
            </div>

            <div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>

          </div>
        ))}

      </div>

      <div className="dashboard-sections">

        <section className="dashboard-panel">
          <h3>Recent Activities</h3>

          <div className="activity-item">
            <span>👨‍🎓</span>
            <div>
              <strong>New student registered</strong>
              <p>A student joined your Mathematics class.</p>
            </div>
          </div>

          <div className="activity-item">
            <span>📋</span>
            <div>
              <strong>Attendance updated</strong>
              <p>Attendance was recorded for today's class.</p>
            </div>
          </div>

          <div className="activity-item">
            <span>💳</span>
            <div>
              <strong>Payment recorded</strong>
              <p>A student payment was recorded.</p>
            </div>
          </div>

        </section>

        <section className="dashboard-panel">
          <h3>Upcoming Classes</h3>

          <div className="class-item">
            <div>
              <strong>Mathematics</strong>
              <p>Grade 11</p>
            </div>
            <span>08:00 AM</span>
          </div>

          <div className="class-item">
            <div>
              <strong>Information Technology</strong>
              <p>Grade 10</p>
            </div>
            <span>10:00 AM</span>
          </div>

          <div className="class-item">
            <div>
              <strong>Mathematics</strong>
              <p>Grade 12</p>
            </div>
            <span>02:00 PM</span>
          </div>

        </section>

      </div>

    </TeacherLayout>
  )
}

export default TeacherDashboard
