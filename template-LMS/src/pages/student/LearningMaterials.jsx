
import { useState } from 'react'
import './LearningMaterials.css'

function LearningMaterials() {

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('All')
  const [selectedType, setSelectedType] = useState('All')
  const [selectedMaterial, setSelectedMaterial] = useState(null)

  const materials = [
    {
      id: 1,
      title: 'Introduction to Differentiation',
      subject: 'Combined Mathematics',
      teacher: 'Mr. Perera',
      type: 'PDF',
      size: '2.4 MB',
      date: '2026-12-20',
      description: 'Introduction, basic concepts and examples of differentiation.'
    },
    {
      id: 2,
      title: 'Mechanics - Lesson Notes',
      subject: 'Physics',
      teacher: 'Mrs. Fernando',
      type: 'PDF',
      size: '3.1 MB',
      date: '2026-12-18',
      description: 'Lesson notes covering basic mechanics concepts.'
    },
    {
      id: 3,
      title: 'Organic Chemistry Worksheet',
      subject: 'Chemistry',
      teacher: 'Mr. Silva',
      type: 'DOC',
      size: '1.2 MB',
      date: '2026-12-16',
      description: 'Practice questions related to organic chemistry.'
    },
    {
      id: 4,
      title: 'HTML and CSS Introduction',
      subject: 'Information Technology',
      teacher: 'Ms. Kumari',
      type: 'PDF',
      size: '4.5 MB',
      date: '2026-12-15',
      description: 'Introduction to web development using HTML and CSS.'
    },
    {
      id: 5,
      title: 'English Grammar Exercises',
      subject: 'English',
      teacher: 'Mr. Silva',
      type: 'DOC',
      size: '950 KB',
      date: '2026-12-12',
      description: 'Grammar exercises for classroom practice.'
    },
    {
      id: 6,
      title: 'Past Paper - Mathematics',
      subject: 'Combined Mathematics',
      teacher: 'Mr. Perera',
      type: 'PDF',
      size: '5.2 MB',
      date: '2026-12-10',
      description: 'Previous examination questions for revision.'
    }
  ]

  const filteredMaterials = materials.filter(item => {

    const searchMatch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase())

    const subjectMatch =
      selectedSubject === 'All' ||
      item.subject === selectedSubject

    const typeMatch =
      selectedType === 'All' ||
      item.type === selectedType

    return searchMatch && subjectMatch && typeMatch
  })

  const getFileIcon = type => {
    if (type === 'PDF') return '📕'
    if (type === 'DOC') return '📘'
    return '📄'
  }

  return (
    <div className="student-materials-page">

      {/* Page Header */}

      <div className="student-materials-header">
        <div>
          <h1>Learning Materials</h1>
          <p>Access notes, worksheets and resources shared by your teachers.</p>
        </div>

        <div className="student-materials-total">
          <strong>{materials.length}</strong>
          <span>Available Materials</span>
        </div>
      </div>

      {/* Summary Cards */}

      <div className="student-materials-stats">

        <div className="student-material-stat">
          <span className="student-material-stat-icon">📚</span>
          <div>
            <p>Total Materials</p>
            <h2>{materials.length}</h2>
          </div>
        </div>

        <div className="student-material-stat">
          <span className="student-material-stat-icon">📕</span>
          <div>
            <p>PDF Documents</p>
            <h2>
              {materials.filter(item => item.type === 'PDF').length}
            </h2>
          </div>
        </div>

        <div className="student-material-stat">
          <span className="student-material-stat-icon">📘</span>
          <div>
            <p>Word Documents</p>
            <h2>
              {materials.filter(item => item.type === 'DOC').length}
            </h2>
          </div>
        </div>

      </div>

      {/* Filters */}

      <div className="student-materials-filters">

        <div className="student-material-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search learning materials..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={selectedSubject}
          onChange={e => setSelectedSubject(e.target.value)}
        >
          <option value="All">All Subjects</option>
          <option value="Combined Mathematics">Combined Mathematics</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Information Technology">Information Technology</option>
          <option value="English">English</option>
        </select>

        <select
          value={selectedType}
          onChange={e => setSelectedType(e.target.value)}
        >
          <option value="All">All Types</option>
          <option value="PDF">PDF</option>
          <option value="DOC">Word Document</option>
        </select>

      </div>

      {/* Materials Grid */}

      <div className="student-materials-grid">

        {filteredMaterials.length > 0 ? (
          filteredMaterials.map(item => (

            <div className="student-material-card" key={item.id}>

              <div className="student-material-card-top">
                <div className="student-material-file-icon">
                  {getFileIcon(item.type)}
                </div>

                <span className={`student-material-type ${item.type.toLowerCase()}`}>
                  {item.type}
                </span>
              </div>

              <h3>{item.title}</h3>

              <p className="student-material-subject">
                {item.subject}
              </p>

              <p className="student-material-description">
                {item.description}
              </p>

              <div className="student-material-meta">
                <span>👨‍🏫 {item.teacher}</span>
                <span>{item.size}</span>
              </div>

              <div className="student-material-date">
                Uploaded: {new Date(item.date).toLocaleDateString('en-GB')}
              </div>

              <div className="student-material-actions">
                <button
                  className="student-material-details-btn"
                  onClick={() => setSelectedMaterial(item)}
                >
                  View Details
                </button>

                <button
                  className="student-material-download-btn"
                  onClick={() => alert('Demo only: file downloads will be enabled after backend integration.')}
                >
                  ⬇ Download
                </button>
              </div>

            </div>

          ))
        ) : (
          <div className="student-materials-empty">
            <span>📂</span>
            <h3>No materials found</h3>
            <p>Try changing your search or filters.</p>
          </div>
        )}

      </div>

      {/* Material Details Modal */}

      {selectedMaterial && (

        <div
          className="student-material-modal-overlay"
          onClick={() => setSelectedMaterial(null)}
        >

          <div
            className="student-material-modal"
            onClick={e => e.stopPropagation()}
          >

            <div className="student-material-modal-header">
              <h2>Material Details</h2>
              <button onClick={() => setSelectedMaterial(null)}>
                ×
              </button>
            </div>

            <div className="student-material-modal-icon">
              {getFileIcon(selectedMaterial.type)}
            </div>

            <h3>{selectedMaterial.title}</h3>
            <p>{selectedMaterial.description}</p>

            <div className="student-material-detail-row">
              <span>Subject</span>
              <strong>{selectedMaterial.subject}</strong>
            </div>

            <div className="student-material-detail-row">
              <span>Teacher</span>
              <strong>{selectedMaterial.teacher}</strong>
            </div>

            <div className="student-material-detail-row">
              <span>File Type</span>
              <strong>{selectedMaterial.type}</strong>
            </div>

            <div className="student-material-detail-row">
              <span>File Size</span>
              <strong>{selectedMaterial.size}</strong>
            </div>

            <div className="student-material-detail-row">
              <span>Uploaded Date</span>
              <strong>
                {new Date(selectedMaterial.date).toLocaleDateString('en-GB')}
              </strong>
            </div>

            <button
              className="student-material-modal-close"
              onClick={() => setSelectedMaterial(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  )
}

export default LearningMaterials
