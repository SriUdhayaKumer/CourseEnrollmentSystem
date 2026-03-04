import Navbar from "../components/Navbar"
import '../styles/Course.css'
import  mec from '../assets/ME.jpg'
import CSE from  '../assets/CS.png'
import ECE from '../assets/ECE.jpg'
import CE from '../assets/CE.jpg'
import AI from '../assets/AIDS.jpg'
import IT from '../assets/IT.jpg'

import {Link} from 'react-router-dom'
export default function Courses(){

  const courses = [
    { title: "B.E Computer Science", duration: "4 Years",image: CSE, fees: "$100000" },
    { title: "B.E Mechanical Engineering", duration: "4 Years" ,image:mec ,fees: "$70000"},
    { title: "B.E Civil Engineering", duration: "4 Years",image: CE, fees: "$60000" },
    { title: "B.E Electronics & Communication", duration: "4 Years" ,image:ECE, fees: "$80000"},
    { title: "B.Tech Information Technology", duration: "4 Years",image: IT, fees: "$120000"},
    { title: "B.Tech Artificial Intelligence", duration: "4 Years",image: AI, fees: "$125000"}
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
            <p>Fess : {course.fees}</p>
          </div>
        ))}
      </div>
        
    </>
    );
}