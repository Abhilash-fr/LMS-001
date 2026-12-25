
import { useState } from 'react'
import './StudentProfile.css'

function StudentProfile() {

  const initialProfile = {
    fullName: 'Kasun Perera',
    studentId: 'STU2026001',
    email: 'kasun@example.com',
    phone: '0771234567',
    dateOfBirth: '2005-06-15',
    gender: 'Male',
    address: 'Polonnaruwa, Sri Lanka',
    school: 'Example National School',
    grade: 'Grade 12',
    academicYear: '2026',
    guardianName: 'Sunil Perera',
    guardianPhone: '0711234567'
  }

  const [profile, setProfile] = useState(initialProfile)
  const [originalProfile, setOriginalProfile] = useState(initialProfile)
  const [isEditing, setIsEditing] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target

    setProfile(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleEdit = () => {
    setOriginalProfile({ ...profile })
    setIsEditing(true)
  }

  const handleSave = () => {
    if (!profile.fullName.trim() || !profile.email.trim()) {
      alert('Full name and email are required.')
      return
    }

    setOriginalProfile({ ...profile })
    setIsEditing(false)
    alert('Profile updated successfully!')
  }

  const handleCancel = () => {
    setProfile({ ...originalProfile })
    setIsEditing(false)
  }

  const fields = [
    { label: 'Full Name', name: 'fullName', type: 'text' },
    { label: 'Email Address', name: 'email', type: 'email' },
    { label: 'Phone Number', name: 'phone', type: 'tel' },
    { label: 'Date of Birth', name: 'dateOfBirth', type: 'date' },
    { label: 'Gender', name: 'gender', type: 'text' },
    { label: 'Address', name: 'address', type: 'text' },
    { label: 'School', name: 'school', type: 'text' },
    { label: 'Grade', name: 'grade', type: 'text' },
    { label: 'Academic Year', name: 'academicYear', type: 'text' },
    { label: 'Guardian Name', name: 'guardianName', type: 'text' },
    { label: 'Guardian Phone', name: 'guardianPhone', type: 'tel' }
  ]

  const profileCompletion = Math.round(
    (fields.filter(field =>
      String(profile[field.name]).trim() !== ''
    ).length / fields.length) * 100
  )

  return (
    <div className="student-profile-page">

      {/* Page Header */}

      <div className="student-profile-header">
        <div>
          <h1>My Profile</h1>
          <p>View and manage your personal and academic information.</p>
        </div>

        {!isEditing ? (
          <button
            className="student-profile-edit-btn"
            onClick={handleEdit}
          >
            ✏️ Edit Profile
          </button>
        ) : (
          <div className="student-profile-header-actions">
            <button
              className="student-profile-cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              className="student-profile-save-btn"
              onClick={handleSave}
            >
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Profile Overview */}

      <div className="student-profile-overview">

        <div className="student-profile-avatar">
          {profile.fullName.charAt(0).toUpperCase()}
        </div>

        <div className="student-profile-overview-info">
          <h2>{profile.fullName}</h2>
          <p>Student ID: {profile.studentId}</p>
          <span>{profile.grade} Student</span>
        </div>

        <div className="student-profile-completion">
          <div className="student-profile-completion-info">
            <span>Profile Completion</span>
            <strong>{profileCompletion}%</strong>
          </div>

          <div className="student-profile-completion-track">
            <div
              className="student-profile-completion-fill"
              style={{ width: `${profileCompletion}%` }}
            ></div>
          </div>
        </div>

      </div>

      {/* Personal Information */}

      <div className="student-profile-section">

        <div className="student-profile-section-header">
          <div>
            <h2>Personal Information</h2>
            <p>Your basic personal details.</p>
          </div>
        </div>

        <div className="student-profile-fields">

          {fields.slice(0, 6).map(field => (
            <div className="student-profile-field" key={field.name}>

              <label>{field.label}</label>

              {isEditing ? (
                <input
                  type={field.type}
                  name={field.name}
                  value={profile[field.name]}
                  onChange={handleChange}
                />
              ) : (
                <p>{profile[field.name] || 'Not provided'}</p>
              )}

            </div>
          ))}

        </div>

      </div>

      {/* Academic Information */}

      <div className="student-profile-section">

        <div className="student-profile-section-header">
          <div>
            <h2>Academic Information</h2>
            <p>Your school and educational details.</p>
          </div>
        </div>

        <div className="student-profile-fields">

          {fields.slice(6, 9).map(field => (
            <div className="student-profile-field" key={field.name}>

              <label>{field.label}</label>

              {isEditing ? (
                <input
                  type={field.type}
                  name={field.name}
                  value={profile[field.name]}
                  onChange={handleChange}
                />
              ) : (
                <p>{profile[field.name] || 'Not provided'}</p>
              )}

            </div>
          ))}

        </div>

      </div>

      {/* Guardian Information */}

      <div className="student-profile-section">

        <div className="student-profile-section-header">
          <div>
            <h2>Guardian Information</h2>
            <p>Contact details of your parent or guardian.</p>
          </div>
        </div>

        <div className="student-profile-fields">

          {fields.slice(9, 11).map(field => (
            <div className="student-profile-field" key={field.name}>

              <label>{field.label}</label>

              {isEditing ? (
                <input
                  type={field.type}
                  name={field.name}
                  value={profile[field.name]}
                  onChange={handleChange}
                />
              ) : (
                <p>{profile[field.name] || 'Not provided'}</p>
              )}

            </div>
          ))}

        </div>

      </div>

      {/* Student ID */}

      <div className="student-profile-id-note">
        <span>🔒</span>
        <div>
          <strong>Student ID: {profile.studentId}</strong>
          <p>Your student ID is a unique identification number.</p>
        </div>
      </div>

    </div>
  )
}

export default StudentProfile
