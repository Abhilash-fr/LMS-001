import { Routes, Route } from 'react-router-dom';

import Home from './pages/customer/Home.jsx';
import Login from './pages/customer/Login.jsx';
import Signup from './pages/customer/Signup.jsx';

import TeacherDashboard from './pages/teacher/TeacherDashboard'
import MyClasses from './pages/teacher/MyClasses'
import Students from './pages/teacher/Students'
import Attendance from './pages/teacher/Attendance'
import Timetable from './pages/teacher/Timetable'
import Payments from './pages/teacher/Payments'
import Reports from './pages/teacher/Reports.jsx';
import TeacherProfile from './pages/teacher/TeacherProfile.jsx';
import StudentMarks from './pages/teacher/StudentMarks'

import StudentLayout from './components/student/StudentLayout'
import StudentDashboard from './pages/student/StudentDashboard'
import MyClassesStudent from './pages/student/MyClasses.jsx'
import StudentTimetable from './pages/student/Timetable.jsx'
import StudentAttendance from './pages/student/Attendance.jsx'
import StudentPayments from './pages/student/Payments.jsx'
import LearningMaterials from './pages/student/LearningMaterials.jsx'
import Results from './pages/student/Results.jsx';
import StudentProfile from './pages/student/StudentProfile.jsx';
import StudentGrowth from './pages/student/StudentGrowth'
import TeacherLayout from './components/teacher/TeacherLayout'

import './App.css';

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
      <Route path="/teacher/classes" element={<MyClasses />} />
      <Route path="/teacher/students" element={<Students />} />
      <Route path="/teacher/attendance" element={<Attendance />} />
      <Route path="/teacher/timetable" element={<Timetable />} /> 
      <Route path="/teacher/payments" element={<Payments />} /> 
      <Route path="/teacher/reports" element={<Reports />} />
      <Route path="/teacher/profile" element={<TeacherProfile />} />
      <Route path="/student/growth" element={
        <StudentLayout>
          <StudentGrowth />
        </StudentLayout>
      } />

      <Route path="/student/dashboard" element={
      <StudentLayout>
        <StudentDashboard /> 
      </StudentLayout>
      } />

      <Route path="/student/classes" element={
      <StudentLayout>
        <MyClassesStudent /> 
      </StudentLayout>
      } />

      <Route path="/student/timetable" element={
      <StudentLayout>
        <StudentTimetable /> 
      </StudentLayout>
      } />

      <Route path="/student/attendance" element={
      <StudentLayout>
        <StudentAttendance /> 
      </StudentLayout>
      } />

      <Route path="/student/payments" element={
      <StudentLayout>
        <StudentPayments /> 
      </StudentLayout>
      } />

      <Route path="/student/materials" element={
      <StudentLayout>
        <LearningMaterials /> 
      </StudentLayout>
      } />

      <Route path="/student/results" element={
      <StudentLayout>
        <Results /> 
      </StudentLayout>
      } />

      <Route path="/student/profile" element={
      <StudentLayout>
        <StudentProfile /> 
      </StudentLayout>
      } />

      <Route path="/teacher/marks" element={
        <TeacherLayout>
           <StudentMarks />
         </TeacherLayout>
      } />

    </Routes>
  )
}

export default App

