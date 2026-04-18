import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import './EditStudent.css';

const EditStudent = () => {

  const { id } = useParams();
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

  useEffect(() => {
    fetchStudent();
  }, []);

  const fetchStudent = async () => {

    const res = await axios.get(`http://localhost:5000/api/students/${id}`);

    setFormData(res.data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    await axios.put(
      `http://localhost:5000/api/students/${id}`,
      formData
    );

    navigate('/students');
  };

  return (
    <div className="edit-page">

      <h2>️ Edit Student</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          name="course"
          value={formData.course}
          onChange={handleChange}
        />

        <input
          name="semester"
          value={formData.semester}
          onChange={handleChange}
        />

        <button type="submit">Update</button>

      </form>

    </div>
  );
};

export default EditStudent;