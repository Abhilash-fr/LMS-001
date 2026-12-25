
import { useState } from 'react'
import './MyTimetable.css'

function MyTimetable() {

  const [selectedDay, setSelectedDay] = useState('All')

  const [lessons] = useState([
    {
      id: 1,
      subject: 'Combined Mathematics',
      teacher: 'Mr. Perera',
      day: 'Monday',
      start: '08:00 AM',
      end: '11:00 AM',
      room: 'Hall A',
      color: 'blue'
    },
    {
      id: 2,
      subject: 'Physics',
      teacher: 'Mrs. Fernando',
      day: 'Wednesday',
      start: '02:00 PM',
      end: '05:00 PM',
      room: 'Hall B',
      color: 'purple'
    },
    {
      id: 3,
      subject: 'Chemistry',
      teacher: 'Mr. Silva',
      day: 'Friday',
      start: '08:00 AM',
      end: '11:00 AM',
      room: 'Hall C',
      color: 'green'
    },
    {
      id: 4,
      subject: 'Information Technology',
      teacher: 'Ms. Kumari',
      day: 'Saturday',
      start: '01:00 PM',
      end: '03:00 PM',
      room: 'Computer Lab',
      color: 'orange'
    },
    {
      id: 5,
      subject: 'English',
      teacher: 'Mr. Silva',
      day: 'Sunday',
      start: '09:00 AM',
      end: '11:00 AM',
      room: 'Hall D',
      color: 'pink'
    }
  ])

  const days = [
    'All',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ]

  const filteredLessons = selectedDay === 'All'
    ? lessons
    : lessons.filter(item => item.day === selectedDay)

  return (
    <div className="student-timetable-page">

      <div className="student-timetable-header">
        <div>
          <h1>My Timetable</h1>
          <p>View your weekly tuition class schedule.</p>
        </div>
      </div>

      {/* Summary */}
      <div className="student-timetable-stats">

        <div className="student-timetable-stat">
          <span>📚</span>
          <div>
            <p>Total Weekly Classes</p>
            <h2>{lessons.length}</h2>
          </div>
        </div>

        <div className="student-timetable-stat">
          <span>📅</span>
          <div>
            <p>Class Days</p>
            <h2>{new Set(lessons.map(item => item.day)).size}</h2>
          </div>
        </div>

        <div className="student-timetable-stat">
          <span>⏰</span>
          <div>
            <p>Weekly Learning Hours</p>
            <h2>13 Hours</h2>
          </div>
        </div>

      </div>

      {/* Day Filter */}
      <div className="student-timetable-filter">

        <h2>Weekly Schedule</h2>

        <div className="student-day-buttons">
          {days.map(day => (
            <button
              key={day}
              className={selectedDay === day ? 'active' : ''}
              onClick={() => setSelectedDay(day)}
            >
              {day}
            </button>
          ))}
        </div>

      </div>

      {/* Lessons */}
      <div className="student-timetable-list">

        {filteredLessons.length > 0 ? (
          filteredLessons.map(lesson => (

            <div
              className="student-timetable-lesson"
              key={lesson.id}
            >

              <div className={`student-timetable-subject-icon ${lesson.color}`}>
                📘
              </div>

              <div className="student-timetable-lesson-info">
                <h3>{lesson.subject}</h3>
                <p>{lesson.teacher}</p>
                <span>📍 {lesson.room}</span>
              </div>

              <div className="student-timetable-lesson-day">
                {lesson.day}
              </div>

              <div className="student-timetable-lesson-time">
                <strong>{lesson.start}</strong>
                <span>to {lesson.end}</span>
              </div>

            </div>

          ))
        ) : (
          <div className="student-timetable-empty">
            <h3>No classes scheduled</h3>
            <p>You don't have any lessons scheduled for this day.</p>
          </div>
        )}

      </div>

    </div>
  )
}

export default MyTimetable
