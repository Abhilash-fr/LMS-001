import { useState } from 'react'
import { useMarks } from '../../context/MarksContext'
import './StudentMarks.css'

function StudentMarks() {

  const { marks, addMark, deleteMark } = useMarks()

  const [form, setForm] = useState({
    studentId: 'STU001',
    subject: 'Mathematics',
    assessment: '',
    score: '',
    total: '100',
    date: new Date().toISOString().split('T')[0],
    feedback: ''
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const score = Number(form.score)
    const total = Number(form.total)

    if (
      !form.studentId.trim() ||
      !form.assessment.trim() ||
      !form.date ||
      !Number.isFinite(score) ||
      !Number.isFinite(total) ||
      total <= 0 ||
      score < 0 ||
      score > total
    ) {
      alert('Please enter valid student and marks details.')
      return
    }

    addMark({
      ...form,
      studentId: form.studentId.trim().toUpperCase(),
      score,
      total
    })

    alert('Student marks added successfully!')

    setForm(current => ({
      ...current,
      assessment: '',
      score: '',
      feedback: ''
    }))
  }

  return (
    <div className="marks-page">

      <div className="marks-heading">
        <div>
          <h1>Student Marks</h1>
          <p>Add and manage student examination results.</p>
        </div>
      </div>

      <div className="marks-form-card">

        <h2>Add New Marks</h2>

        <form onSubmit={handleSubmit}>

          <div className="marks-form-grid">

            <div className="marks-field">
              <label>Student ID</label>
              <input
                name="studentId"
                value={form.studentId}
                onChange={handleChange}
                placeholder="Example: STU001"
                required
              />
            </div>

            <div className="marks-field">
              <label>Subject</label>
              <select
                name="subject"
                value={form.subject}
                onChange={handleChange}
              >
                <option>Mathematics</option>
                <option>Science</option>
                <option>English</option>
                <option>ICT</option>
                <option>Business Studies</option>
              </select>
            </div>

            <div className="marks-field">
              <label>Assessment Name</label>
              <input
                name="assessment"
                value={form.assessment}
                onChange={handleChange}
                placeholder="Example: Monthly Test 1"
                required
              />
            </div>

            <div className="marks-field">
              <label>Assessment Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="marks-field">
              <label>Obtained Marks</label>
              <input
                type="number"
                name="score"
                value={form.score}
                onChange={handleChange}
                min="0"
                step="any"
                placeholder="Enter marks"
                required
              />
            </div>

            <div className="marks-field">
              <label>Total Marks</label>
              <input
                type="number"
                name="total"
                value={form.total}
                onChange={handleChange}
                min="0.01"
                step="any"
                required
              />
            </div>

          </div>

          <div className="marks-field">
            <label>Teacher Feedback</label>
            <textarea
              name="feedback"
              value={form.feedback}
              onChange={handleChange}
              placeholder="Write feedback about the student's performance..."
              rows="3"
            />
          </div>

          <button type="submit" className="marks-submit">
            Save Student Marks
          </button>

        </form>

      </div>

      <div className="marks-form-card">

        <h2>Recently Added Marks</h2>

        <div className="marks-table-wrapper">
          <table className="marks-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Subject</th>
                <th>Assessment</th>
                <th>Marks</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {marks.length === 0 ? (
                <tr>
                  <td colSpan="6">No marks have been added yet.</td>
                </tr>
              ) : (
                [...marks].reverse().map(mark => (
                  <tr key={mark.id}>
                    <td>{mark.studentId}</td>
                    <td>{mark.subject}</td>
                    <td>{mark.assessment}</td>
                    <td>{mark.score}/{mark.total}</td>
                    <td>{mark.date}</td>
                    <td>
                      <button
                        className="marks-delete"
                        onClick={() => deleteMark(mark.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  )
}

export default StudentMarks