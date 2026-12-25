
import { useState } from 'react'
import TeacherLayout from '../../components/teacher/TeacherLayout'
import './MyClasses.css'

function MyClasses() {

  const [classes, setClasses] = useState([
    {
      id: 1,
      name: 'Combined Mathematics',
      grade: 'Grade 12',
      students: 45,
      day: 'Monday',
      time: '08:00 AM',
      status: 'Active',
    },
    {
      id: 2,
      name: 'Information Technology',
      grade: 'Grade 10',
      students: 32,
      day: 'Wednesday',
      time: '10:00 AM',
      status: 'Active',
    },
    {
      id: 3,
      name: 'Physics',
      grade: 'Grade 13',
      students: 38,
      day: 'Friday',
      time: '02:00 PM',
      status: 'Active',
    },
    {
      id: 4,
      name: 'General English',
      grade: 'Grade 11',
      students: 0,
      day: 'Saturday',
      time: '09:00 AM',
      status: 'Upcoming',
    },
  ])

  const [search, setSearch] = useState('')

  const [showForm, setShowForm] = useState(false)

  const [newClass, setNewClass] = useState({
    name: '',
    grade: '',
    day: '',
    time: '',
  })

  const filteredClasses = classes.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.grade.toLowerCase().includes(search.toLowerCase())
  )

  function handleInputChange(event) {
    setNewClass({
      ...newClass,
      [event.target.name]: event.target.value,
    })
  }

  function handleAddClass(event) {
    event.preventDefault()

    const classData = {
      id: Date.now(),
      ...newClass,
      students: 0,
      status: 'Upcoming',
    }

    setClasses([...classes, classData])

    setNewClass({
      name: '',
      grade: '',
      day: '',
      time: '',
    })

    setShowForm(false)
  }

  function handleDelete(id) {
    setClasses(classes.filter((item) => item.id !== id))
  }

  return (
    <TeacherLayout>

      <div className="classes-page">

        <div className="classes-heading">
          <div>
            <h2>My Classes</h2>
            <p>Manage and organize your tuition classes.</p>
          </div>

          <button
            className="add-class-btn"
            onClick={() => setShowForm(!showForm)}
          >
            + Add New Class
          </button>
        </div>

        <div className="class-summary">

          <div className="summary-card">
            <span>Total Classes</span>
            <h2>{classes.length}</h2>
          </div>

          <div className="summary-card">
            <span>Active Classes</span>
            <h2>
              {classes.filter((item) => item.status === 'Active').length}
            </h2>
          </div>

          <div className="summary-card">
            <span>Upcoming Classes</span>
            <h2>
              {classes.filter((item) => item.status === 'Upcoming').length}
            </h2>
          </div>

        </div>

        {showForm && (
          <form className="class-form" onSubmit={handleAddClass}>

            <h3>Create New Class</h3>

            <div className="form-grid">

              <input
                name="name"
                placeholder="Class Name"
                value={newClass.name}
                onChange={handleInputChange}
                required
              />

              <input
                name="grade"
                placeholder="Grade (e.g. Grade 12)"
                value={newClass.grade}
                onChange={handleInputChange}
                required
              />

              <select
                name="day"
                value={newClass.day}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Day</option>
                <option>Monday</option>
                <option>Tuesday</option>
                <option>Wednesday</option>
                <option>Thursday</option>
                <option>Friday</option>
                <option>Saturday</option>
                <option>Sunday</option>
              </select>

              <input
                type="time"
                name="time"
                value={newClass.time}
                onChange={handleInputChange}
                required
              />

            </div>

            <button type="submit" className="save-class-btn">
              Save Class
            </button>

          </form>
        )}

        <div className="classes-toolbar">

          <h3>All Classes</h3>

          <input
            type="text"
            placeholder="Search classes..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

        </div>

        <div className="classes-grid">

          {filteredClasses.map((item) => (

            <div className="class-card" key={item.id}>

              <div className="class-card-top">
                <div className="class-icon">📚</div>

                <span className={`class-status ${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
              </div>

              <h3>{item.name}</h3>

              <p className="class-grade">{item.grade}</p>

              <div className="class-details">
                <p>👨‍🎓 {item.students} Students</p>
                <p>📅 {item.day}</p>
                <p>🕒 {item.time || 'Not scheduled'}</p>
              </div>

              <div className="class-actions">
                <button type="button">View Details</button>

                <button
                  type="button"
                  className="delete-class-btn"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>

            </div>

          ))}

          {filteredClasses.length === 0 && (
            <p className="no-classes">No classes found.</p>
          )}

        </div>

      </div>

    </TeacherLayout>
  )
}

export default MyClasses
