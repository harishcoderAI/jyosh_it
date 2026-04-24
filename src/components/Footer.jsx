import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>JYOSH<span> IT</span></h2>
          <p>We are not just trainers — we are job makers. Empowering beginners to become job-ready IT professionals through practical, industry-focused training.</p>
          <div className="footer-socials">
            <a href="tel:6301991472" className="social-btn">📞 6301991472</a>
            <a href="https://wa.me/916301991472" target="_blank" rel="noreferrer" className="social-btn whatsapp">💬 WhatsApp</a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/courses">Courses</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/register">Sign Up</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Our Courses</h4>
          <ul>
            <li><Link to="/courses">JavaScript Full Stack</Link></li>
            <li><Link to="/courses">Java Full Stack</Link></li>
            <li><Link to="/courses">Cloud &amp; DevOps</Link></li>
            <li><Link to="/courses">Data Science</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>📞 <a href="tel:6301991472">6301991472</a></p>
          <p>💬 <a href="https://wa.me/916301991472" target="_blank" rel="noreferrer">WhatsApp Us</a></p>
          <p>📅 <Link to="/contact">Book a Free Demo Class</Link></p>
          <div className="footer-badge">🎉 Free Bootcamp — Limited Seats!</div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} JYOSH IT. All rights reserved. | Jyosh Institute of Technology</p>
      </div>
    </footer>
  );
}
