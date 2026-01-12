import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { FaMapMarkerAlt, FaCalendarAlt, FaGlassCheers, FaBirthdayCake, FaHeart, FaGraduationCap, FaMicrophoneAlt } from 'react-icons/fa';

const PublicEvents = () => {
  const navigate = useNavigate();

  const handleRegisterClick = () => {
    navigate('/login');
  };

  return (
    <div className="public-page">
      <Navbar />
      
      <div className="container">
        <h1 className="page-title">Upcoming Events & Celebrations</h1>
        <p className="page-subtitle">Join us for seminars, reunions, and workshops.</p>

        {/* --- MAIN EVENTS --- */}
        <div className="section-divider">Major Events</div>
        <div className="events-grid">
          
          {/* Card 1: Official Function */}
          <div className="event-card official">
            <div className="date-box">
              <span className="day">15</span>
              <span className="month">MAR</span>
            </div>
            <div className="event-info">
              <h3><FaGraduationCap className="icon-inline" /> Convocation Ceremony 2025</h3>
              <div className="meta">
                <span><FaCalendarAlt /> 10:00 AM</span>
                <span><FaMapMarkerAlt /> Main Auditorium</span>
              </div>
              <p className="desc">
                Celebrating the graduating batch of 2024. Chief Guest: Dr. A. Kalam (Scientist).
              </p>
              <button className="btn-register" onClick={handleRegisterClick}>Login to Register</button>
            </div>
          </div>

          {/* Card 2: Reunion */}
          <div className="event-card celebration">
            <div className="date-box">
              <span className="day">10</span>
              <span className="month">APR</span>
            </div>
            <div className="event-info">
              <h3><FaGlassCheers className="icon-inline" /> Alumni Golden Jubilee Reunion</h3>
              <div className="meta">
                <span><FaCalendarAlt /> 06:00 PM</span>
                <span><FaMapMarkerAlt /> Hotel Sangam, Trichy</span>
              </div>
              <p className="desc">
                A special gala dinner for the Batch of 1975 celebrating their 50th Anniversary.
              </p>
              <button className="btn-register" onClick={handleRegisterClick}>Login to Register</button>
            </div>
          </div>

          {/* Card 3: Workshop */}
          <div className="event-card workshop">
            <div className="date-box">
              <span className="day">05</span>
              <span className="month">MAY</span>
            </div>
            <div className="event-info">
              <h3><FaMicrophoneAlt className="icon-inline" /> AI & Future Tech Workshop</h3>
              <div className="meta">
                <span><FaCalendarAlt /> 02:00 PM</span>
                <span><FaMapMarkerAlt /> Hall A, CS Block</span>
              </div>
              <p className="desc">
                A hands-on session on Generative AI hosted by our distinguished alumni currently working at Google.
              </p>
              <button className="btn-register" onClick={handleRegisterClick}>Login to Register</button>
            </div>
          </div>
        </div>

        {/* --- BIRTHDAYS & ANNIVERSARIES --- */}
        <div className="section-divider" style={{marginTop: '60px'}}>Alumni Celebrations</div>
        
        <div className="celebration-grid">
          {/* Birthday Card */}
          <div className="celebration-card bday">
            <div className="icon-circle bday-icon"><FaBirthdayCake /></div>
            <div className="celeb-content">
              <h4>Today's Birthdays (12 Jan)</h4>
              <ul>
                <li><strong>John Doe</strong> (CS, Batch 2018)</li>
                <li><strong>Priya K.</strong> (Physics, Batch 2015)</li>
                <li><strong>Michael R.</strong> (Maths, Batch 2020)</li>
              </ul>
              <button className="btn-wish" onClick={handleRegisterClick}>Send Wish</button>
            </div>
          </div>

          {/* Anniversary Card */}
          <div className="celebration-card wedding">
            <div className="icon-circle wedding-icon"><FaHeart /></div>
            <div className="celeb-content">
              <h4>Wedding Anniversaries</h4>
              <ul>
                <li><strong>Mr. & Mrs. Sharma</strong> (Batch 2010)</li>
                <li><strong>Anita & Raj</strong> (Batch 2012)</li>
              </ul>
              <button className="btn-wish" onClick={handleRegisterClick}>Send Wish</button>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .public-page { font-family: 'Segoe UI', sans-serif; background: #f4f6f9; min-height: 100vh; }
        .container { max-width: 900px; margin: 0 auto; padding: 50px 20px; }
        
        .page-title { text-align: center; color: #2c3e50; margin-bottom: 10px; font-size: 2.5em; }
        .page-subtitle { text-align: center; color: #7f8c8d; margin-bottom: 30px; font-size: 1.1em; }
        
        .section-divider { 
          font-size: 1.5em; font-weight: bold; color: #34495e; 
          border-left: 5px solid #3498db; padding-left: 15px; margin-bottom: 25px; 
        }

        /* EVENTS GRID */
        .events-grid { display: flex; flex-direction: column; gap: 25px; }
        .event-card { 
          display: flex; background: white; border-radius: 12px; 
          overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05); 
          transition: transform 0.2s; border-left: 5px solid transparent;
        }
        .event-card.official { border-left-color: #3498db; }
        .event-card.celebration { border-left-color: #e74c3c; }
        .event-card.workshop { border-left-color: #f1c40f; }
        .event-card:hover { transform: translateY(-3px); }

        .date-box { 
          background: #2c3e50; color: white; width: 100px; min-width: 100px;
          display: flex; flex-direction: column; align-items: center; 
          justify-content: center; padding: 20px; 
        }
        .day { font-size: 2.2em; font-weight: 800; line-height: 1; }
        .month { font-size: 1em; letter-spacing: 2px; margin-top: 5px; opacity: 0.8; }

        .event-info { padding: 25px; flex: 1; display: flex; flex-direction: column; justify-content: center; }
        .event-info h3 { margin: 0 0 10px; color: #2c3e50; font-size: 1.4em; display: flex; align-items: center; gap: 10px; }
        .icon-inline { color: #555; font-size: 0.8em; }
        
        .meta { display: flex; gap: 20px; color: #7f8c8d; font-size: 0.9em; margin-bottom: 15px; }
        .meta span { display: flex; align-items: center; gap: 6px; }
        .desc { color: #555; line-height: 1.6; margin-bottom: 20px; }

        .btn-register { 
          align-self: flex-start; background: transparent; border: 2px solid #3498db; 
          color: #3498db; padding: 8px 20px; border-radius: 6px; 
          cursor: pointer; font-weight: 600; transition: 0.2s; 
        }
        .btn-register:hover { background: #3498db; color: white; }

        /* CELEBRATION GRID */
        .celebration-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; }
        .celebration-card { 
          background: white; padding: 25px; border-radius: 12px; 
          box-shadow: 0 4px 10px rgba(0,0,0,0.05); display: flex; gap: 20px; 
        }
        .icon-circle { 
          width: 60px; height: 60px; border-radius: 50%; display: flex; 
          align-items: center; justify-content: center; font-size: 1.5em; flex-shrink: 0;
        }
        .bday-icon { background: #fff0f6; color: #e91e63; }
        .wedding-icon { background: #fff2f2; color: #e74c3c; }
        
        .celeb-content h4 { margin: 0 0 10px; color: #2c3e50; font-size: 1.2em; }
        .celeb-content ul { padding-left: 20px; margin: 0 0 15px; color: #555; }
        .celeb-content li { margin-bottom: 5px; font-size: 0.95em; }
        
        .btn-wish { 
          background: #2c3e50; color: white; border: none; padding: 5px 15px; 
          border-radius: 20px; cursor: pointer; font-size: 0.85em; 
        }

        @media (max-width: 600px) {
          .event-card { flex-direction: column; }
          .date-box { width: 100%; flex-direction: row; gap: 10px; padding: 15px; }
          .day { font-size: 1.5em; }
          .month { font-size: 1.2em; margin-top: 0; }
          .celebration-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default PublicEvents;