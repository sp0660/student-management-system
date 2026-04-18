import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './AddStudent.css';

const AddStudent = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    rollNo: '',
    name: '',
    email: '',
    phone: '',
    course: '',
    semester: '',
    address: '',
    dob: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {

      await axios.post('http://localhost:5000/api/students', formData);

      setMessage('✅ Student added successfully');

      setTimeout(() => {
        navigate('/students');
      }, 1500);

    } catch (error) {

      setMessage(
        `❌ ${error.response?.data?.message || 'Something went wrong'}`
      );

    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="add-student-page">

      <div className="form-container">

        <h2>➕ Add New Student</h2>

        {message && <p className="message">{message}</p>}

        <form onSubmit={handleSubmit} className="student-form">

          <div className="form-row">

            <div className="form-group">
              <label>Roll Number *</label>
              <input
                type="text"
                name="rollNo"
                value={formData.rollNo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Student Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone *</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Course *</label>
              <input
                type="text"
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Semester *</label>
              <input
                type="text"
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
              />
            </div>

          </div>

          <button type="submit" disabled={loading} className="submit-btn">

            {loading ? "Adding..." : "Add Student"}

          </button>

          <Link to="/students" className="back-link">
            ← Back to Students
          </Link>

        </form>

      </div>

    </div>

  );
};

export default AddStudent;