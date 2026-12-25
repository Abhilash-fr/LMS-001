
import { useState } from 'react'
import TeacherLayout from '../../components/teacher/TeacherLayout'
import './Attendance.css'

function Attendance() {

  const [selectedClass, setSelectedClass] = useState(
    'Combined Mathematics'
  )

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  )

  const [students, setStudents] = useState([
    { id: 1, name: 'Kasun Perera', status: 'Present' },
    { id: 2, name: 'Nimal Silva', status: 'Present' },
    { id: 3, name: 'Amali Fernando', status: 'Absent' },
    { id: 4, name: 'Tharushi Perera', status: 'Present' },
    { id: 5, name: 'Sahan Jayawardena', status: 'Present' },
    { id: 6, name: 'Dilini Fernando', status: 'Absent' },
  ])

  const [saved, setSaved] = useState(false)

  const presentCount = students.filter(
    (student) => student.status === 'Present'
  ).length

  const absentCount = students.filter(
    (student) => student.status === 'Absent'
  ).length

  const totalStudents = students.length

  const attendancePercentage = totalStudents === 0
    ? 0
    : Math.round((presentCount / totalStudents) * 100)

  function handleStatusChange(id, status) {
    setStudents((previousStudents) =>
      previousStudents.map((student) =>
        student.id === id
          ? { ...student, status }
          : student
      )
    )

    setSaved(false)
  }

  function handleSaveAttendance() {
    setSaved(true)
    alert('Attendance saved successfully!')
  }

  return (
    <TeacherLayout>

      <div className="attendance-page">

        <div className="attendance-heading">
          <div>
            <h2>Attendance Management</h2>
            <p>Record and manage student attendance.</p>
          </div>
        </div>

        <div className="attendance-summary">

          <div className="attendance-summary-card">
            <span>Total Students</span>
            <h2>{totalStudents}</h2>
          </div>

          <div className="attendance-summary-card present-card">
            <span>Present</span>
            <h2>{presentCount}</h2>
          </div>

          <div className="attendance-summary-card absent-card">
            <span>Absent</span>
            <h2>{absentCount}</h2>
          </div>

          <div className="attendance-summary-card percentage-card">
            <span>Attendance Rate</span>
            <h2>{attendancePercentage}%</h2>
          </div>

        </div>

        <div className="attendance-filters">

          <div className="attendance-filter-group">
            <label>Select Class</label>

            <select
              value={selectedClass}
              onChange={(event) => {
                setSelectedClass(event.target.value)
                setSaved(false)
              }}
            >
              <option>Combined Mathematics</option>
              <option>Physics</option>
              <option>Information Technology</option>
              <option>General English</option>
            </select>
          </div>

          <div className="attendance-filter-group">
            <label>Select Date</label>

            <input
              type="date"
              value={selectedDate}
              onChange={(event) => {
                setSelectedDate(event.target.value)
                setSaved(false)
              }}
            />
          </div>

        </div>

        <div className="attendance-table-container">

          <div className="attendance-table-heading">
            <div>
              <h3>Student Attendance</h3>
              <p>{selectedClass} · {selectedDate}</p>
            </div>

            <span>{totalStudents} Students</span>
          </div>

          <div className="attendance-table-scroll">
            <table className="attendance-table">

              <thead>
                <tr>
                  <th>#</th>
                  <th>Student Name</th>
                  <th>Attendance Status</th>
                </tr>
              </thead>

              <tbody>

                {students.map((student, index) => (

                  <tr key={student.id}>

                    <td>{index + 1}</td>

                    <td>
                      <strong>{student.name}</strong>
                    </td>

                    <td>

                      <div className="attendance-status-buttons">

                        <button
                          type="button"
                          className={
                            student.status === 'Present'
                              ? 'present-btn selected'
                              : 'present-btn'
                          }
                          onClick={() =>
                            handleStatusChange(student.id, 'Present')
                          }
                        >
                          ✓ Present
                        </button>

                        <button
                          type="button"
                          className={
                            student.status === 'Absent'
                              ? 'absent-btn selected'
                              : 'absent-btn'
                          }
                          onClick={() =>
                            handleStatusChange(student.id, 'Absent')
                          }
                        >
                          ✕ Absent
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>
          </div>

          <div className="attendance-footer">

            {saved && (
              <span className="attendance-saved">
                Attendance saved!
              </span>
            )}

            <button
              className="save-attendance-btn"
              onClick={handleSaveAttendance}
            >
              Save Attendance
            </button>

          </div>

        </div>

      </div>

    </TeacherLayout>
  )
}

export default Attendance
