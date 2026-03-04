import "../styles/Application.css";
import { useNavigate } from "react-router-dom";
import {Link} from 'react-router-dom'
export default function Application() {

    const navigate = useNavigate();

  function handleSubmit(e){
    e.preventDefault();


    let number=document.getElementById("PhoneNumber");
      if(number.value.length!=10){
        alert("Phone number must be 10 digits long.");
        number.focus();
        return;
      }


    let cutoffMarkInput = document.getElementById("cutoffMark");

    if(cutoffMarkInput.value < 110){
      alert("Cutoff Mark must be at least 110.");
      cutoffMarkInput.focus();
      return;
    }

    let p1=document.getElementById("preference1");
    let p2=document.getElementById("preference2");
    let p3=document.getElementById("preference3");  

    if(p1.value==p2.value){
      alert("Preference must be unique and not repeated.");
      p2.focus();
      return;
    }
    else if(p1.value==p3.value || p2.value==p3.value){
      alert("Preference must be unique and not repeated.");
      p3.focus();
      return;
    }
    else{
      alert("Application submitted successfully!");
      navigate("/HomePage");
    }

  
    
  }
  return (
    <>
      <section className="header-section">
        <h1>Engineering Admission Application Form</h1>
      </section>

      <section className="form-section">
       <form className="application-form" onSubmit={handleSubmit}>

      <h3>Admission Type</h3>
      <select required>
        <option value="">Select Admission Type</option>
        <option value="management">Management Quota</option>
        <option value="counseling">Counseling Quota</option>
      </select>

      <h3>Personal Details</h3>
      <input type="text" placeholder="Full Name" required />
      <input type="email" placeholder="Email" required />
      <input type="tel" placeholder="Phone Number" id="PhoneNumber" required />
      <input type="text" placeholder="Address" required />

      <h3>Academic Details</h3>
      <input type="text" placeholder="School Name" required />
      <input type="number" placeholder="Cutoff Mark" id="cutoffMark" required />
      <input type="file" />

      <h3>Preferences</h3>
      <select required id="preference1">
        <option value="">Preference 1</option>
        <option>Computer Science</option>
        <option>Mechanical Engineering</option>
        <option>Civil Engineering</option>
        <option>Electronics & Communication</option>
        <option>Information Technology</option>
        <option>Artificial Intelligence</option>
      </select>

      <select required id="preference2">
        <option value="">Preference 2</option>
        <option>Computer Science</option>
        <option>Mechanical Engineering</option>
        <option>Civil Engineering</option>
        <option>Electronics & Communication</option>
         <option>Information Technology</option>
        <option>Artificial Intelligence</option>
      </select>

      <select required id="preference3">
       <option value="">Preference 3</option>
        <option>Computer Science</option>
        <option>Mechanical Engineering</option>
        <option>Civil Engineering</option>
        <option>Electronics & Communication</option>
        <option>Information Technology</option>
        <option>Artificial Intelligence</option>
      </select>
      

       <button type="submit">Submit Application</button>

        </form>
      </section>

      
    </>
  );
}