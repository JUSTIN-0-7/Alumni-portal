import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUniversity, FaSignInAlt, FaMapMarkerAlt, FaEnvelope, FaPhone, FaCode } from 'react-icons/fa';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/login');
  };

  return (
    <div className="landing-container">
      
      {/* --- THE NAVBAR YOU REQUESTED --- */}
      <nav className="navbar">
        <div className="logo">
          <FaUniversity className="logo-icon" /> AIS Portal
        </div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#biography">Alumni</a>
          <a href="#events">Events</a>
          <a href="#contact">Contact</a>
          <button className="btn-login" onClick={handleLoginClick}>
            <FaSignInAlt /> Login
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content animate-fade-up">
            <h1>Connect. Network. Grow.</h1>
            <p>The official Alumni Information System for St. Joseph's College.</p>
            <button className="btn-cta" onClick={handleLoginClick}>Login to Portal</button>
          </div>
        </div>
      </section>

      {/* --- ALUMNI BIOGRAPHY --- */}
      <section id="biography" className="section-container bg-light">
        <h2 className="section-heading">Distinguished Alumni</h2>
        <div className="bio-grid">
          {/* Card 1 */}
          <div className="bio-card">
            <div className="bio-image kalam-img"></div>
            <div className="bio-info">
              <h3>Dr. A.P.J. Abdul Kalam</h3>
              <span className="bio-batch">Batch of 1954 • Physics</span>
              <p>The Missile Man of India and 11th President. A legendary aerospace scientist.</p>
            </div>
          </div>
          {/* Card 2 */}
          <div className="bio-card">
            <div className="bio-image generic-img"></div>
            <div className="bio-info">
              <h3>G. N. Ramachandran</h3>
              <span className="bio-batch">Batch of 1942 • Physics</span>
              <p>Pioneer in Biophysics, known for the Ramachandran Plot.</p>
            </div>
          </div>
          {/* Card 3 */}
          <div className="bio-card">
            <div className="bio-image corporate-img"></div>
            <div className="bio-info">
              <h3>Sujatha V.</h3>
              <span className="bio-batch">Batch of 1995 • Commerce</span>
              <p>CEO of TechGlobal Solutions. Top 50 Women in Tech.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- EVENTS PREVIEW --- */}
      <section id="events" className="section-container">
        <h2 className="section-heading">Upcoming Events</h2>
        <div className="events-preview-grid">
          <div className="event-preview-card">
            <div className="date-badge">15 MAR</div>
            <h4>Convocation 2025</h4>
            <p><FaMapMarkerAlt /> Main Auditorium</p>
          </div>
          <div className="event-preview-card">
            <div className="date-badge">10 APR</div>
            <h4>Alumni Annual Meet</h4>
            <p><FaMapMarkerAlt /> College Grounds</p>
          </div>
          <div className="event-preview-card">
            <div className="date-badge">05 MAY</div>
            <h4>AI Guest Lecture</h4>
            <p><FaMapMarkerAlt /> Hall A</p>
          </div>
        </div>
      </section>

      {/* --- ABOUT & DEVELOPER --- */}
      <section id="about" className="section-container bg-light">
        <div className="about-split">
          <div className="about-text">
            <h2>About The Portal</h2>
            <p>
              This Alumni Information System (AIS) connects students with alumni for mentorship, 
              jobs, and networking. It streamlines college records and event management.
            </p>
          </div>
          <div className="developer-card">
            <div className="dev-icon"><FaCode /></div>
            <h3>Meet the Developer</h3>
            <h4>[Your Name]</h4>
            <p className="dev-dept">Computer Science • Batch 2024-2026</p>
            <p className="dev-quote">"Building solutions for a better tomorrow."</p>
          </div>
        </div>
      </section>

      {/* --- CONTACT & MAP --- */}
      <section id="contact" className="section-container dark-footer">
        <h2 className="section-heading text-white">Contact Us</h2>
        <div className="contact-layout">
          <div className="contact-details">
            <div className="contact-item">
              <FaMapMarkerAlt className="c-icon" />
              <div><h4>Address</h4><p>St. Joseph's College (Autonomous),<br/>Tiruchirappalli - 620 002.</p></div>
            </div>
            <div className="contact-item">
              <FaPhone className="c-icon" />
              <div><h4>Phone</h4><p>+91 431 2700320</p></div>
            </div>
            <div className="contact-item">
              <FaEnvelope className="c-icon" />
              <div><h4>Email</h4><p>support@mail.sjctni.edu</p></div>
            </div>
          </div>
          <div className="map-container">
            <iframe 
              title="College Map"
              src="https://maps.google.com/maps?q=St.%20Joseph's%20College%20Tiruchirappalli&t=&z=13&ie=UTF8&iwloc=&output=embed" 
              width="100%" height="250" style={{border:0, borderRadius: '10px'}} loading="lazy">
            </iframe>
          </div>
        </div>
        <div className="footer-copyright"><p>© 2025 AIS Portal. All Rights Reserved.</p></div>
      </section>

      {/* --- STYLES --- */}
      <style>{`
        :root { --primary: #2c3e50; --accent: #3498db; --gold: #f1c40f; --light: #f8f9fa; }
        .landing-container { font-family: 'Segoe UI', sans-serif; color: #333; overflow-x: hidden; scroll-behavior: smooth; }
        
        /* Navbar */
        .navbar { display: flex; justify-content: space-between; align-items: center; padding: 15px 50px; background: white; box-shadow: 0 4px 12px rgba(0,0,0,0.1); position: sticky; top: 0; z-index: 1000; }
        .logo { font-size: 1.5em; font-weight: 800; color: var(--primary); display: flex; align-items: center; gap: 10px; }
        .nav-links { display: flex; align-items: center; gap: 25px; }
        .nav-links a { text-decoration: none; color: #555; font-weight: 600; font-size: 0.95em; transition: 0.2s; }
        .nav-links a:hover { color: var(--accent); }
        .btn-login { background: var(--accent); color: white; border: none; padding: 8px 20px; border-radius: 20px; cursor: pointer; font-weight: bold; display: flex; align-items: center; gap: 8px; transition: 0.3s; }
        .btn-login:hover { background: #2980b9; transform: translateY(-2px); }

        /* Hero */
        .hero-section { height: 90vh; background: linear-gradient(rgba(44, 62, 80, 0.8), rgba(44, 62, 80, 0.8)), url('https://upload.wikimedia.org/wikipedia/commons/e/e0/St._Joseph%27s_College%2C_Tiruchirappalli.jpg'); background-size: cover; background-position: center; display: flex; align-items: center; justify-content: center; text-align: center; color: white; }
        .hero-content h1 { font-size: 3.5em; margin: 0 0 20px; font-weight: 800; }
        .hero-content p { font-size: 1.2em; margin-bottom: 30px; font-weight: 300; color: #eee; }
        .btn-cta { padding: 12px 35px; font-size: 1.1em; background: var(--gold); color: var(--primary); border: none; border-radius: 30px; cursor: pointer; font-weight: bold; transition: 0.3s; }
        .btn-cta:hover { transform: scale(1.05); background: #f39c12; }

        /* Sections */
        .section-container { padding: 70px 10%; }
        .bg-light { background: var(--light); }
        .section-heading { text-align: center; font-size: 2.2em; margin-bottom: 40px; color: var(--primary); position: relative; }
        .section-heading::after { content: ''; display: block; width: 50px; height: 4px; background: var(--accent); margin: 10px auto; }
        .text-white { color: white !important; }

        /* Bio Cards */
        .bio-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
        .bio-card { background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 5px 15px rgba(0,0,0,0.08); transition: 0.3s; }
        .bio-card:hover { transform: translateY(-5px); }
        .bio-image { height: 200px; background-color: #ddd; background-size: cover; background-position: center; }
        .kalam-img { background-image: url('https://upload.wikimedia.org/wikipedia/commons/b/b0/A._P._J._Abdul_Kalam_in_2008.jpg'); } 
        .generic-img { background-image: url('https://via.placeholder.com/400x300?text=Alumni+Photo'); }
        .corporate-img { background-image: url('https://via.placeholder.com/400x300?text=Corporate+Leader'); }
        .bio-info { padding: 20px; }
        .bio-info h3 { margin: 0 0 5px; color: var(--primary); }
        .bio-batch { color: var(--accent); font-size: 0.85em; font-weight: bold; display: block; margin-bottom: 10px; }
        .bio-info p { color: #666; font-size: 0.9em; line-height: 1.5; }

        /* Events */
        .events-preview-grid { display: flex; gap: 20px; justify-content: center; flex-wrap: wrap; }
        .event-preview-card { background: white; border: 1px solid #eee; padding: 25px; width: 280px; text-align: center; border-radius: 10px; }
        .date-badge { background: var(--primary); color: white; display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 0.8em; font-weight: bold; margin-bottom: 15px; }
        .event-preview-card h4 { margin: 0 0 10px; }

        /* About */
        .about-split { display: grid; grid-template-columns: 1fr 1fr; gap: 50px; align-items: center; }
        .developer-card { background: white; padding: 30px; border-radius: 15px; text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.1); border-top: 4px solid var(--accent); }
        .dev-icon { font-size: 2.5em; color: var(--primary); margin-bottom: 10px; }

        /* Footer */
        .dark-footer { background: #1a252f; color: white; }
        .contact-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
        .contact-item { display: flex; gap: 15px; margin-bottom: 25px; align-items: center; }
        .c-icon { font-size: 1.2em; color: var(--gold); }
        .contact-item h4 { margin: 0; color: #ccc; font-size: 0.9em; }
        .contact-item p { margin: 2px 0 0; color: #fff; font-weight: 500; }
        .footer-copyright { text-align: center; margin-top: 40px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px; font-size: 0.85em; color: #888; }

        @media (max-width: 768px) {
          .navbar { padding: 15px 20px; flex-direction: column; gap: 15px; }
          .nav-links { flex-wrap: wrap; justify-content: center; }
          .about-split, .contact-layout { grid-template-columns: 1fr; }
          .hero-content h1 { font-size: 2.5em; }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;