import React, { useState } from "react";
import "./ProfileCompanyPage.css";

export default function ProfileCompanyPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [companyData, setCompanyData] = useState({
    companyName: "TechCorp Inc.",
    industry: "Information Technology",
    companySize: "500-1000 employees",
    foundedYear: "2010",
    email: "contact@techcorp.com",
    phone: "+1 555 987-6543",
    website: "https://techcorp.com",
    headquarters: "San Francisco, CA",
    description: "Leading technology company specializing in innovative software solutions and digital transformation services for enterprises worldwide.",
    mission: "To empower businesses through cutting-edge technology and innovative solutions that drive digital transformation.",
    benefits: "Competitive salary, Health insurance, Remote work options, Professional development, Flexible hours",
  });

  const [editedData, setEditedData] = useState({ ...companyData });
  const [files, setFiles] = useState([
    { id: 1, name: "Business_Registration.pdf", date: "2025-08-15", size: "512 KB" },
    { id: 2, name: "Tax_Certificate_2025.pdf", date: "2025-07-10", size: "324 KB" },
    { id: 3, name: "Company_Brochure.pdf", date: "2025-06-20", size: "2.1 MB" },
  ]);
  const [logoPreview, setLogoPreview] = useState(null);

  const companySizes = [
    "1-10 employees",
    "11-50 employees",
    "51-200 employees",
    "201-500 employees",
    "500-1000 employees",
    "1000-5000 employees",
    "5000+ employees",
  ];

  const industries = [
    "Information Technology",
    "Healthcare",
    "Finance",
    "Education",
    "Manufacturing",
    "Retail",
    "Consulting",
    "Other",
  ];

  const handleEdit = () => {
    setIsEditing(true);
    setEditedData({ ...companyData });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedData({ ...companyData });
  };

  const handleSave = () => {
    setCompanyData({ ...editedData });
    setIsEditing(false);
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

  const handleLogoChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    setLogoPreview(null);
    document.getElementById("logo-upload").value = "";
  };

  const displayData = isEditing ? editedData : companyData;

  return (
    <div className="profile-company-page">
      <div className="profile-company-container">
        {/* Left Section - Company Logo */}
        <div className="profile-company-avatar-section">
          <div className="company-card">
            <div className="card-header">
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
              <span>Company Logo</span>
            </div>
            <div className="company-logo-circle">
              {logoPreview ? (
                <img src={logoPreview} alt="Company Logo" className="company-logo-image" />
              ) : (
                <span className="company-initials">TC</span>
              )}
            </div>
            {isEditing && (
              <div className="logo-actions">
                <input
                  type="file"
                  id="logo-upload"
                  accept="image/*"
                  onChange={handleLogoChange}
                  style={{ display: "none" }}
                />
                <label htmlFor="logo-upload" className="logo-btn upload">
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
                  Upload Logo
                </label>
                {logoPreview && (
                  <button
                    className="logo-btn remove"
                    onClick={handleRemoveLogo}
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

            <div className="verification-section">
              <h3>Verification Status</h3>
              <div className="verified-badge">
                <svg
                  className="check-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Verified Company
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Company Information */}
        <div className="profile-company-info-section">
          <div className="profile-page-header">
            <h1>Company Profile</h1>
            <p className="subtitle1">
              Manage your company information and showcase your organization
            </p>
          </div>

          {/* Company Basic Information Card */}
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
              <span>Basic Information</span>
            </div>
            <p className="card-description">
              Essential details about your company and organization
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
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                  Company Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-input"
                    value={displayData.companyName}
                    onChange={(e) => handleChange("companyName", e.target.value)}
                  />
                ) : (
                  <div className="info-display">{displayData.companyName}</div>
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
                  Industry
                </label>
                {isEditing ? (
                  <select
                    className="info-select"
                    value={displayData.industry}
                    onChange={(e) => handleChange("industry", e.target.value)}
                  >
                    {industries.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="info-display">{displayData.industry}</div>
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
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  Company Size
                </label>
                {isEditing ? (
                  <select
                    className="info-select"
                    value={displayData.companySize}
                    onChange={(e) => handleChange("companySize", e.target.value)}
                  >
                    {companySizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="info-display">{displayData.companySize}</div>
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
                  Founded Year
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-input"
                    value={displayData.foundedYear}
                    onChange={(e) => handleChange("foundedYear", e.target.value)}
                  />
                ) : (
                  <div className="info-display">{displayData.foundedYear}</div>
                )}
              </div>
            </div>
          </div>

          {/* Contact Information Card */}
          <div className="form-card">
            <div className="card-title">
              <svg
                className="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span>Contact Information</span>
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
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  Website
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
                  Headquarters
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    className="info-input"
                    value={displayData.headquarters}
                    onChange={(e) => handleChange("headquarters", e.target.value)}
                  />
                ) : (
                  <div className="info-display">{displayData.headquarters}</div>
                )}
              </div>
            </div>
          </div>

          {/* Company Description Card */}
          <div className="form-card">
            <div className="card-title">
              <svg
                className="icon"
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
              <span>Company Description</span>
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
                </svg>
                About the Company
              </label>
              {isEditing ? (
                <textarea
                  className="info-input bio"
                  value={displayData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  rows="4"
                />
              ) : (
                <div className="info-display bio">{displayData.description}</div>
              )}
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
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                Mission Statement
              </label>
              {isEditing ? (
                <textarea
                  className="info-input bio"
                  value={displayData.mission}
                  onChange={(e) => handleChange("mission", e.target.value)}
                  rows="3"
                />
              ) : (
                <div className="info-display bio">{displayData.mission}</div>
              )}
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
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Benefits & Perks
              </label>
              {isEditing ? (
                <textarea
                  className="info-input bio"
                  value={displayData.benefits}
                  onChange={(e) => handleChange("benefits", e.target.value)}
                  rows="3"
                />
              ) : (
                <div className="info-display bio">{displayData.benefits}</div>
              )}
            </div>
          </div>

          {/* Company Documents Section */}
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
              <span>Company Documents</span>
            </div>
            <p className="card-description">
              Important documents and certifications
            </p>

            {/* Files Action Bar */}
            <div className="files-action-bar">
              <div className="files-actions-left">
                {isEditing ? (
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
                ) : (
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
                  <option value="all">All Documents</option>
                  <option value="certificate">Certificates</option>
                  <option value="legal">Legal Documents</option>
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

            <ul className="company-files-list">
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
                Edit Company Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
