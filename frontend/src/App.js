import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddStudent from './pages/AddStudent';
import StudentsList from './pages/StudentsList';
import EditStudent from './pages/EditStudent';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-student" element={<AddStudent />} />
            <Route path="/students" element={<StudentsList />} />
            <Route path="/edit-student/:id" element={<EditStudent />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;