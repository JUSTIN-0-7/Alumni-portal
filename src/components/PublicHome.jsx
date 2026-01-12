import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { FaTimes, FaAward, FaUserGraduate } from 'react-icons/fa';

// --- IMPORT LOCAL IMAGES ---
// These match the exact file names shown in your VS Code screenshots
import kalamPic from './A_P_J_Abdul_Kalam.jpg';
import gnRamachandranPic from './G_N_Ramachandran.jpg';
import sujathaPic from './Sujatha_Rangarajan.avif';
import gopalaswamiPic from './N_Gopalaswami.jpg';
import majorSaravananPic from './Major_Mariappan_Saravanan.jpg';
import ajJohnPic from './A_J_John.JPG';

const PublicHome = () => {
  const navigate = useNavigate();
  const [selectedAlumni, setSelectedAlumni] = useState(null);

  // --- ALUMNI DATA ---
  const alumniDetails = [
    {
      id: 1,
      name: "Dr. A.P.J. Abdul Kalam",
      batch: "B.Sc Physics • Batch of 1954",
      image: kalamPic, // Using local image
      role: "11th President of India & Bharat Ratna",
      bio: "The 'Missile Man of India'. After graduating from St. Joseph's, he studied Aerospace Engineering at MIT, Chennai. He played a pivotal role in India's Pokhran-II nuclear tests and the development of the Agni and Prithvi missiles.",
      achievements: ["Bharat Ratna (1997)", "Padma Vibhushan (1990)", "11th President of India"],
      quote: "Dreams are not what you see in sleep. They are the things that do not let you sleep."
    },
    {
      id: 2,
      name: "G. N. Ramachandran",
      batch: "B.Sc Physics • Batch of 1942",
      image: gnRamachandranPic, // Using local image
      role: "Pioneer in Biophysics",
      bio: "A legendary physicist known for the 'Ramachandran Plot' which is fundamental to understanding protein structures. He made major contributions to Biology and Physics and is considered one of the most brilliant scientists India has produced.",
      achievements: ["Fellow of the Royal Society (London)", "Shanti Swarup Bhatnagar Prize", "Ewald Prize"],
      quote: "Science is the search for truth."
    },
    {
      id: 3,
      name: "Sujatha (S. Rangarajan)",
      batch: "B.Sc Physics • Batch of 1954",
      image: sujathaPic, // Using local image (.avif)
      role: "Renowned Author & Engineer",
      bio: "S. Rangarajan, better known by his pen name Sujatha, was Dr. Kalam's classmate at SJC. He was a key engineer at BEL (Bharat Electronics) leading the design of Electronic Voting Machines (EVMs) while simultaneously becoming one of Tamil literature's greatest writers.",
      achievements: ["Designed India's EVMs", "Kalaimamani Award", "VASWIK Award for Electronic Research"],
      quote: "Technology and literature are two eyes of a culture."
    },
    {
      id: 4,
      name: "N. Gopalaswami",
      batch: "B.Sc Chemistry • Batch of 1965",
      image: gopalaswamiPic, // Using local image
      role: "Former Chief Election Commissioner",
      bio: "N. Gopalaswami served as the 15th Chief Election Commissioner of India. He is a Padma Bhushan awardee and has served in various key capacities in the Government of India, known for his integrity and administrative reforms.",
      achievements: ["Padma Bhushan (2015)", "Chief Election Commissioner of India", "Gold Medalist at SJC"],
      quote: "Integrity in public service is non-negotiable."
    },
    {
      id: 5,
      name: "Major M. Saravanan",
      batch: "B.Com • Batch of 1994",
      image: majorSaravananPic, // Using local image
      role: "Hero of Kargil (Vir Chakra)",
      bio: "Major Mariappan Saravanan, popularly known as the 'Hero of Batalik', was an officer in the Bihar Regiment of the Indian Army. He was the first officer to fall in the Kargil War. He graduated from St. Joseph's College in 1994.",
      achievements: ["Vir Chakra (Posthumous)", "Hero of Batalik", "President of the Student Council (SJC)"],
      quote: "Duty, Honor, Country."
    },
    {
      id: 6,
      name: "A.J. John",
      batch: "B.A. • Batch of 1919",
      image: ajJohnPic, // Using local image (.JPG)
      role: "Freedom Fighter & Chief Minister",
      bio: "Anaparambil Joseph John was a freedom fighter and statesman. He served as the Chief Minister of Travancore-Cochin and later as the Governor of Madras. He was a key figure in the Indian independence movement in Kerala.",
      achievements: ["Chief Minister of Travancore-Cochin", "Governor of Madras", "Freedom Fighter"],
      quote: "Service to the nation comes above all."
    }
  ];

  return (
    <div className="public-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to the Alumni Portal</h1>
          <p>Connecting St. Joseph's College Graduates across the globe.</p>
          <button onClick={() => navigate('/login')}>Access Dashboard</button>
        </div>
      </section>

      {/* Wall of Fame */}
      <section className="section">
        <h2>Distinguished Alumni</h2>
        <p className="section-subtitle">Click on a card to read their full story.</p>
        
        <div className="card-grid">
          {alumniDetails.map((alumni) => (
            <div className="card" key={alumni.id} onClick={() => setSelectedAlumni(alumni)}>
              <div className="card-img-container">
                <img src={alumni.image} alt={alumni.name} className="card-img" />
              </div>
              <div className="card-body">
                <h3>{alumni.name}</h3>
                <span>{alumni.batch}</span>
                <p className="card-role">{alumni.role}</p>
                <button className="btn-read-more">Read Biography</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FIXED POPUP MODAL */}
      {selectedAlumni && (
        <div className="modal-overlay" onClick={() => setSelectedAlumni(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedAlumni(null)}>
              <FaTimes />
            </button>
            
            <div className="modal-header">
              <img src={selectedAlumni.image} alt={selectedAlumni.name} className="modal-img" />
              <div className="modal-title-box">
                <h2>{selectedAlumni.name}</h2>
                <p className="modal-role">{selectedAlumni.role}</p>
                <span className="modal-batch"><FaUserGraduate /> {selectedAlumni.batch}</span>
              </div>
            </div>

            <div className="modal-body">
              <h4>Biography</h4>
              <p>{selectedAlumni.bio}</p>
              
              <h4>Key Achievements</h4>
              <ul className="achievements-list">
                {selectedAlumni.achievements.map((item, index) => (
                  <li key={index}><FaAward className="icon-gold" /> {item}</li>
                ))}
              </ul>

              <div className="quote-box">
                "{selectedAlumni.quote}"
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .public-page { font-family: 'Segoe UI', sans-serif; background: #f9f9f9; min-height: 100vh; }
        
        .hero { 
          height: 80vh; 
          background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://upload.wikimedia.org/wikipedia/commons/e/e0/St._Joseph%27s_College%2C_Tiruchirappalli.jpg'); 
          background-size: cover; background-position: center; 
          display: flex; align-items: center; justify-content: center; 
          text-align: center; color: white; 
        }
        .hero h1 { font-size: 3.5em; margin-bottom: 10px; text-shadow: 2px 2px 4px rgba(0,0,0,0.5); }
        .hero p { font-size: 1.5em; margin-bottom: 30px; opacity: 0.9; }
        .hero button { padding: 15px 40px; font-size: 1.2em; background: #f1c40f; border: none; border-radius: 30px; cursor: pointer; font-weight: bold; color: #2c3e50; transition: 0.3s; }
        .hero button:hover { transform: scale(1.05); background: #e67e22; color: white; }
        
        .section { padding: 60px 5%; text-align: center; }
        .section h2 { font-size: 2.5em; color: #2c3e50; margin-bottom: 10px; }
        .section-subtitle { color: #7f8c8d; margin-bottom: 40px; font-size: 1.1em; }
        
        .card-grid { 
          display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); 
          gap: 30px; max-width: 1200px; margin: 0 auto; 
        }
        
        .card { 
          background: white; border-radius: 15px; overflow: hidden; 
          box-shadow: 0 10px 20px rgba(0,0,0,0.05); 
          cursor: pointer; transition: transform 0.3s, box-shadow 0.3s; 
          display: flex; flex-direction: column;
        }
        .card:hover { transform: translateY(-10px); box-shadow: 0 15px 30px rgba(0,0,0,0.15); }
        
        .card-img-container { 
          width: 100%; height: 350px; 
          overflow: hidden; background: #f0f0f0;
        }
        .card-img { 
          width: 100%; height: 100%; object-fit: cover; object-position: top center;
          transition: transform 0.5s; 
        }
        .card:hover .card-img { transform: scale(1.03); }

        .card-body { padding: 25px; display: flex; flex-direction: column; align-items: center; flex: 1; }
        .card h3 { margin: 0 0 5px; color: #2c3e50; font-size: 1.4em; }
        .card span { color: #3498db; font-weight: bold; font-size: 0.9em; margin-bottom: 10px; display: block; }
        .card-role { color: #666; font-size: 0.95em; line-height: 1.5; margin-bottom: 20px; flex: 1; font-style: italic; }
        
        .btn-read-more { 
          background: transparent; border: 2px solid #3498db; color: #3498db; 
          padding: 8px 20px; border-radius: 25px; cursor: pointer; 
          font-weight: bold; transition: 0.2s; 
        }
        .card:hover .btn-read-more { background: #3498db; color: white; }

        /* MODAL STYLES */
        .modal-overlay { 
          position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; 
          background: rgba(0,0,0,0.8); display: flex; 
          align-items: center; justify-content: center; 
          z-index: 9999; padding: 20px; 
        }
        
        .modal-content { 
          background: white; width: 700px; max-width: 100%; 
          max-height: 90vh; overflow-y: auto; 
          border-radius: 15px; position: relative; 
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          animation: slideUp 0.3s ease-out;
        }

        .modal-close { 
          position: absolute; top: 15px; right: 20px; 
          background: rgba(255,255,255,0.2); border: none; border-radius: 50%;
          width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;
          font-size: 1.2em; color: white; cursor: pointer; transition: 0.2s;
          z-index: 10;
        }
        .modal-close:hover { background: rgba(255,255,255,0.4); transform: rotate(90deg); }
        
        .modal-header { 
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); 
          color: white; padding: 40px; display: flex; align-items: center; gap: 30px; 
        }
        .modal-img { 
          width: 140px; height: 140px; border-radius: 50%; 
          border: 5px solid white; object-fit: cover; object-position: top;
          box-shadow: 0 10px 20px rgba(0,0,0,0.2); 
        }
        .modal-title-box h2 { margin: 0 0 5px; font-size: 2em; }
        .modal-role { font-size: 1.1em; opacity: 0.9; margin-bottom: 10px; font-style: italic; }
        .modal-batch { 
          background: rgba(255,255,255,0.2); padding: 5px 15px; 
          border-radius: 20px; font-size: 0.9em; display: inline-flex; align-items: center; gap: 8px; 
        }

        .modal-body { padding: 40px; line-height: 1.8; color: #333; }
        .modal-body h4 { 
          color: #2c3e50; border-bottom: 3px solid #f1c40f; 
          display: inline-block; margin-bottom: 15px; margin-top: 30px; font-size: 1.2em; 
        }
        .modal-body h4:first-child { margin-top: 0; }
        
        .achievements-list { list-style: none; padding: 0; }
        .achievements-list li { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; font-weight: 600; color: #444; }
        .icon-gold { color: #f39c12; font-size: 1.2em; }
        
        .quote-box { 
          margin-top: 30px; background: #f8f9fa; padding: 20px; 
          border-left: 5px solid #3498db; font-style: italic; color: #555; 
          font-size: 1.1em; border-radius: 0 10px 10px 0;
        }

        @keyframes slideUp { from { transform: translateY(50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        
        @media (max-width: 768px) {
          .modal-header { flex-direction: column; text-align: center; padding: 30px 20px; }
          .modal-body { padding: 20px; }
          .hero h1 { font-size: 2.5em; }
          .card-img-container { height: 300px; }
        }
      `}</style>
    </div>
  );
};

export default PublicHome;