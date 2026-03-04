import '../styles/AdminNav.css';
import { Link } from 'react-router-dom';

export default function AdminNav() {
    return(
        <>
        <div>

            <nav className="admin-nav">
                <ul>
                        <li><Link to="/HomePage">Dashboard</Link></li>          
                        <li><Link to="/AdminApplications">Applications</Link></li>
                        <li><Link to="/AdminStudent">Students</Link></li>
                        <li><Link to="/Courses">Courses</Link></li>
                        <li><Link to="/Logout">Logout</Link></li>
                    </ul>
            </nav>
        </div>
        </>
    )

}