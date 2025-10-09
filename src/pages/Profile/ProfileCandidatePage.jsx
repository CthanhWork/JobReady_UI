import React, { useState } from "react";
import "./ProfileCandidatePage.css";

export default function ProfileCandidatePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: "John Doe",
    email: "john.doe@gmail.com",
    phone: "+1 555 123-4567",
    birthDate: "1990-05-15",
    employmentStatus: "Employed",
    company: "TechCorp Inc.",
    jobTitle: "Senior Software Engineer",
    location: "San Francisco, CA",
    website: "https://johndoe.dev",
    bio: "Passionate software engineer with 5+ years of experience in building scalable web applications and leading development teams.",
  });

  const [editedData, setEditedData] = useState({ ...profileData });
  const [files, setFiles] = useState([
    { id: 1, name: "CV_JohnDoe.pdf", date: "2025-10-01", size: "245 KB" },
    { id: 2, name: "Portfolio_JohnDoe.zip", date: "2025-09-15", size: "1.2 MB" },
  ]);
  const [avatarPreview, setAvatarPreview] = useState(null);

  const employmentStatuses = [
    "Employed",
    "Unemployed",
    "Self-Employed",
    "Freelancer",
    "Student",
    "Looking for Opportunities",
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditedData({ ...profileData });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedData({ ...profileData });
  };

  const handleSave = () => {
    setProfileData({ ...editedData });
    setIsEditing(false);
    // Có thể thêm API call ở đây để lưu dữ liệu lên server
    console.log("Saved data:", editedData);
  };

  const handleChange = (field, value) => {
    setEditedData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFileUpload = (event) => {
    const uploadedFiles = Array.from(event.target.files);
    const newFiles = uploadedFiles.map((file, index) => ({
      id: files.length + index + 1,
      name: file.name,
      date: new Date().toISOString().split("T")[0],
      size: `${(file.size / 1024).toFixed(0)} KB`,
    }));
    setFiles([...files, ...newFiles]);
  };

  const handleFileDelete = (fileId) => {
    setFiles(files.filter((file) => file.id !== fileId));
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveAvatar = () => {
    setAvatarPreview(null);
    document.getElementById("avatar-upload").value = "";
  };

  const displayData = isEditing ? editedData : profileData;

  return (
    <div className="profile-candidate-page">
      <div className="profile-candidate-container">
        {/* Left Section - Avatar */}
        <div className="profile-candidate-avatar-section">
          <div className="avatar-card">
            <div className="card-title avatar-title">
              <svg
                className="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span>Profile Picture</span>
            </div>
            <div className="avatar-wrapper">
              <div className="avatar-circle">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Profile" className="avatar-image" />
                ) : (
                  <span className="avatar-initials">JD</span>
                )}
              </div>
              {isEditing && (
                <div className="avatar-actions">
                  <input
                    type="file"
                    id="avatar-upload"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    style={{ display: "none" }}
                  />
                  <label htmlFor="avatar-upload" className="avatar-btn upload">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    Upload
                  </label>
                  {avatarPreview && (
                    <button
                      className="avatar-btn remove"
                      onClick={handleRemoveAvatar}
                      type="button"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        <line x1="10" y1="11" x2="10" y2="17" />
                        <line x1="14" y1="11" x2="14" y2="17" />
                      </svg>
                      Remove
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="status-section">
              <h3>Current Status</h3>
              {isEditing ? (
                <select
                  className="status-select"
                  value={displayData.employmentStatus}
                  onChange={(e) => handleChange("employmentStatus", e.target.value)}
                >
                  {employmentStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="status-badge">{displayData.employmentStatus}</div>
              )}
            </div>
          </div>
        </div>

        {/* Right Section - Information Display */}
        <div className="profile-candidate-info-section">
          <div className="profile-page-header">
            <h1>Profile Information</h1>
            <p className="subtitle1">
              View your profile details and professional information
            </p>
          </div>

          {/* Personal Information Card */}
          <div className="form-card">
            <div className="card-title">
              <svg
                className="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>Personal Information</span>
            </div>
            <p className="card-description">
              Update your personal details and professional information
            </p>

            <div className="form-row">
              <div className="form-field">
                <label>
                  <svg
                    className="field-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-input"
                    value={displayData.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                  />
                ) : (
                  <div className="info-display">{displayData.fullName}</div>
                )}
              </div>
              <div className="form-field">
                <label>
                  <svg
                    className="field-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  Date of Birth
                </label>
                {isEditing ? (
                  <input
                    type="date"
                    className="info-input"
                    value={displayData.birthDate}
                    onChange={(e) => handleChange("birthDate", e.target.value)}
                  />
                ) : (
                  <div className="info-display">{formatDate(displayData.birthDate)}</div>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label>
                  <svg
                    className="field-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    className="info-input disabled"
                    value={displayData.email}
                    disabled
                    title="Email cannot be changed"
                  />
                ) : (
                  <div className="info-display">{displayData.email}</div>
                )}
              </div>
              <div className="form-field">
                <label>
                  <svg
                    className="field-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Phone Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    className="info-input"
                    value={displayData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                  />
                ) : (
                  <div className="info-display">{displayData.phone}</div>
                )}
              </div>
            </div>
          </div>

          {/* Professional Details Card */}
          <div className="form-card">
            <div className="card-title">
              <svg
                className="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
              <span>Professional Details</span>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label>Company</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-input"
                    value={displayData.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                  />
                ) : (
                  <div className="info-display">{displayData.company}</div>
                )}
              </div>
              <div className="form-field">
                <label>Job Title / Position</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-input"
                    value={displayData.jobTitle}
                    onChange={(e) => handleChange("jobTitle", e.target.value)}
                  />
                ) : (
                  <div className="info-display">{displayData.jobTitle}</div>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label>
                  <svg
                    className="field-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Location
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-input"
                    value={displayData.location}
                    onChange={(e) => handleChange("location", e.target.value)}
                  />
                ) : (
                  <div className="info-display">{displayData.location}</div>
                )}
              </div>
              <div className="form-field">
                <label>
                  <svg
                    className="field-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  Website / Portfolio
                </label>
                {isEditing ? (
                  <input
                    type="url"
                    className="info-input"
                    value={displayData.website}
                    onChange={(e) => handleChange("website", e.target.value)}
                  />
                ) : (
                  <div className="info-display">
                    <a
                      href={displayData.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {displayData.website}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="form-field full-width">
              <label>
                <svg
                  className="field-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
                About / Bio
              </label>
              {isEditing ? (
                <textarea
                  className="info-input bio"
                  value={displayData.bio}
                  onChange={(e) => handleChange("bio", e.target.value)}
                  rows="5"
                />
              ) : (
                <div className="info-display bio">{displayData.bio}</div>
              )}
            </div>
          </div>

          {/* User Files Section */}
          <div className="form-card">
            <div className="card-title">
              <svg
                className="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                <polyline points="13 2 13 9 20 9" />
              </svg>
              <span>User Files</span>
            </div>
            <p className="card-description">Manage and download your uploaded files</p>
            
            {/* Files Action Bar */}
            <div className="files-action-bar">
              <div className="files-actions-left">
                {isEditing && (
                  <>
                    <input
                      type="file"
                      id="file-upload"
                      multiple
                      onChange={handleFileUpload}
                      style={{ display: "none" }}
                    />
                    <label htmlFor="file-upload" className="btn-secondary upload-btn">
                      <svg
                        className="btn-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                      </svg>
                      Upload Files
                    </label>
                  </>
                )}
                {!isEditing && (
                  <button className="btn-secondary">
                    <svg
                      className="btn-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download All
                  </button>
                )}
              </div>
              <div className="files-actions-right">
                <select className="files-filter">
                  <option value="all">All Files</option>
                  <option value="pdf">PDF Files</option>
                  <option value="image">Images</option>
                  <option value="document">Documents</option>
                  <option value="other">Other</option>
                </select>
                <select className="files-sort">
                  <option value="date-desc">Newest First</option>
                  <option value="date-asc">Oldest First</option>
                  <option value="name-asc">Name (A-Z)</option>
                  <option value="name-desc">Name (Z-A)</option>
                </select>
              </div>
            </div>

            <ul className="user-files-list">
              {files.map((file) => (
                <li key={file.id}>
                  <div className="file-info">
                    <a href="#" download>
                      {file.name}
                    </a>
                    <span className="file-meta">
                      Uploaded: {file.date} • {file.size}
                    </span>
                  </div>
                  <div className="file-actions">
                    {!isEditing && (
                      <button className="btn-icon-action" title="Download">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                      </button>
                    )}
                    {isEditing && (
                      <button
                        className="btn-icon-action delete"
                        title="Delete"
                        onClick={() => handleFileDelete(file.id)}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          <line x1="10" y1="11" x2="10" y2="17" />
                          <line x1="14" y1="11" x2="14" y2="17" />
                        </svg>
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            {isEditing ? (
              <>
                <button className="btn-cancel" onClick={handleCancel}>
                  Cancel
                </button>
                <button className="btn-save" onClick={handleSave}>
                  Save Changes
                </button>
              </>
            ) : (
              <button className="btn-edit" onClick={handleEdit}>
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
