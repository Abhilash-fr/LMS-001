
import { useState } from 'react'
import './MyClasses.css'

function MyClasses() {

  const [classes, setClasses] = useState([
    {
      id: 1,
      subject: 'Combined Mathematics',
      teacher: 'Mr. Perera',
      schedule: 'Monday',
      time: '8.00 AM - 11.00 AM',
      location: 'Hall A',
      fee: 2500,
      status: 'Active',
      description: 'Advanced mathematics lessons covering algebra, calculus and statistics.'
    },
    {
      id: 2,
      subject: 'Physics',
      teacher: 'Mrs. Fernando',
      schedule: 'Wednesday',
      time: '2.00 PM - 5.00 PM',
      location: 'Hall B',
      fee: 2500,
      status: 'Active',
      description: 'Physics lessons covering mechanics, electricity and waves.'
    },
    {
      id: 3,
      subject: 'Chemistry',
      teacher: 'Mr. Silva',
      schedule: 'Friday',
      time: '8.00 AM - 11.00 AM',
      location: 'Hall C',
      fee: 2000,
      status: 'Active',
      description: 'Chemistry lessons covering organic and inorganic chemistry.'
    },
    {
      id: 4,
      subject: 'Information Technology',
      teacher: 'Ms. Kumari',
      schedule: 'Saturday',
      time: '1.00 PM - 3.00 PM',
      location: 'Computer Lab',
      fee: 1800,
      status: 'Active',
      description: 'Learn programming, databases and computer fundamentals.'
    },
    {
      id: 5,
      subject: 'English',
      teacher: 'Mr. Silva',
      schedule: 'Sunday',
      time: '9.00 AM - 11.00 AM',
      location: 'Hall D',
      fee: 1500,
      status: 'Completed',
      description: 'English language and communication lessons.'
    }
  ])

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedClass, setSelectedClass] = useState(null)

  const filteredClasses = classes.filter((item) => {
    const matchesSearch =
      item.subject.toLowerCase().includes(search.toLowerCase()) ||
      item.teacher.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' || item.status === filter

    return matchesSearch && matchesFilter
  })

  const activeCount = classes.filter(
    item => item.status === 'Active'
  ).length

  const completedCount = classes.filter(
    item => item.status === 'Completed'
  ).length

  const totalFees = classes
    .filter(item => item.status === 'Active')
    .reduce((total, item) => total + item.fee, 0)

  return (
    <div className="student-classes-page">

      {/* Page Header */}
      <div className="student-classes-header">
        <div>
          <h1>My Classes</h1>
          <p>View and manage your enrolled tuition classes.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="student-classes-stats">

        <div className="student-classes-stat">
          <span>📚</span>
          <div>
            <p>Total Classes</p>
            <h2>{classes.length}</h2>
          </div>
        </div>

        <div className="student-classes-stat">
          <span>✅</span>
          <div>
            <p>Active Classes</p>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="student-classes-stat">
          <span>🎓</span>
          <div>
            <p>Completed Classes</p>
            <h2>{completedCount}</h2>
          </div>
        </div>

        <div className="student-classes-stat">
          <span>💰</span>
          <div>
            <p>Monthly Class Fees</p>
            <h2>Rs. {totalFees.toLocaleString()}</h2>
          </div>
        </div>

      </div>

      {/* Search and Filter */}
      <div className="student-classes-toolbar">

        <input
          type="text"
          placeholder="Search by subject or teacher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Classes</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
        </select>

      </div>

      {/* Class Cards */}
      <div className="student-classes-grid">

        {filteredClasses.length > 0 ? (
          filteredClasses.map((item) => (

            <div className="student-enrolled-class" key={item.id}>

              <div className="student-enrolled-class-top">
                <div className="student-subject-icon">
                  📘
                </div>

                <span className={`student-class-badge ${
                  item.status === 'Active' ? 'active' : 'completed'
                }`}>
                  {item.status}
                </span>
              </div>

              <h2>{item.subject}</h2>

              <p className="student-class-teacher">
                👨‍🏫 {item.teacher}
              </p>

              <div className="student-class-details">

                <p>📅 {item.schedule}</p>
                <p>🕒 {item.time}</p>
                <p>📍 {item.location}</p>

              </div>

              <div className="student-class-card-footer">
                <div>
                  <span>Monthly Fee</span>
                  <h3>Rs. {item.fee.toLocaleString()}</h3>
                </div>

                <button
                  onClick={() => setSelectedClass(item)}
                >
                  View Details
                </button>
              </div>

            </div>

          ))
        ) : (
          <div className="student-classes-empty">
            <span>🔍</span>
            <h3>No classes found</h3>
            <p>Try changing your search or filter.</p>
          </div>
        )}

      </div>

      {/* Class Details Modal */}
      {selectedClass && (
        <div
          className="student-modal-overlay"
          onClick={() => setSelectedClass(null)}
        >
          <div
            className="student-class-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="student-modal-header">
              <h2>Class Details</h2>
              <button onClick={() => setSelectedClass(null)}>
                ✕
              </button>
            </div>

            <h3>{selectedClass.subject}</h3>
            <p>{selectedClass.description}</p>

            <div className="student-modal-info">
              <p><strong>Teacher:</strong> {selectedClass.teacher}</p>
              <p><strong>Day:</strong> {selectedClass.schedule}</p>
              <p><strong>Time:</strong> {selectedClass.time}</p>
              <p><strong>Location:</strong> {selectedClass.location}</p>
              <p><strong>Monthly Fee:</strong> Rs. {selectedClass.fee.toLocaleString()}</p>
              <p><strong>Status:</strong> {selectedClass.status}</p>
            </div>

            <button
              className="student-modal-close"
              onClick={() => setSelectedClass(null)}
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  )
}

export default MyClasses
