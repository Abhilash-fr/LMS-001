import { Routes, Route } from 'react-router-dom';

import Home from './pages/customer/Home.jsx';
import Login from './pages/customer/Login.jsx';
import Signup from './pages/customer/Signup.jsx';
import TeacherDashboard from './pages/teacher/TeacherDashboard'

import './App.css';

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      <Route
        path="/teacher/dashboard"
        element={<TeacherDashboard />}
      />

    </Routes>
  )
}

export default App

