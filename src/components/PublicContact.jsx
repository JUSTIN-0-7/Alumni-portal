import React from 'react';
import Navbar from './Navbar';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const PublicContact = () => {
  return (
    <div className="public-page">
      <Navbar />
      <div className="container">
        <h1>Contact Support</h1>
        <div className="contact-grid">
          <div className="info-card">
            <div className="info-item">
              <FaMapMarkerAlt className="icon" />
              <div>
                <h4>Address</h4>
                <p>St. Joseph's College (Autonomous),<br/>Tiruchirappalli - 620 002.</p>
              </div>
            </div>
            <div className="info-item">
              <FaPhone className="icon" />
              <div>
                <h4>Phone</h4>
                <p>+91 431 2700320</p>
              </div>
            </div>
            <div className="info-item">
              <FaEnvelope className="icon" />
              <div>
                <h4>Email</h4>
                <p>support@mail.sjctni.edu</p>
              </div>
            </div>
          </div>
          
          <div className="map-card">
            <iframe 
              title="College Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.925110940366!2d78.6879!3d10.8218!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf50ff2aecdad%3A0x636d95a610397371!2sSt.%20Joseph's%20College%20(Autonomous)!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" height="100%" style={{border:0}} allowFullScreen="" loading="lazy">
            </iframe>
          </div>
        </div>
      </div>

      <style>{`
        .public-page { font-family: 'Segoe UI', sans-serif; background: #f4f6f9; min-height: 100vh; }
        .container { max-width: 1000px; margin: 0 auto; padding: 50px 20px; }
        h1 { text-align: center; color: #2c3e50; margin-bottom: 40px; }
        .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; height: 400px; }
        .info-card, .map-card { background: white; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); overflow: hidden; }
        .info-card { padding: 40px; display: flex; flex-direction: column; justify-content: center; gap: 30px; }
        .info-item { display: flex; align-items: center; gap: 20px; }
        .icon { font-size: 1.5em; color: #3498db; }
        .info-item h4 { margin: 0; color: #333; }
        .info-item p { margin: 5px 0 0; color: #666; }
        @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr; height: auto; } .map-card { height: 300px; } }
      `}</style>
    </div>
  );
};

export default PublicContact;