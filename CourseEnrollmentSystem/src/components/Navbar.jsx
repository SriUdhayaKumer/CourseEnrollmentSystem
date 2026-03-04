import { Link } from 'react-router-dom';
import '../styles/Navbar.css';
import rect from "../assets/loginLogo.jpg";
export default function Navbar() {
  return (
   

    <div className="navbar">
          <div> 
            <img src={rect} alt="rect" className='Navlogo'/> 
        </div>


          <nav className="navbar-nav">
            <ul className="navebar-list">

                <li><Link to="/HomePage">Home</Link></li>
                <li><Link to="/Courses">Courses</Link> </li>
                <li><Link to="/ApplicationStatus">Application Status</Link></li>
              <li><Link to="/Aboutus">About Us</Link></li>
              <li><Link to="/Logout">Logout</Link></li>
            </ul>
          </nav>

      </div> 
   
  );
}