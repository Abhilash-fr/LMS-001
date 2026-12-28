import { useMarks } from '../../context/MarksContext'
import './StudentGrowth.css'

const STUDENT_ID = 'STU001'

function StudentGrowth() {

  const { marks } = useMarks()

  const studentMarks = marks
    .filter(mark => mark.studentId === STUDENT_ID)
    .sort((a, b) => a.date.localeCompare(b.date))

  const percentages = studentMarks.map(mark =>
    (mark.score / mark.total) * 100
  )

  const average = percentages.length
    ? percentages.reduce((sum, value) => sum + value, 0) /
      percentages.length
    : 0

  const latest = studentMarks[studentMarks.length - 1]
  const first = studentMarks[0]

  const growth = studentMarks.length > 1
    ? (latest.score / latest.total * 100) -
      (first.score / first.total * 100)
    : 0

  const previousBySubject = {}

  const growthRows = studentMarks.map(mark => {
    const currentPercentage = (mark.score / mark.total) * 100
    const previous = previousBySubject[mark.subject]

    const improvement = previous === undefined
      ? null
      : currentPercentage - previous

    previousBySubject[mark.subject] = currentPercentage

    return {
      ...mark,
      percentage: currentPercentage,
      improvement
    }
  })

  return (
    <div className="growth-page">

      <div className="growth-heading">
        <div>
          <h1>My Student Growth</h1>
          <p>Track your academic progress and learning journey.</p>
        </div>
      </div>

      {/* Summary cards */}

      <div className="growth-summary">

        <div className="growth-card">
          <span>Average Performance</span>
          <h2>{average.toFixed(1)}%</h2>
          <small>Across recorded assessments</small>
        </div>

        <div className="growth-card">
          <span>Assessments Completed</span>
          <h2>{studentMarks.length}</h2>
          <small>Recorded assessments</small>
        </div>

        <div className="growth-card">
          <span>Overall Growth</span>
          <h2>
            {studentMarks.length > 1
              ? `${growth > 0 ? '+' : ''}${growth.toFixed(1)} pts`
              : '—'}
          </h2>
          <small>First vs latest recorded result</small>
        </div>

      </div>

      {/* Growth chart */}

      <section className="growth-section">

        <h2>My Growth Path</h2>
        <p>Assessment performance over time</p>

        {studentMarks.length === 0 ? (
          <p className="growth-empty">
            No marks have been added for your student ID yet.
          </p>
        ) : (
          <div className="growth-chart">

            {studentMarks.map(mark => {
              const percentage = (mark.score / mark.total) * 100

              return (
                <div className="growth-chart-row" key={mark.id}>

                  <div className="growth-chart-label">
                    <strong>{mark.subject}</strong>
                    <small>{mark.assessment}</small>
                  </div>

                  <div className="growth-chart-track">
                    <div
                      className="growth-chart-fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <strong className="growth-chart-value">
                    {percentage.toFixed(1)}%
                  </strong>

                </div>
              )
            })}

          </div>
        )}

      </section>

      {/* Growth path table */}

      <section className="growth-section">

        <h2>Growth Path Table</h2>
        <p>Your assessment history and improvement by subject.</p>

        <div className="growth-table-wrapper">

          <table className="growth-table">

            <thead>
              <tr>
                <th>Subject</th>
                <th>Assessment</th>
                <th>Marks</th>
                <th>Previous Result</th>
                <th>Current Result</th>
                <th>Improvement</th>
              </tr>
            </thead>

            <tbody>

              {growthRows.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    No growth records available yet.
                  </td>
                </tr>
              ) : (
                growthRows.map(mark => (
                  <tr key={mark.id}>

                    <td>{mark.subject}</td>

                    <td>{mark.assessment}</td>

                    <td>{mark.score}/{mark.total}</td>

                    <td>
                      {mark.improvement === null
                        ? 'First result'
                        : `${(mark.percentage - mark.improvement).toFixed(1)}%`}
                    </td>

                    <td>{mark.percentage.toFixed(1)}%</td>

                    <td>
                      {mark.improvement === null
                        ? '—'
                        : `${mark.improvement > 0 ? '+' : ''}${mark.improvement.toFixed(1)} pts`}
                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

      </section>

      {/* Teacher feedback */}

      <section className="growth-section">

        <h2>Teacher Feedback</h2>

        {studentMarks.filter(mark => mark.feedback?.trim()).length === 0 ? (
          <p className="growth-empty">
            No teacher feedback available yet.
          </p>
        ) : (
          studentMarks
            .filter(mark => mark.feedback?.trim())
            .map(mark => (
              <div className="growth-feedback" key={mark.id}>
                <strong>{mark.subject} – {mark.assessment}</strong>
                <p>{mark.feedback}</p>
                <small>{mark.date}</small>
              </div>
            ))
        )}

      </section>

    </div>
  )
}

export default StudentGrowth