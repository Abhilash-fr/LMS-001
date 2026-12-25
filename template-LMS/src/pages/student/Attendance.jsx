
import { useState } from 'react'
import './Attendance.css'

function Attendance() {

  const [selectedSubject, setSelectedSubject] = useState('All')
  const [selectedStatus, setSelectedStatus] = useState('All')

  const attendanceRecords = [
    { id: 1, subject: 'Combined Mathematics', teacher: 'Mr. Perera', date: '2026-12-21', status: 'Present' },
    { id: 2, subject: 'Physics', teacher: 'Mrs. Fernando', date: '2026-12-20', status: 'Present' },
    { id: 3, subject: 'Chemistry', teacher: 'Mr. Silva', date: '2026-12-19', status: 'Absent' },
    { id: 4, subject: 'Information Technology', teacher: 'Ms. Kumari', date: '2026-12-18', status: 'Present' },
    { id: 5, subject: 'English', teacher: 'Mr. Silva', date: '2026-12-17', status: 'Present' },
    { id: 6, subject: 'Combined Mathematics', teacher: 'Mr. Perera', date: '2026-12-14', status: 'Present' },
    { id: 7, subject: 'Physics', teacher: 'Mrs. Fernando', date: '2026-12-13', status: 'Absent' },
    { id: 8, subject: 'Chemistry', teacher: 'Mr. Silva', date: '2026-12-12', status: 'Present' },
    { id: 9, subject: 'Information Technology', teacher: 'Ms. Kumari', date: '2026-12-11', status: 'Present' },
    { id: 10, subject: 'English', teacher: 'Mr. Silva', date: '2026-12-10', status: 'Present' }
  ]

  const presentCount = attendanceRecords.filter(
    item => item.status === 'Present'
  ).length

  const absentCount = attendanceRecords.filter(
    item => item.status === 'Absent'
  ).length

  const totalClasses = attendanceRecords.length

  const attendancePercentage = totalClasses === 0
    ? 0
    : Math.round((presentCount / totalClasses) * 100)

  const filteredRecords = attendanceRecords.filter(item => {
    const subjectMatch =
      selectedSubject === 'All' ||
      item.subject === selectedSubject

    const statusMatch =
      selectedStatus === 'All' ||
      item.status === selectedStatus

    return subjectMatch && statusMatch
  })

  return (
    <div className="student-attendance-page">

      {/* Header */}
      <div className="student-attendance-header">
        <div>
          <h1>My Attendance</h1>
          <p>Track your class attendance and participation.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="student-attendance-stats">

        <div className="student-attendance-stat">
          <div className="student-attendance-stat-icon blue">📊</div>
          <div>
            <p>Attendance Rate</p>
            <h2>{attendancePercentage}%</h2>
          </div>
        </div>

        <div className="student-attendance-stat">
          <div className="student-attendance-stat-icon green">✅</div>
          <div>
            <p>Present Classes</p>
            <h2>{presentCount}</h2>
          </div>
        </div>

        <div className="student-attendance-stat">
          <div className="student-attendance-stat-icon red">❌</div>
          <div>
            <p>Absent Classes</p>
            <h2>{absentCount}</h2>
          </div>
        </div>

        <div className="student-attendance-stat">
          <div className="student-attendance-stat-icon purple">📚</div>
          <div>
            <p>Total Classes</p>
            <h2>{totalClasses}</h2>
          </div>
        </div>

      </div>

      {/* Attendance Overview */}
      <div className="student-attendance-overview">

        <div>
          <h2>Overall Attendance</h2>
          <p>Your attendance performance across all subjects.</p>
        </div>

        <div className="student-attendance-progress">
          <div className="student-progress-info">
            <span>Attendance Progress</span>
            <strong>{attendancePercentage}%</strong>
          </div>

          <div className="student-progress-track">
            <div
              className="student-progress-fill"
              style={{ width: `${attendancePercentage}%` }}
            ></div>
          </div>

          <p>
            You attended {presentCount} out of {totalClasses} recorded classes.
          </p>
        </div>

      </div>

      {/* Attendance History */}
      <div className="student-attendance-history">

        <div className="student-attendance-history-header">
          <div>
            <h2>Attendance History</h2>
            <p>Detailed records of your class participation.</p>
          </div>

          <div className="student-attendance-filters">

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              <option value="All">All Subjects</option>
              <option value="Combined Mathematics">Combined Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Information Technology">Information Technology</option>
              <option value="English">English</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>

          </div>
        </div>

        <div className="student-attendance-table-wrapper">
          <table className="student-attendance-table">

            <thead>
              <tr>
                <th>Subject</th>
                <th>Teacher</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {filteredRecords.length > 0 ? (
                filteredRecords.map(item => (
                  <tr key={item.id}>
                    <td>{item.subject}</td>
                    <td>{item.teacher}</td>
                    <td>
                      {new Date(item.date).toLocaleDateString('en-GB')}
                    </td>
                    <td>
                      <span className={`student-attendance-badge ${
                        item.status.toLowerCase()
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="student-attendance-empty">
                    No attendance records found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>
        </div>

        <div className="student-attendance-table-footer">
          Showing {filteredRecords.length} of {totalClasses} records
        </div>

      </div>

    </div>
  )
}

export default Attendance
