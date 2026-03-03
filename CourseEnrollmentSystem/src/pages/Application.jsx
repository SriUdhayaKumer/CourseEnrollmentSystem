import "../styles/Application.css";

import {Link} from 'react-router-dom'
export default function Application() {
  return (
    <>
      <section className="header-section">
        <h1>Engineering Admission Application Form</h1>
      </section>

      <section className="form-section">
       <form className="application-form">

      <h3>Admission Type</h3>
      <select required>
        <option value="">Select Admission Type</option>
        <option value="management">Management Quota</option>
        <option value="counseling">Counseling Quota</option>
      </select>

      <h3>Personal Details</h3>
      <input type="text" placeholder="Full Name" required />
      <input type="email" placeholder="Email" required />
      <input type="tel" placeholder="Phone Number" required />
      <input type="text" placeholder="Address" required />

      <h3>Academic Details</h3>
      <input type="text" placeholder="School Name" required />
      <input type="text" placeholder="Cutoff Mark" required />

      <h3>Preferences</h3>
      <select required>
        <option value="">Preference 1</option>
        <option>Computer Science</option>
        <option>Mechanical Engineering</option>
        <option>Civil Engineering</option>
        <option>Electronics & Communication</option>
        <option>Information Technology</option>
        <option>Artificial Intelligence</option>
      </select>

      <select required>
        <option value="">Preference 2</option>
        <option>Computer Science</option>
        <option>Mechanical Engineering</option>
        <option>Civil Engineering</option>
        <option>Electronics & Communication</option>
         <option>Information Technology</option>
        <option>Artificial Intelligence</option>
      </select>

      <select required>
       <option value="">Preference 3</option>
        <option>Computer Science</option>
        <option>Mechanical Engineering</option>
        <option>Civil Engineering</option>
        <option>Electronics & Communication</option>
        <option>Information Technology</option>
        <option>Artificial Intelligence</option>
      </select>
      

         <Link to="/HomePage"><button type="submit">Submit Application</button></Link>

        </form>
      </section>
    </>
  );
}