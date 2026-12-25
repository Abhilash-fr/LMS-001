import { Routes, Route } from 'react-router-dom';

import Home from './pages/customer/Home.jsx';
import Login from './pages/customer/Login.jsx';
import Signup from './pages/customer/Signup.jsx';

import './App.css';

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

    </Routes>
  )
}

export default App

