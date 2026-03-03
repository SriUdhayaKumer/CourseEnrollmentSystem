

import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'

import './App.css'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import HomePage from './pages/HomePage.jsx'
import Aboutus from './pages/Aboutus.jsx'
import Courses from './pages/Courses.jsx'
import Application from './pages/Application.jsx'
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
          <Route path="/Courses" element={<Courses />} />
          <Route path="/Aboutus" element={<Aboutus />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
