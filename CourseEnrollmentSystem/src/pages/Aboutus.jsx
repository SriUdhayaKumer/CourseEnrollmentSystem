import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import "../styles/About.css";

export default function About(){

  return(
    <>
      <Navbar/>

      <div className="about-container">

        <section className="about-hero">
          <h1>About Our Admission System</h1>
          <p>
            Our platform simplifies the college admission process by allowing
            students to apply online, calculate their cutoff marks, and track
            their application status easily.
          </p>
        </section>

        <section className="about-features">

          <div className="feature-card">
            <h3>Online Application</h3>
            <p>Students can apply for courses through a simple digital form.</p>
          </div>

          <div className="feature-card">
            <h3>Cutoff Calculator</h3>
            <p>Automatically calculate eligibility based on subject marks.</p>
          </div>

          <div className="feature-card">
            <h3>Application Tracking</h3>
            <p>Students can check their admission status anytime.</p>
          </div>

          <div className="feature-card">
            <h3>Admin Management</h3>
            <p>Admins can review and manage applications efficiently.</p>
          </div>

        </section>

      </div>

      <Footer/>
    </>
  );
}