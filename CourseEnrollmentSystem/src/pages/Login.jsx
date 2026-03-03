import '../styles/Login.css'
import Logo from "../assets/loginLogo.jpg"
import { Link } from "react-router-dom"
export default function Login(){
    return(
        
       <div className="login-wrapper">
               
            <div className="login-container">
                   
                <div className="logo-section">
                    <img src={Logo} alt="LOGO" />
                </div>

                <div className="form-section">
                    <form>
                        <h1 className="login-heading">Login </h1>
                        <input type="email" placeholder="User Email" />
                        <input type="password" placeholder="Password" />
                       <Link to="/HomePage"> <button type="submit">Login</button></Link>


                        <p className="forgot">Forgot Password?</p>
                        <p>Please <Link to="/register" className="forgot">register</Link> if you don't have an account</p>
                    </form>
                </div>

            </div>

        </div>

    )
}