import {Link} from "react-router-dom"

import '../styles/Register.css'
export default function Register(){
    return (
       
        <div className="register-wrapper">

         <div className="register-container">
            <form >
                <h1>Registration Form</h1>
                <input type="text" placeholder="Full Name" />
                <input type="email" placeholder="Email" />
                <input type="password" placeholder="Password" />
                <input type="password" placeholder="Confirm Password" />
                <Link to="/Login"><button type="submit">Register</button></Link>

            </form>
         </div>
        </div>
    )
}