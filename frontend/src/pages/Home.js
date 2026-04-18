import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">

          <h1 className="hero-title">
            Welcome to <span className="highlight">R.V.I.</span> System
          </h1>

          <p className="hero-subtitle">
            Efficiently manage student records digitally. Add, view, update, and delete student information with ease.
          </p>

          <div className="hero-buttons">
            <Link to="/add-student" className="btn btn-primary">
              ➕ Add New Student
            </Link>

            <Link to="/students" className="btn btn-secondary">
              📋 View All Students
            </Link>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">

        <h2 className="section-title">Key Features</h2>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Add Students</h3>
            <p>Quickly register new students with full details</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>View Records</h3>
            <p>See all students in organized format</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✏️</div>
            <h3>Update Data</h3>
            <p>Edit student details anytime</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🗑️</div>
            <h3>Delete Records</h3>
            <p>Remove incorrect or old data safely</p>
          </div>

        </div>

      </section>

    </div>
  );
};

export default Home;