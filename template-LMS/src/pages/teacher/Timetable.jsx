
import { useState } from 'react'
import TeacherLayout from '../../components/teacher/TeacherLayout'
import './Timetable.css'

function Timetable() {

  const [schedules, setSchedules] = useState([
    {
      id: 1,
      className: 'Combined Mathematics',
      grade: 'Grade 12',
      day: 'Monday',
      startTime: '08:00',
      endTime: '10:00',
      location: 'Room 01',
    },
    {
      id: 2,
      className: 'Information Technology',
      grade: 'Grade 10',
      day: 'Wednesday',
      startTime: '10:00',
      endTime: '12:00',
      location: 'Room 02',
    },
    {
      id: 3,
      className: 'Physics',
      grade: 'Grade 13',
      day: 'Friday',
      startTime: '14:00',
      endTime: '16:00',
      location: 'Room 01',
    },
    {
      id: 4,
      className: 'General English',
      grade: 'Grade 11',
      day: 'Saturday',
      startTime: '09:00',
      endTime: '11:00',
      location: 'Room 03',
    },
  ])

  const [selectedDay, setSelectedDay] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    className: '',
    grade: '',
    day: '',
    startTime: '',
    endTime: '',
    location: '',
  })

  const days = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ]

  const filteredSchedules = schedules
    .filter((item) =>
      selectedDay === 'All' || item.day === selectedDay
    )
    .sort((a, b) =>
      a.startTime.localeCompare(b.startTime)
    )

  function handleInputChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (formData.endTime <= formData.startTime) {
      alert('End time must be later than start time.')
      return
    }

    if (editingId !== null) {
      setSchedules((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? { ...formData, id: editingId }
            : item
        )
      )
    } else {
      setSchedules((previous) => [
        ...previous,
        { ...formData, id: Date.now() },
      ])
    }

    resetForm()
  }

  function resetForm() {
    setFormData({
      className: '',
      grade: '',
      day: '',
      startTime: '',
      endTime: '',
      location: '',
    })

    setEditingId(null)
    setShowForm(false)
  }

  function handleEdit(schedule) {
    setFormData({
      className: schedule.className,
      grade: schedule.grade,
      day: schedule.day,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
      location: schedule.location,
    })

    setEditingId(schedule.id)
    setShowForm(true)
  }

  function handleDelete(id) {
    setSchedules((previous) =>
      previous.filter((item) => item.id !== id)
    )
  }

  function formatTime(time) {
    const [hours, minutes] = time.split(':')
    const date = new Date()
    date.setHours(Number(hours), Number(minutes))

    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <TeacherLayout>

      <div className="timetable-page">

        <div className="timetable-heading">
          <div>
            <h2>My Timetable</h2>
            <p>Organize and manage your weekly class schedules.</p>
          </div>

          <button
            className="add-schedule-btn"
            onClick={() => {
              setEditingId(null)
              setFormData({
                className: '',
                grade: '',
                day: '',
                startTime: '',
                endTime: '',
                location: '',
              })
              setShowForm(!showForm)
            }}
          >
            + Add Schedule
          </button>
        </div>

        <div className="timetable-summary">
          <div>
            <span>Total Schedules</span>
            <h2>{schedules.length}</h2>
          </div>

          <div>
            <span>Scheduled Days</span>
            <h2>
              {new Set(schedules.map((item) => item.day)).size}
            </h2>
          </div>

          <div>
            <span>Classes This Week</span>
            <h2>{schedules.length}</h2>
          </div>
        </div>

        {showForm && (
          <form className="schedule-form" onSubmit={handleSubmit}>

            <h3>
              {editingId !== null ? 'Edit Schedule' : 'Create New Schedule'}
            </h3>

            <div className="schedule-form-grid">

              <input
                name="className"
                placeholder="Class Name"
                value={formData.className}
                onChange={handleInputChange}
                required
              />

              <input
                name="grade"
                placeholder="Grade"
                value={formData.grade}
                onChange={handleInputChange}
                required
              />

              <select
                name="day"
                value={formData.day}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Day</option>
                {days.map((day) => (
                  <option key={day}>{day}</option>
                ))}
              </select>

              <input
                name="location"
                placeholder="Class Location"
                value={formData.location}
                onChange={handleInputChange}
                required
              />

              <div>
                <label>Start Time</label>
                <input
                  type="time"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label>End Time</label>
                <input
                  type="time"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleInputChange}
                  required
                />
              </div>

            </div>

            <div className="schedule-form-actions">
              <button type="submit" className="save-schedule-btn">
                {editingId !== null ? 'Update Schedule' : 'Save Schedule'}
              </button>

              <button
                type="button"
                className="cancel-schedule-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>

          </form>
        )}

        <div className="timetable-filter">

          <h3>Weekly Schedule</h3>

          <select
            value={selectedDay}
            onChange={(event) => setSelectedDay(event.target.value)}
          >
            <option value="All">All Days</option>
            {days.map((day) => (
              <option key={day}>{day}</option>
            ))}
          </select>

        </div>

        <div className="schedule-list">

          {filteredSchedules.map((item) => (

            <div className="schedule-card" key={item.id}>

              <div className="schedule-time">
                <strong>{formatTime(item.startTime)}</strong>
                <span>to {formatTime(item.endTime)}</span>
              </div>

              <div className="schedule-info">
                <span className="schedule-day">{item.day}</span>
                <h3>{item.className}</h3>
                <p>{item.grade} · 📍 {item.location}</p>
              </div>

              <div className="schedule-actions">
                <button onClick={() => handleEdit(item)}>
                  Edit
                </button>

                <button
                  className="delete-schedule-btn"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>

            </div>

          ))}

          {filteredSchedules.length === 0 && (
            <p className="no-schedules">No schedules found.</p>
          )}

        </div>

      </div>

    </TeacherLayout>
  )
}

export default Timetable
