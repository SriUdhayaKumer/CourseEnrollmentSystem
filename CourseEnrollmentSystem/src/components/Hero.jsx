import "../styles/Hero.css";
import {Link} from 'react-router-dom'
import heroImg from "../assets/Heros-images.avif";
import Application  from "../pages/Application";
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
            <p className="hero-tag">Admission Open 2026</p>
            <h1>
            Build Your Future With <br />
            <span>Engineering Excellence</span>
            </h1>
            <p className="hero-desc">
            Apply for B.E & B.Tech programs online and begin your journey
            toward innovation and success.
            </p>

            <div className="hero-buttons">
        <Link to="/application"><button className="primary-btn">Apply Now</button></Link>
         <Link to="/courses"><button className="secondary-btn">Explore Courses</button></Link>   
            </div>
      </div>

      <div className="hero-right">
        <img src={heroImg} alt="Hero" />
      </div>
    </section>
  );
}