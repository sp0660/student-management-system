import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🎓 Student Management System
        </Link>
        <ul className="nav-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/add-student">Add Student</Link></li>
          <li><Link to="/students">View Students</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;