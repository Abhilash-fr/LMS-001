
import { useMemo, useState } from 'react'
import TeacherLayout from '../../components/teacher/TeacherLayout'
import './Reports.css'

function Reports() {
  const [reportType, setReportType] = useState('Performance')
  const [selectedClass, setSelectedClass] = useState('All')
  const [search, setSearch] = useState('')

  // Demo data
  const students = [
    { id: 1, name: 'Kavindu Perera', className: 'ICT - Grade 12', marks: 85, attendance: 92 },
    { id: 2, name: 'Nethmi Silva', className: 'ICT - Grade 13', marks: 91, attendance: 96 },
    { id: 3, name: 'Tharindu Fernando', className: 'ICT - Grade 12', marks: 68, attendance: 78 },
    { id: 4, name: 'Amaya Jayasinghe', className: 'ICT - Grade 13', marks: 76, attendance: 88 },
    { id: 5, name: 'Dinuka Perera', className: 'ICT - Grade 12', marks: 54, attendance: 65 }
  ]

  const payments = [
    { id: 1, student: 'Kavindu Perera', className: 'ICT - Grade 12', amount: 2500, status: 'Paid' },
    { id: 2, student: 'Nethmi Silva', className: 'ICT - Grade 13', amount: 3000, status: 'Unpaid' },
    { id: 3, student: 'Tharindu Fernando', className: 'ICT - Grade 12', amount: 2500, status: 'Paid' },
    { id: 4, student: 'Amaya Jayasinghe', className: 'ICT - Grade 13', amount: 3000, status: 'Unpaid' },
    { id: 5, student: 'Dinuka Perera', className: 'ICT - Grade 12', amount: 2500, status: 'Paid' }
  ]

  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const matchesClass =
        selectedClass === 'All' || student.className === selectedClass

      const matchesSearch =
        student.name.toLowerCase().includes(search.toLowerCase())

      return matchesClass && matchesSearch
    })
  }, [selectedClass, search])

  const filteredPayments = payments.filter(payment => {
    const matchesClass =
      selectedClass === 'All' || payment.className === selectedClass

    const matchesSearch =
      payment.student.toLowerCase().includes(search.toLowerCase())

    return matchesClass && matchesSearch
  })

  const averageMarks = filteredStudents.length
    ? Math.round(
        filteredStudents.reduce((total, student) => total + student.marks, 0) /
        filteredStudents.length
      )
    : 0

  const averageAttendance = filteredStudents.length
    ? Math.round(
        filteredStudents.reduce((total, student) => total + student.attendance, 0) /
        filteredStudents.length
      )
    : 0

  const totalCollected = filteredPayments
    .filter(payment => payment.status === 'Paid')
    .reduce((total, payment) => total + payment.amount, 0)

  const pendingPayments = filteredPayments
    .filter(payment => payment.status === 'Unpaid')
    .reduce((total, payment) => total + payment.amount, 0)

  const exportCSV = () => {
    let headers = []
    let rows = []

    if (reportType === 'Performance') {
      headers = ['Student', 'Class', 'Marks']
      rows = filteredStudents.map(student => [
        student.name,
        student.className,
        student.marks
      ])
    } else if (reportType === 'Attendance') {
      headers = ['Student', 'Class', 'Attendance']
      rows = filteredStudents.map(student => [
        student.name,
        student.className,
        `${student.attendance}%`
      ])
    } else {
      headers = ['Student', 'Class', 'Amount', 'Status']
      rows = filteredPayments.map(payment => [
        payment.student,
        payment.className,
        payment.amount,
        payment.status
      ])
    }

    const csvContent = [headers, ...rows]
      .map(row => row.map(value =>
        `"${String(value).replaceAll('"', '""')}"`
      ).join(','))
      .join('\n')

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;'
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${reportType.toLowerCase()}-report.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <TeacherLayout>
    <div className="reports-page">

      <div className="reports-heading">
        <div>
          <h1>Reports Management</h1>
          <p>Review class performance, attendance and payment reports.</p>
        </div>

        <button className="export-report-btn" onClick={exportCSV}>
          ↓ Export CSV
        </button>
      </div>

      {/* Report Filters */}
      <div className="report-filters">
        <div className="report-filter-group">
          <label>Report Type</label>
          <select
            value={reportType}
            onChange={e => setReportType(e.target.value)}
          >
            <option value="Performance">Student Performance</option>
            <option value="Attendance">Attendance</option>
            <option value="Payments">Payments</option>
          </select>
        </div>

        <div className="report-filter-group">
          <label>Select Class</label>
          <select
            value={selectedClass}
            onChange={e => setSelectedClass(e.target.value)}
          >
            <option value="All">All Classes</option>
            <option value="ICT - Grade 12">ICT - Grade 12</option>
            <option value="ICT - Grade 13">ICT - Grade 13</option>
          </select>
        </div>

        <div className="report-filter-group report-search-group">
          <label>Search Student</label>
          <input
            type="text"
            placeholder="Enter student name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="report-summary">

        {reportType === 'Performance' && (
          <>
            <div className="report-summary-card">
              <span>👨‍🎓</span>
              <p>Total Students</p>
              <h2>{filteredStudents.length}</h2>
            </div>

            <div className="report-summary-card">
              <span>📊</span>
              <p>Average Marks</p>
              <h2>{averageMarks}%</h2>
            </div>

            <div className="report-summary-card">
              <span>🏆</span>
              <p>Highest Marks</p>
              <h2>
                {filteredStudents.length
                  ? Math.max(...filteredStudents.map(s => s.marks))
                  : 0}%
              </h2>
            </div>
          </>
        )}

        {reportType === 'Attendance' && (
          <>
            <div className="report-summary-card">
              <span>👨‍🎓</span>
              <p>Total Students</p>
              <h2>{filteredStudents.length}</h2>
            </div>

            <div className="report-summary-card">
              <span>📅</span>
              <p>Average Attendance</p>
              <h2>{averageAttendance}%</h2>
            </div>

            <div className="report-summary-card">
              <span>⚠️</span>
              <p>Below 75% Attendance</p>
              <h2>
                {filteredStudents.filter(s => s.attendance < 75).length}
              </h2>
            </div>
          </>
        )}

        {reportType === 'Payments' && (
          <>
            <div className="report-summary-card">
              <span>💰</span>
              <p>Total Collected</p>
              <h2>Rs. {totalCollected.toLocaleString()}</h2>
            </div>

            <div className="report-summary-card">
              <span>⏳</span>
              <p>Pending Amount</p>
              <h2>Rs. {pendingPayments.toLocaleString()}</h2>
            </div>

            <div className="report-summary-card">
              <span>🧾</span>
              <p>Total Records</p>
              <h2>{filteredPayments.length}</h2>
            </div>
          </>
        )}

      </div>

      {/* Report Table */}
      <div className="report-table-container">
        <div className="report-table-heading">
          <h2>
            {reportType === 'Performance'
              ? 'Student Performance Report'
              : reportType === 'Attendance'
                ? 'Student Attendance Report'
                : 'Student Payment Report'}
          </h2>
          <span>{selectedClass === 'All' ? 'All Classes' : selectedClass}</span>
        </div>

        <div className="report-table-scroll">
          <table className="report-table">
            <thead>
              {reportType === 'Performance' && (
                <tr>
                  <th>Student</th>
                  <th>Class</th>
                  <th>Marks</th>
                  <th>Performance</th>
                </tr>
              )}

              {reportType === 'Attendance' && (
                <tr>
                  <th>Student</th>
                  <th>Class</th>
                  <th>Attendance</th>
                  <th>Attendance Level</th>
                </tr>
              )}

              {reportType === 'Payments' && (
                <tr>
                  <th>Student</th>
                  <th>Class</th>
                  <th>Amount</th>
                  <th>Payment Status</th>
                </tr>
              )}
            </thead>

            <tbody>
              {reportType === 'Performance' && filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.className}</td>
                  <td>{student.marks}%</td>
                  <td>
                    <span className={`report-level ${
                      student.marks >= 75 ? 'level-good' :
                      student.marks >= 50 ? 'level-average' : 'level-low'
                    }`}>
                      {student.marks >= 75 ? 'Good' :
                       student.marks >= 50 ? 'Average' : 'Needs Improvement'}
                    </span>
                  </td>
                </tr>
              ))}

              {reportType === 'Attendance' && filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.className}</td>
                  <td>{student.attendance}%</td>
                  <td>
                    <span className={`report-level ${
                      student.attendance >= 85 ? 'level-good' :
                      student.attendance >= 75 ? 'level-average' : 'level-low'
                    }`}>
                      {student.attendance >= 85 ? 'Good' :
                       student.attendance >= 75 ? 'Average' : 'Low'}
                    </span>
                  </td>
                </tr>
              ))}

              {reportType === 'Payments' && filteredPayments.map(payment => (
                <tr key={payment.id}>
                  <td>{payment.student}</td>
                  <td>{payment.className}</td>
                  <td>Rs. {payment.amount.toLocaleString()}</td>
                  <td>
                    <span className={`report-level ${
                      payment.status === 'Paid' ? 'level-good' : 'level-low'
                    }`}>
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))}

              {((reportType === 'Payments' && filteredPayments.length === 0) ||
                (reportType !== 'Payments' && filteredStudents.length === 0)) && (
                <tr>
                  <td colSpan="4" className="empty-report">
                    No report records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="report-record-count">
          {reportType === 'Payments'
            ? filteredPayments.length
            : filteredStudents.length} records found
        </p>
      </div>

      <p className="report-demo-note">
        Demo mode: Reports currently use sample data and are not connected to the database.
      </p>

    </div>
    </TeacherLayout>    
  )
}

export default Reports
