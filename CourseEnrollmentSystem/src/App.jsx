

import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'

import './App.css'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import AdminCourses from './pages/AdminCourses.jsx' 


import HomePage from './pages/HomePage.jsx'
import Application from './pages/Application.jsx'
import ApplicationStatus from './pages/ApplicationStatus.jsx'
import Aboutus from './pages/Aboutus.jsx'
import Courses from './pages/Courses.jsx'

 


import AdminPage from './pages/AdminPage.jsx' 
import  AdminApplication from './pages/AdminApplication.jsx'
import AdminStudent from './pages/AdminStudent.jsx'
function App() {


  return (
    <>

    
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/HomePage" element={<HomePage />} />
          <Route path="/Application" element={<Application />} />
          <Route path="/ApplicationStatus" element={<ApplicationStatus />} />
          <Route path="/Courses" element={<Courses />} />
          <Route path="/Aboutus" element={<Aboutus />} />
        </Routes>
      </Router>


{/* 
       <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
         <Route path="/HomePage" element={<AdminPage />} />
         <Route path="/AdminApplications" element={<AdminApplication />} />
         <Route path="/AdminStudent" element={<AdminStudent />} />
         <Route path="/Courses" element={<AdminCourses />} />
        </Routes>
      </Router>  */}
    
    </>
  )
}

export default App
