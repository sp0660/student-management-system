import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './StudentsList.css';

const StudentsList = () => {

  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    try {

      const res = await axios.get('http://localhost:5000/api/students');
      setStudents(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const deleteStudent = async (id) => {

    if (window.confirm("Delete this student?")) {

      await axios.delete(`http://localhost:5000/api/students/${id}`);

      fetchStudents();
    }
  };

  return (
    <div className="students-page">

      <h2>📋 Students List</h2>

      <table className="students-table">

        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Semester</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {students.map(student => (

            <tr key={student._id}>

              <td>{student.rollNo}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>{student.semester}</td>

              <td>

                <Link to={`/edit/${student._id}`} className="edit-btn">
                  Edit
                </Link>

                <button
                  className="delete-btn"
                  onClick={() => deleteStudent(student._id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default StudentsList;