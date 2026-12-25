
import { useState } from 'react'
import TeacherLayout from '../../components/teacher/TeacherLayout'
import './TeacherProfile.css'

function TeacherProfile() {
  const [isEditing, setIsEditing] = useState(false)

  const [profile, setProfile] = useState({
    fullName: 'Kasun Perera',
    email: 'kasun.perera@gmail.com',
    phone: '0771234567',
    address: 'Polonnaruwa, Sri Lanka',
    qualification: 'BSc in Information Technology',
    subject: 'Information and Communication Technology',
    experience: '5 Years',
    bio: 'Experienced ICT teacher passionate about helping students develop their technical knowledge and practical skills.'
  })

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = (e) => {
    e.preventDefault()
    setIsEditing(false)
    alert('Profile updated successfully! (Demo only)')
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  return (
    <TeacherLayout>
      <div className="teacher-profile-page">

      {/* Page Header */}
      <div className="profile-page-heading">
        <div>
          <h1>My Profile</h1>
          <p>View and manage your personal information.</p>
        </div>

        {!isEditing && (
          <button
            className="profile-edit-btn"
            onClick={() => setIsEditing(true)}
          >
            ✏️ Edit Profile
          </button>
        )}
      </div>

      {/* Profile Overview */}
      <div className="profile-overview-card">

        <div className="profile-avatar">
          {profile.fullName.charAt(0).toUpperCase()}
        </div>

        <div className="profile-overview-details">
          <h2>{profile.fullName}</h2>
          <p>{profile.subject}</p>
          <span>Teacher Account</span>
        </div>

      </div>

      {/* Profile Information */}
      <form onSubmit={handleSave}>

        <div className="profile-information-card">

          <div className="profile-section-heading">
            <div>
              <h2>Personal Information</h2>
              <p>Your basic personal details.</p>
            </div>
          </div>

          <div className="profile-fields-grid">

            <div className="profile-field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={profile.fullName}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />
            </div>

            <div className="profile-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />
            </div>

            <div className="profile-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />
            </div>

            <div className="profile-field">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={profile.address}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />
            </div>

          </div>

        </div>

        <div className="profile-information-card">

          <div className="profile-section-heading">
            <div>
              <h2>Professional Information</h2>
              <p>Your teaching background and qualifications.</p>
            </div>
          </div>

          <div className="profile-fields-grid">

            <div className="profile-field">
              <label>Qualification</label>
              <input
                type="text"
                name="qualification"
                value={profile.qualification}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field">
              <label>Teaching Subject</label>
              <input
                type="text"
                name="subject"
                value={profile.subject}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field">
              <label>Teaching Experience</label>
              <input
                type="text"
                name="experience"
                value={profile.experience}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

          </div>

          <div className="profile-field profile-bio-field">
            <label>About Me</label>
            <textarea
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              disabled={!isEditing}
              rows="4"
            />
          </div>

        </div>

        {isEditing && (
          <div className="profile-form-actions">
            <button type="submit" className="profile-save-btn">
              Save Changes
            </button>

            <button
              type="button"
              className="profile-cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        )}

      </form>

      <p className="profile-demo-note">
        Demo mode: Profile changes are stored in frontend state only.
      </p>

    </div>
    </TeacherLayout>
  )
}

export default TeacherProfile
