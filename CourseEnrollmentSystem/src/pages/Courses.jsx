import Navbar from "../components/Navbar"
import '../styles/Course.css'
import  mec from '../assets/ME.jpg'

import {Link} from 'react-router-dom'
export default function Courses(){

  const courses = [
    { title: "B.E Computer Science", duration: "4 Years" },
    { title: "B.E Mechanical Engineering", duration: "4 Years" ,image:mec},
    { title: "B.E Civil Engineering", duration: "4 Years" },
    { title: "B.E Electronics & Communication", duration: "4 Years" },
    { title: "B.Tech Information Technology", duration: "4 Years" },
    { title: "B.Tech Artificial Intelligence", duration: "4 Years" }
  ];
    return(
      <>
      <Navbar />
      
        <div className="card-container">
        {courses.map((course, index) => (
          <div className="card" key={index}>
            <img src={course.image} alt={course.title} />
            <h1>{course.title}</h1>
            <p>Duration : {course.duration}</p>
            <Link to="/Application"><button>Apply Now</button></Link>
          </div>
        ))}
      </div>
        
    </>
    );
}