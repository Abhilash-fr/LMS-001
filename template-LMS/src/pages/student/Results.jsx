
import { useState } from 'react'
import './Results.css'

function Results() {

  const [selectedExam, setSelectedExam] = useState('All')
  const [selectedResult, setSelectedResult] = useState(null)

  const results = [
    {
      id: 1,
      exam: 'Monthly Test - December',
      subject: 'Combined Mathematics',
      date: '2026-12-15',
      marks: 85,
      totalMarks: 100,
      grade: 'A',
      teacher: 'Mr. Perera',
      remarks: 'Excellent performance.'
    },
    {
      id: 2,
      exam: 'Monthly Test - December',
      subject: 'Physics',
      date: '2026-12-14',
      marks: 78,
      totalMarks: 100,
      grade: 'B',
      teacher: 'Mrs. Fernando',
      remarks: 'Good performance. Keep practising.'
    },
    {
      id: 3,
      exam: 'Monthly Test - December',
      subject: 'Chemistry',
      date: '2026-12-13',
      marks: 92,
      totalMarks: 100,
      grade: 'A+',
      teacher: 'Mr. Silva',
      remarks: 'Outstanding performance.'
    },
    {
      id: 4,
      exam: 'Monthly Test - November',
      subject: 'Combined Mathematics',
      date: '2026-11-15',
      marks: 75,
      totalMarks: 100,
      grade: 'B',
      teacher: 'Mr. Perera',
      remarks: 'Good progress.'
    },
    {
      id: 5,
      exam: 'Monthly Test - November',
      subject: 'Physics',
      date: '2026-11-14',
      marks: 82,
      totalMarks: 100,
      grade: 'A',
      teacher: 'Mrs. Fernando',
      remarks: 'Very good performance.'
    },
    {
      id: 6,
      exam: 'Monthly Test - November',
      subject: 'Chemistry',
      date: '2026-11-13',
      marks: 70,
      totalMarks: 100,
      grade: 'B',
      teacher: 'Mr. Silva',
      remarks: 'Good effort.'
    }
  ]

  const filteredResults = results.filter(item =>
    selectedExam === 'All' || item.exam === selectedExam
  )

  const average = filteredResults.length > 0
    ? Math.round(
        filteredResults.reduce(
          (total, item) => total + (item.marks / item.totalMarks) * 100,
          0
        ) / filteredResults.length
      )
    : 0

  const highestMark = filteredResults.length > 0
    ? Math.max(
        ...filteredResults.map(item =>
          (item.marks / item.totalMarks) * 100
        )
      )
    : 0

  const getGradeClass = grade => {
    if (grade === 'A+') return 'excellent'
    if (grade === 'A') return 'grade-a'
    if (grade === 'B') return 'grade-b'
    if (grade === 'C') return 'grade-c'
    return 'grade-other'
  }

  const getGrade = percentage => {
    if (percentage >= 85) return 'A+'
    if (percentage >= 75) return 'A'
    if (percentage >= 65) return 'B'
    if (percentage >= 50) return 'C'
    return 'S'
  }

  return (
    <div className="student-results-page">

      {/* Header */}

      <div className="student-results-header">
        <div>
          <h1>Results & Reports</h1>
          <p>Review your examination results and academic performance.</p>
        </div>

        <select
          value={selectedExam}
          onChange={e => {
            setSelectedExam(e.target.value)
            setSelectedResult(null)
          }}
        >
          <option value="All">All Examinations</option>
          <option value="Monthly Test - December">December Test</option>
          <option value="Monthly Test - November">November Test</option>
        </select>
      </div>

      {/* Summary Cards */}

      <div className="student-results-stats">

        <div className="student-result-stat">
          <div className="student-result-stat-icon blue">📊</div>
          <div>
            <p>Average Marks</p>
            <h2>{average}%</h2>
          </div>
        </div>

        <div className="student-result-stat">
          <div className="student-result-stat-icon green">🏆</div>
          <div>
            <p>Highest Mark</p>
            <h2>{highestMark}%</h2>
          </div>
        </div>

        <div className="student-result-stat">
          <div className="student-result-stat-icon purple">📝</div>
          <div>
            <p>Exam Records</p>
            <h2>{filteredResults.length}</h2>
          </div>
        </div>

        <div className="student-result-stat">
          <div className="student-result-stat-icon orange">⭐</div>
          <div>
            <p>Subjects</p>
            <h2>
              {new Set(filteredResults.map(item => item.subject)).size}
            </h2>
          </div>
        </div>

      </div>

      {/* Performance Overview */}

      <div className="student-results-overview">

        <div>
          <h2>Academic Performance</h2>
          <p>Your average performance for the selected examination records.</p>
        </div>

        <div className="student-results-progress-info">
          <span>Average Score</span>
          <strong>{average}%</strong>
        </div>

        <div className="student-results-progress-track">
          <div
            className="student-results-progress-fill"
            style={{ width: `${average}%` }}
          ></div>
        </div>

        <p>
          {average >= 75
            ? 'You are achieving strong results. Keep up your good work!'
            : 'Keep practising and reviewing your lessons to improve your results.'}
        </p>

      </div>

      {/* Results Table */}

      <div className="student-results-history">

        <div className="student-results-history-header">
          <div>
            <h2>Examination Results</h2>
            <p>Detailed marks and grades for each subject.</p>
          </div>
        </div>

        <div className="student-results-table-wrapper">

          <table className="student-results-table">

            <thead>
              <tr>
                <th>Subject</th>
                <th>Examination</th>
                <th>Date</th>
                <th>Marks</th>
                <th>Percentage</th>
                <th>Grade</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredResults.length > 0 ? (
                filteredResults.map(item => {
                  const percentage = Math.round(
                    (item.marks / item.totalMarks) * 100
                  )

                  return (
                    <tr key={item.id}>
                      <td>{item.subject}</td>
                      <td>{item.exam}</td>
                      <td>
                        {new Date(item.date).toLocaleDateString('en-GB')}
                      </td>
                      <td>
                        {item.marks}/{item.totalMarks}
                      </td>
                      <td>{percentage}%</td>
                      <td>
                        <span className={`student-result-grade ${
                          getGradeClass(item.grade)
                        }`}>
                          {item.grade}
                        </span>
                      </td>
                      <td>
                        <button
                          className="student-result-view-btn"
                          onClick={() => setSelectedResult(item)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan="7" className="student-results-empty">
                    No examination results found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        <div className="student-results-footer">
          Showing {filteredResults.length} result records
        </div>

      </div>

      {/* Subject Performance */}

      <div className="student-subject-performance">

        <h2>Subject Performance</h2>
        <p>Percentage achieved in each subject for the selected records.</p>

        <div className="student-subject-performance-list">

          {[...new Set(filteredResults.map(item => item.subject))].map(subject => {

            const subjectResults = filteredResults.filter(
              item => item.subject === subject
            )

            const subjectAverage = Math.round(
              subjectResults.reduce(
                (total, item) =>
                  total + (item.marks / item.totalMarks) * 100,
                0
              ) / subjectResults.length
            )

            return (
              <div className="student-subject-performance-item" key={subject}>

                <div className="student-subject-performance-info">
                  <span>{subject}</span>
                  <strong>{subjectAverage}%</strong>
                </div>

                <div className="student-subject-progress-track">
                  <div
                    className="student-subject-progress-fill"
                    style={{ width: `${subjectAverage}%` }}
                  ></div>
                </div>

              </div>
            )
          })}

          {filteredResults.length === 0 && (
            <p className="student-results-empty-message">
              No subject performance data available.
            </p>
          )}

        </div>

      </div>

      {/* Result Details Modal */}

      {selectedResult && (

        <div
          className="student-result-modal-overlay"
          onClick={() => setSelectedResult(null)}
        >

          <div
            className="student-result-modal"
            onClick={e => e.stopPropagation()}
          >

            <div className="student-result-modal-header">
              <h2>Result Details</h2>
              <button onClick={() => setSelectedResult(null)}>×</button>
            </div>

            <div className="student-result-modal-grade">
              <span className={getGradeClass(selectedResult.grade)}>
                {selectedResult.grade}
              </span>
              <p>Final Grade</p>
            </div>

            <div className="student-result-detail-row">
              <span>Subject</span>
              <strong>{selectedResult.subject}</strong>
            </div>

            <div className="student-result-detail-row">
              <span>Examination</span>
              <strong>{selectedResult.exam}</strong>
            </div>

            <div className="student-result-detail-row">
              <span>Teacher</span>
              <strong>{selectedResult.teacher}</strong>
            </div>

            <div className="student-result-detail-row">
              <span>Date</span>
              <strong>
                {new Date(selectedResult.date).toLocaleDateString('en-GB')}
              </strong>
            </div>

            <div className="student-result-detail-row">
              <span>Marks</span>
              <strong>
                {selectedResult.marks}/{selectedResult.totalMarks}
              </strong>
            </div>

            <div className="student-result-detail-row">
              <span>Percentage</span>
              <strong>
                {Math.round(
                  (selectedResult.marks / selectedResult.totalMarks) * 100
                )}%
              </strong>
            </div>

            <div className="student-result-remarks">
              <span>Teacher's Remarks</span>
              <p>{selectedResult.remarks}</p>
            </div>

            <button
              className="student-result-modal-close"
              onClick={() => setSelectedResult(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  )
}

export default Results
