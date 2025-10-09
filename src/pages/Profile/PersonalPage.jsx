// PersonalPage.jsx
import React from "react";
import "./PersonalPage.css";
import Avatar from "../../components/Avatar/Avatar";
import { peopleYouMayKnow } from "../../data/peopleData";

function PersonalPage() {
  return (
    <div className="profile-wrapper">
      <div className="profile-container">
        <header className="profile-header">
          <div className="profile-header-background"></div>
          <div className="profile-photo">
            <Avatar 
              name="Sơn Nguyễn"
              imageUrl=""
              size={150}
            />
          </div>
          <div className="profile-header-info">
            <div className="profile-info">
              <div className="profile-details">
                <h1>Sơn Nguyễn</h1>
                <p className="subtitle">
                  Student at HCM University of Technology (HUTECH) | Ho Chi Minh
                  City, Vietnam
                </p>
                <div className="contact-info">
                  <span>Contact info</span>
                  <span>Open to work</span>
                  <span>Enhance profile</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="profile-content">
          <main className="main-content">
          <section className="analytics">
            <h3>Analytics</h3>
            <p>5 profile views</p>
            <p>10 post impressions</p>
            <p>Start a post to increase engagement. Past 7 days.</p>
            <button>Show all analytics</button>
          </section>

          <section className="experience">
            <h3>Experience</h3>
            <p>
              Showcase your accomplishments and get up to 2x as many profile
              views and connections
            </p>
            <button>Add experience</button>
          </section>

          <section className="education">
            <h3>Education</h3>
            <div className="education-item">
              <img src="https://via.placeholder.com/24" alt="HUTECH Logo" />
              <div>
                <p>HUTECH - Ho Chi Minh City University of Technology</p>
                <p>2022 - 2026</p>
              </div>
            </div>
            <button>Add education</button>
          </section>

          <section className="skills">
            <h3>Skills</h3>
            <p>
              Communicate your fit for new opportunities -- 50% of hires use
              skills data to fill their roles
            </p>
            <button>Add skills</button>
          </section>

          <section className="activity">
            <h3>Activity</h3>
            <p>
              You haven't posted yet. Posts you share will be displayed here.
            </p>
            <button>Create a post</button>
            <button>Show all activity</button>
          </section>
        </main>
        </div>
      </div>

      <aside className="sidebar">
        <div className="sidebar-section">
          <h3>People you may know</h3>
          <ul>
            {peopleYouMayKnow.map((person) => (
              <li key={person.id}>
                <div className="person-info">
                  <Avatar 
                    name={person.name}
                    imageUrl={person.imageUrl}
                    size={48}
                  />
                  <div className="person-details">
                    <span className="person-name">{person.name}</span>
                    <span className="person-subtitle">{person.subtitle}</span>
                    <button className="connect-btn">
                      <span className="connect-icon">+</span>
                      Connect
                    </button>
                  </div>
                </div>
              </li>
            ))}
            <button className="show-all">Show all</button>
          </ul>
        </div>
      </aside>
    </div>
  );
}

export default PersonalPage;
