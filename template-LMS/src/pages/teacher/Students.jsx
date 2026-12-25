
import { useState } from 'react'
import TeacherLayout from '../../components/teacher/TeacherLayout'
import './Students.css'

function Students() {

  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'Kasun Perera',
      email: 'kasun@example.com',
      phone: '0771234567',
      className: 'Combined Mathematics',
      status: 'Active',
    },
    {
      id: 2,
      name: 'Nimal Silva',
      email: 'nimal@example.com',
      phone: '0712345678',
      className: 'Physics',
      status: 'Active',
    },
    {
      id: 3,
      name: 'Amali Fernando',
      email: 'amali@example.com',
      phone: '0751234567',
      className: 'Information Technology',
      status: 'Inactive',
    },
    {
      id: 4,
      name: 'Tharushi Perera',
      email: 'tharushi@example.com',
      phone: '0761234567',
      className: 'Combined Mathematics',
      status: 'Active',
    },
  ])

  const [search, setSearch] = useState('')
  const [filterClass, setFilterClass] = useState('All')
  const [showForm, setShowForm] = useState(false)

  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    phone: '',
    className: '',
  })

  const [selectedStudent, setSelectedStudent] = useState(null)

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase())

    const matchesClass =
      filterClass === 'All' || student.className === filterClass

    return matchesSearch && matchesClass
  })

  function handleInputChange(event) {
    setNewStudent({
      ...newStudent,
      [event.target.name]: event.target.value,
    })
  }

  function handleAddStudent(event) {
    event.preventDefault()

    const student = {
      id: Date.now(),
      ...newStudent,
      status: 'Active',
    }

    setStudents([...students, student])

    setNewStudent({
      name: '',
      email: '',
      phone: '',
      className: '',
    })

    setShowForm(false)
  }

  function handleDelete(id) {
    setStudents(students.filter((student) => student.id !== id))
    setSelectedStudent(null)
  }

  const activeCount = students.filter(
    (student) => student.status === 'Active'
  ).length

  const inactiveCount = students.length - activeCount

  return (
    <TeacherLayout>

      <div className="students-page">

        <div className="students-heading">
          <div>
            <h2>Students Management</h2>
            <p>View and manage your registered students.</p>
          </div>

          <button
            className="add-student-btn"
            onClick={() => setShowForm(!showForm)}
          >
            + Add New Student
          </button>
        </div>

        <div className="student-summary">

          <div className="student-summary-card">
            <span>Total Students</span>
            <h2>{students.length}</h2>
          </div>

          <div className="student-summary-card">
            <span>Active Students</span>
            <h2>{activeCount}</h2>
          </div>

          <div className="student-summary-card">
            <span>Inactive Students</span>
            <h2>{inactiveCount}</h2>
          </div>

        </div>

        {showForm && (
          <form className="student-form" onSubmit={handleAddStudent}>

            <h3>Register New Student</h3>

            <div className="student-form-grid">

              <input
                name="name"
                placeholder="Student Full Name"
                value={newStudent.name}
                onChange={handleInputChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={newStudent.email}
                onChange={handleInputChange}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={newStudent.phone}
                onChange={handleInputChange}
                required
              />

              <select
                name="className"
                value={newStudent.className}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Class</option>
                <option>Combined Mathematics</option>
                <option>Physics</option>
                <option>Information Technology</option>
              </select>

            </div>

            <button type="submit" className="save-student-btn">
              Register Student
            </button>

          </form>
        )}

        <div className="student-toolbar">

          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={filterClass}
            onChange={(event) => setFilterClass(event.target.value)}
          >
            <option value="All">All Classes</option>
            <option>Combined Mathematics</option>
            <option>Physics</option>
            <option>Information Technology</option>
          </select>

        </div>

        <div className="student-table-container">

          <table className="student-table">

            <thead>
              <tr>
                <th>Student</th>
                <th>Phone</th>
                <th>Class</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredStudents.map((student) => (

                <tr key={student.id}>

                  <td>
                    <div className="student-name-cell">
                      <div className="student-avatar">
                        {student.name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <strong>{student.name}</strong>
                        <p>{student.email}</p>
                      </div>
                    </div>
                  </td>

                  <td>{student.phone}</td>

                  <td>{student.className}</td>

                  <td>
                    <span className={`student-status ${student.status.toLowerCase()}`}>
                      {student.status}
                    </span>
                  </td>

                  <td>
                    <div className="student-actions">

                      <button
                        type="button"
                        onClick={() => setSelectedStudent(student)}
                      >
                        View
                      </button>

                      <button
                        type="button"
                        className="remove-student-btn"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {filteredStudents.length === 0 && (
            <p className="empty-students">No students found.</p>
          )}

        </div>

        {selectedStudent && (
          <div className="student-modal-overlay">
            <div className="student-modal">

              <h3>Student Details</h3>

              <p><strong>Name:</strong> {selectedStudent.name}</p>
              <p><strong>Email:</strong> {selectedStudent.email}</p>
              <p><strong>Phone:</strong> {selectedStudent.phone}</p>
              <p><strong>Class:</strong> {selectedStudent.className}</p>
              <p><strong>Status:</strong> {selectedStudent.status}</p>

              <button
                onClick={() => setSelectedStudent(null)}
              >
                Close
              </button>

            </div>
          </div>
        )}

      </div>

    </TeacherLayout>
  )
}

export default Students
