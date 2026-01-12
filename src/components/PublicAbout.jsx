import React from 'react';
import Navbar from './Navbar';
import { FaCode, FaHistory, FaBullseye, FaCross, FaUserGraduate } from 'react-icons/fa';

const PublicAbout = () => {
  return (
    <div className="public-page">
      <Navbar />
      <div className="container">
        <h1 className="page-title">About the AIS Portal</h1>
        <p className="page-intro">
          Bridging the gap between the prestigious legacy of St. Joseph's College and the future leaders of tomorrow.
        </p>

        {/* --- SECTION 1: HISTORY & MISSION --- */}
        <div className="info-grid">
          <div className="info-card">
            <FaHistory className="card-icon" />
            <h3>Our Heritage</h3>
            <p>
              St. Joseph's College (Autonomous), established in 1844 by the Society of Jesus, 
              is one of the oldest and most prestigious educational institutions in India. 
              Celebrating over 180 years of excellence, the college has been a pioneer in 
              higher education, accredited with an A++ Grade by NAAC.
            </p>
          </div>
          <div className="info-card">
            <FaBullseye className="card-icon" />
            <h3>Our Mission</h3>
            <p>
              Guided by the motto <em>"Pro Bono Et Vero"</em> (For the Good and the True), 
              our mission is to form men and women of competence, conscience, and compassion. 
              We strive to uplift the marginalized and foster holistic development through 
              academic excellence.
            </p>
          </div>
        </div>

        {/* --- SECTION 2: JESUITS & ALUMNI --- */}
        <div className="info-grid">
          <div className="info-card">
            <FaCross className="card-icon" />
            <h3>The Jesuit Legacy</h3>
            <p>
              The college is managed by the Society of Jesus (Jesuits), a worldwide Catholic 
              religious order founded by St. Ignatius of Loyola. Jesuit education focuses on 
              <em>"Cura Personalis"</em> (Care for the whole person), instilling critical thinking 
              and ethical leadership.
            </p>
          </div>
          <div className="info-card">
            <FaUserGraduate className="card-icon" />
            <h3>The Alumni Community</h3>
            <p>
              The "Josephite" spirit transcends borders. Our alumni network includes a President of India 
              (Dr. A.P.J. Abdul Kalam), renowned scientists like G.N. Ramachandran, 
              civil servants, and industry leaders. This portal unites this powerful community.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: DEVELOPER INFO (SLEEK REDESIGN) --- */}
        <div className="developer-section">
          <h2>Meet the Developer</h2>
          <div className="dev-card-horizontal">
            <div className="dev-icon-box">
              <FaCode />
            </div>
            <div className="dev-content">
              <h3>Justin Anis Rayar V</h3>
              <p className="dev-detail">Computer Science • <strong>UG23UCS155</strong></p>
              <p className="dev-detail">Batch 2023 - 2026</p>
              <span className="badge-pill">Final Year Project</span>
              <p className="dev-quote">"Building solutions that connect generations."</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .public-page { font-family: 'Segoe UI', sans-serif; background: #f4f6f9; min-height: 100vh; }
        .container { max-width: 1000px; margin: 0 auto; padding: 50px 20px; text-align: center; }
        
        .page-title { color: #2c3e50; margin-bottom: 10px; font-size: 2.5em; }
        .page-intro { font-size: 1.2em; color: #666; margin-bottom: 50px; max-width: 800px; margin-left: auto; margin-right: auto; line-height: 1.6; }
        
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 30px; }
        .info-card { background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); text-align: left; transition: transform 0.2s; }
        .info-card:hover { transform: translateY(-5px); }
        
        .card-icon { font-size: 2.5em; color: #f1c40f; margin-bottom: 15px; }
        .info-card h3 { color: #2c3e50; margin-bottom: 10px; font-size: 1.4em; }
        .info-card p { color: #555; line-height: 1.7; font-size: 1em; text-align: justify; }
        .info-card em { color: #3498db; font-style: normal; font-weight: 600; }

        /* SLEEK HORIZONTAL DEV CARD */
        .developer-section { margin-top: 60px; display: flex; flex-direction: column; align-items: center; }
        .developer-section h2 { color: #2c3e50; margin-bottom: 30px; }
        
        .dev-card-horizontal { 
          display: flex; align-items: center; background: white; padding: 0; 
          border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.08); 
          max-width: 600px; width: 100%; overflow: hidden; text-align: left;
        }
        
        .dev-icon-box { 
          background: #3498db; width: 120px; height: 100%; min-height: 180px; 
          display: flex; align-items: center; justify-content: center; 
          font-size: 3em; color: white; flex-shrink: 0;
        }
        
        .dev-content { padding: 25px 30px; flex: 1; }
        .dev-content h3 { margin: 0 0 5px; color: #2c3e50; font-size: 1.6em; }
        .dev-detail { margin: 3px 0; color: #7f8c8d; font-size: 0.95em; }
        
        .badge-pill { 
          background: #f1c40f; color: #2c3e50; padding: 4px 12px; 
          border-radius: 20px; font-size: 0.8em; font-weight: bold; 
          display: inline-block; margin: 10px 0;
        }
        
        .dev-quote { font-style: italic; color: #3498db; margin-top: 5px; font-size: 0.9em; }

        @media (max-width: 768px) { 
          .info-grid { grid-template-columns: 1fr; } 
          .dev-card-horizontal { flex-direction: column; text-align: center; }
          .dev-icon-box { width: 100%; height: 100px; min-height: auto; }
        }
      `}</style>
    </div>
  );
};

export default PublicAbout;