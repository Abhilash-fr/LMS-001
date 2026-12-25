import './StudentDashboard.css'

function StudentDashboard() {

  const stats = [
    {
      title: 'Enrolled Classes',
      value: '05',
      description: 'Currently enrolled',
      icon: '📚',
      color: 'blue'
    },
    {
      title: 'Attendance Rate',
      value: '92%',
      description: 'Overall attendance',
      icon: '✅',
      color: 'green'
    },
    {
      title: 'Pending Payments',
      value: 'Rs. 2,500',
      description: 'Payment outstanding',
      icon: '💳',
      color: 'orange'
    },
    {
      title: 'Average Marks',
      value: '85%',
      description: 'Latest examination',
      icon: '📊',
      color: 'purple'
    }
  ]

  const classes = [
    {
      name: 'Combined Mathematics',
      teacher: 'Mr. Perera',
      schedule: 'Monday · 8.00 AM - 11.00 AM',
      color: 'blue'
    },
    {
      name: 'Physics',
      teacher: 'Mrs. Fernando',
      schedule: 'Wednesday · 2.00 PM - 5.00 PM',
      color: 'purple'
    },
    {
      name: 'Chemistry',
      teacher: 'Mr. Silva',
      schedule: 'Friday · 8.00 AM - 11.00 AM',
      color: 'green'
    }
  ]

  const lessons = [
    {
      subject: 'Combined Mathematics',
      teacher: 'Mr. Perera',
      date: 'Monday, 28 December',
      time: '8.00 AM',
      room: 'Hall A'
    },
    {
      subject: 'Physics',
      teacher: 'Mrs. Fernando',
      date: 'Wednesday, 30 December',
      time: '2.00 PM',
      room: 'Hall B'
    },
    {
      subject: 'Chemistry',
      teacher: 'Mr. Silva',
      date: 'Friday, 01 January',
      time: '8.00 AM',
      room: 'Hall C'
    }
  ]

  const announcements = [
    {
      title: 'Physics Monthly Test',
      message: 'The monthly Physics test will be held next Wednesday.',
      date: 'Today',
      type: 'exam'
    },
    {
      title: 'New Learning Materials',
      message: 'New Chemistry revision notes are now available.',
      date: 'Yesterday',
      type: 'material'
    },
    {
      title: 'Class Schedule Update',
      message: 'Combined Mathematics class time has been updated.',
      date: '2 days ago',
      type: 'schedule'
    }
  ]

  return (
    <div className="student-dashboard">

      {/* Welcome Section */}
      <div className="student-welcome">
        <div>
          <h1>Welcome back, Student! 👋</h1>
          <p>Here's an overview of your learning progress.</p>
        </div>

        <div className="student-date">
          📅 Student Learning Portal
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="student-stats-grid">

        {stats.map((stat, index) => (
          <div className="student-stat-card" key={index}>

            <div className="student-stat-top">
              <div className={`student-stat-icon ${stat.color}`}>
                {stat.icon}
              </div>
            </div>

            <h3>{stat.title}</h3>
            <h2>{stat.value}</h2>
            <p>{stat.description}</p>

          </div>
        ))}

      </div>

      {/* Main Dashboard Grid */}
      <div className="student-dashboard-grid">

        {/* My Classes */}
        <section className="student-dashboard-card">

          <div className="student-section-header">
            <div>
              <h2>My Classes</h2>
              <p>Your currently enrolled classes</p>
            </div>

            <a href="/student/classes">View All</a>
          </div>

          <div className="student-class-list">

            {classes.map((item, index) => (
              <div className="student-class-item" key={index}>

                <div className={`student-class-icon ${item.color}`}>
                  📘
                </div>

                <div className="student-class-info">
                  <h3>{item.name}</h3>
                  <p>{item.teacher}</p>
                  <span>{item.schedule}</span>
                </div>

                <span className="student-class-status">
                  Active
                </span>

              </div>
            ))}

          </div>

        </section>

        {/* Attendance Overview */}
        <section className="student-dashboard-card">

          <div className="student-section-header">
            <div>
              <h2>Attendance Overview</h2>
              <p>Your overall attendance record</p>
            </div>
          </div>

          <div className="student-attendance-content">

            <div className="student-attendance-circle">
              <div className="student-attendance-inner">
                <h2>92%</h2>
                <span>Attendance</span>
              </div>
            </div>

            <div className="student-attendance-details">

              <div>
                <span className="attendance-dot present"></span>
                <p>Present</p>
                <strong>46 Classes</strong>
              </div>

              <div>
                <span className="attendance-dot absent"></span>
                <p>Absent</p>
                <strong>4 Classes</strong>
              </div>

            </div>

          </div>

        </section>

        {/* Upcoming Lessons */}
        <section className="student-dashboard-card">

          <div className="student-section-header">
            <div>
              <h2>Upcoming Lessons</h2>
              <p>Your next scheduled classes</p>
            </div>

            <a href="/student/timetable">View Timetable</a>
          </div>

          <div className="student-lesson-list">

            {lessons.map((lesson, index) => (
              <div className="student-lesson-item" key={index}>

                <div className="student-lesson-date">
                  <span>{lesson.date.split(',')[0]}</span>
                  <strong>{lesson.date.split(' ')[1]}</strong>
                </div>

                <div className="student-lesson-info">
                  <h3>{lesson.subject}</h3>
                  <p>{lesson.teacher}</p>
                  <span>🕒 {lesson.time} · 📍 {lesson.room}</span>
                </div>

              </div>
            ))}

          </div>

        </section>

        {/* Recent Announcements */}
        <section className="student-dashboard-card">

          <div className="student-section-header">
            <div>
              <h2>Recent Announcements</h2>
              <p>Latest updates from your teachers</p>
            </div>

            <span className="student-announcement-count">
              {announcements.length} New
            </span>
          </div>

          <div className="student-announcement-list">

            {announcements.map((item, index) => (
              <div className="student-announcement-item" key={index}>

                <div className={`student-announcement-icon ${item.type}`}>
                  📢
                </div>

                <div className="student-announcement-info">
                  <h3>{item.title}</h3>
                  <p>{item.message}</p>
                  <span>{item.date}</span>
                </div>

              </div>
            ))}

          </div>

        </section>

      </div>

    </div>
  )
}

export default StudentDashboard
