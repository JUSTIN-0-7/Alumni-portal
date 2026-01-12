import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaUserEdit, FaCalendarAlt, FaSearch, FaBell, FaHome, 
  FaSignOutAlt, FaUniversity, FaChalkboardTeacher, FaCheck, FaTimes, 
  FaBriefcase, FaGraduationCap, FaMapMarkerAlt, FaEnvelope, 
  FaPhone, FaLinkedin, FaLock, FaUser, FaPaperPlane, FaHeadset, 
  FaExclamationCircle, FaUsers // <--- Added this missing icon
} from 'react-icons/fa';

// --- 1. SUB-COMPONENT: HOME DASHBOARD ---
const DashboardHome = ({ notifications, navigateTab }) => {
  const [greeting, setGreeting] = useState("Good Day");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  return (
    <div className="animate-fade-in full-width-container">
      <div className="page-header">
        <div>
          <h2 className="page-title">{greeting}, Jane! 👋</h2>
          <p className="page-subtitle">Welcome to your alumni portal.</p>
        </div>
      </div>

      <div className="grid-container">
        <div className="stat-card blue-card" onClick={() => navigateTab('notifications')}>
          <div className="stat-content">
            <h2>{notifications.length}</h2>
            <p>Pending Requests</p>
          </div>
          <FaBell className="stat-icon" />
        </div>

        <div className="stat-card red-card" onClick={() => navigateTab('events')}>
          <div className="stat-content">
            <h2>4</h2>
            <p>Upcoming Events</p>
          </div>
          <FaCalendarAlt className="stat-icon" />
        </div>

        <div className="stat-card green-card" onClick={() => navigateTab('profile')}>
          <div className="stat-content">
            <h2>Profile</h2>
            <p>Update Details</p>
          </div>
          <FaUserEdit className="stat-icon" />
        </div>
      </div>
    </div>
  );
};

// --- 2. SUB-COMPONENT: NOTIFICATIONS TAB ---
const NotificationsView = ({ notifications, handleAction }) => (
  <div className="animate-fade-in full-width-container">
    <div className="section-card full-screen-card">
      <h3 className="section-title">
        Notifications & Requests 
        <span className="badge">{notifications.length}</span>
      </h3>
      
      {notifications.length > 0 ? (
        <div className="notif-grid">
          {notifications.map(notif => (
            <div key={notif.id} className="notif-item">
              <div className="notif-header">
                <div className="notif-icon-box">
                  <FaChalkboardTeacher />
                </div>
                <div className="notif-meta">
                   <h4>Mentorship Request</h4>
                   <span className="time-ago">2 hours ago</span>
                </div>
              </div>
              
              <div className="notif-body">
                <p><strong>{notif.student}</strong> ({notif.dept})</p>
                <p className="message-text">"{notif.message}"</p>
              </div>

              <div className="notif-actions">
                <button className="btn-accept" onClick={() => handleAction(notif.id, 'accept')}>
                  <FaCheck /> Accept
                </button>
                <button className="btn-decline" onClick={() => handleAction(notif.id, 'decline')}>
                  <FaTimes /> Decline
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <FaCheck style={{ fontSize: '3em', color: '#2ecc71', marginBottom: '15px' }} />
          <p>You're all caught up! No new notifications.</p>
        </div>
      )}
    </div>
  </div>
);

// --- 3. SUB-COMPONENT: PROFILE ---
const UserProfile = () => (
  <div className="animate-fade-in full-width-container">
    <div className="section-card full-screen-card">
      <h3 className="section-title">Update Profile</h3>
      
      <div className="form-grid-layout">
        <div className="form-column">
          <h4 className="sub-title">Personal Information</h4>
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-icon-wrapper">
              <FaUser className="input-icon" />
              <input type="text" defaultValue="Jane Smith" />
            </div>
          </div>
          <div className="form-row-split">
            <div className="form-group">
              <label>Batch Year</label>
              <div className="input-icon-wrapper">
                <FaGraduationCap className="input-icon" />
                <input type="text" defaultValue="2018" />
              </div>
            </div>
            <div className="form-group">
               <label>Mobile No</label>
               <div className="input-icon-wrapper">
                 <FaPhone className="input-icon" />
                 <input type="text" defaultValue="+91 98765 43210" />
               </div>
            </div>
          </div>
          <div className="form-group">
            <label>Email ID</label>
            <div className="input-icon-wrapper">
              <FaEnvelope className="input-icon" />
              <input type="email" defaultValue="jane.smith@example.com" />
            </div>
          </div>
        </div>

        <div className="form-column">
          <h4 className="sub-title">Professional & Social</h4>
          <div className="form-group">
            <label>Current Company / Job Title</label>
            <div className="input-icon-wrapper">
              <FaBriefcase className="input-icon" />
              <input type="text" defaultValue="Senior Engineer at Tech Corp" />
            </div>
          </div>
          <div className="form-group">
            <label>LinkedIn Profile</label>
            <div className="input-icon-wrapper">
              <FaLinkedin className="input-icon" style={{color: '#0077b5'}} />
              <input type="text" placeholder="https://linkedin.com/in/..." />
            </div>
          </div>
        </div>

        <div className="form-column security-column">
          <h4 className="sub-title" style={{color: '#e74c3c'}}>Account Security</h4>
          <div className="form-group">
            <label>New Username</label>
            <div className="input-icon-wrapper">
              <FaUserEdit className="input-icon" />
              <input type="text" placeholder="Enter new username" />
            </div>
          </div>
          <div className="form-group">
            <label>New Password</label>
            <div className="input-icon-wrapper">
              <FaLock className="input-icon" />
              <input type="password" placeholder="••••••••" />
            </div>
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <div className="input-icon-wrapper">
              <FaLock className="input-icon" />
              <input type="password" placeholder="••••••••" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="form-footer">
        <button className="btn-primary large-btn">Save Changes</button>
      </div>
    </div>
  </div>
);

// --- 4. SUB-COMPONENT: EVENTS (Redesigned UI) ---
const EventsCalendar = () => {
  const [wish, setWish] = useState("");
  const [sent, setSent] = useState(false);

  const handleSendWish = () => {
    if(wish.trim() === "") return alert("Please type a message first!");
    setSent(true);
    setTimeout(() => { setWish(""); setSent(false); }, 3000);
  };

  return (
    <div className="animate-fade-in full-width-container">
      <div className="section-card full-screen-card" style={{background: 'transparent', boxShadow: 'none', padding: 0}}>
        
        {/* HERO SECTION: Featured Event */}
        <div className="event-hero">
          <div className="hero-date">
            <span className="hero-day">15</span>
            <span className="hero-month">MAR</span>
          </div>
          <div className="hero-content">
            <span className="tag-college"><FaUniversity /> Official College Function</span>
            <h2>Convocation Ceremony 2025</h2>
            <p className="hero-details">
              <span><FaMapMarkerAlt /> Main Auditorium, SJC Campus</span>
              <span>•</span>
              <span>10:00 AM - 01:00 PM</span>
            </p>
            <p className="hero-desc">
              Join us to celebrate the graduating batch of 2024. Chief Guest: Dr. A. Kalam (Scientist).
            </p>
          </div>
          <div className="hero-action">
            <button className="btn-white">View Invitation</button>
          </div>
        </div>

        <h3 className="section-subtitle">Upcoming Celebrations & Meetups</h3>

        {/* GRID SECTION: Other Events */}
        <div className="events-grid-modern">

          {/* Card 1: Birthday (Warm/Festive Look) */}
          <div className="modern-card birthday-card">
            <div className="card-top">
              <div className="mini-date">TODAY</div>
              <div className="card-icon"><FaEnvelope /></div>
            </div>
            <h3>Mark's Birthday</h3>
            <p className="sub-text">Batch of 2014 • Computer Science</p>
            
            <div className="wish-input-container">
               {!sent ? (
                  <>
                    <input 
                      type="text" 
                      placeholder="Type a wish..." 
                      value={wish} 
                      onChange={(e) => setWish(e.target.value)}
                    />
                    <button onClick={handleSendWish}><FaPaperPlane /></button>
                  </>
               ) : (
                  <div className="sent-msg"><FaCheck /> Sent!</div>
               )}
            </div>
          </div>

          {/* Card 2: Reunion (Premium Look) */}
          <div className="modern-card reunion-card">
            <div className="card-top">
              <div className="mini-date">10 APR</div>
              <div className="card-icon"><FaUsers /></div>
            </div>
            <h3>Alumni Annual Meet</h3>
            <p className="sub-text">Grand Reunion • College Grounds</p>
            <button className="btn-register">Register Now</button>
          </div>

           {/* Card 3: Workshop (Professional Look) */}
           <div className="modern-card workshop-card">
            <div className="card-top">
              <div className="mini-date">05 MAY</div>
              <div className="card-icon"><FaChalkboardTeacher /></div>
            </div>
            <h3>Tech Career Workshop</h3>
            <p className="sub-text">Guest Lecture for Juniors</p>
            <button className="btn-register outline">View Details</button>
          </div>

        </div>
      </div>

      {/* NEW CSS FOR EVENTS ONLY */}
      <style>{`
        /* Hero Event Card */
        .event-hero {
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
          color: white;
          padding: 30px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          gap: 30px;
          box-shadow: 0 10px 25px rgba(52, 152, 219, 0.3);
          margin-bottom: 40px;
          position: relative;
          overflow: hidden;
        }
        /* Decorative circle behind hero */
        .event-hero::after {
          content: '';
          position: absolute;
          right: -50px;
          top: -50px;
          width: 200px;
          height: 200px;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
        }

        .hero-date {
          background: rgba(255,255,255,0.2);
          padding: 15px 25px;
          border-radius: 12px;
          text-align: center;
          backdrop-filter: blur(5px);
          border: 1px solid rgba(255,255,255,0.3);
        }
        .hero-day { display: block; font-size: 2.5em; font-weight: 800; line-height: 1; }
        .hero-month { font-size: 0.9em; text-transform: uppercase; letter-spacing: 2px; }
        
        .hero-content { flex: 1; z-index: 1; }
        .hero-content h2 { margin: 10px 0; font-size: 1.8em; }
        .tag-college { background: rgba(255,255,255,0.2); padding: 4px 12px; border-radius: 20px; font-size: 0.8em; display: inline-flex; align-items: center; gap: 5px; }
        .hero-details { display: flex; gap: 15px; color: rgba(255,255,255,0.8); font-size: 0.95em; margin-bottom: 10px; }
        .hero-desc { color: rgba(255,255,255,0.9); font-size: 0.95em; max-width: 600px; line-height: 1.5; }

        .btn-white { background: white; color: #2c3e50; border: none; padding: 12px 25px; border-radius: 30px; font-weight: bold; cursor: pointer; transition: 0.3s; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
        .btn-white:hover { transform: translateY(-2px); box-shadow: 0 6px 15px rgba(0,0,0,0.2); }

        .section-subtitle { font-size: 1.2em; color: #2c3e50; margin-bottom: 20px; padding-left: 5px; border-left: 4px solid #3498db; line-height: 1; padding: 5px 0 5px 15px; }

        /* Modern Grid */
        .events-grid-modern { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; }
        
        .modern-card { background: white; border-radius: 15px; padding: 25px; position: relative; transition: 0.3s; border: 1px solid #eee; display: flex; flex-direction: column; }
        .modern-card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.05); }

        .card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 15px; }
        .mini-date { font-size: 0.8em; font-weight: bold; padding: 5px 10px; border-radius: 8px; letter-spacing: 1px; }
        .card-icon { font-size: 1.5em; opacity: 0.2; }

        .modern-card h3 { margin: 0 0 5px 0; color: #2c3e50; font-size: 1.3em; }
        .sub-text { color: #7f8c8d; font-size: 0.9em; margin-bottom: 20px; flex: 1; }

        /* Card Themes */
        .birthday-card { border-bottom: 4px solid #e74c3c; }
        .birthday-card .mini-date { background: #fdedec; color: #e74c3c; }
        .birthday-card .card-icon { color: #e74c3c; opacity: 1; background: #fdedec; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 50%; }

        .reunion-card { border-bottom: 4px solid #8e44ad; }
        .reunion-card .mini-date { background: #f4ecf7; color: #8e44ad; }
        .reunion-card .card-icon { color: #8e44ad; }

        .workshop-card { border-bottom: 4px solid #f39c12; }
        .workshop-card .mini-date { background: #fef5e7; color: #f39c12; }
        .workshop-card .card-icon { color: #f39c12; }

        /* Wish Input */
        .wish-input-container { display: flex; background: #f8f9fa; border-radius: 30px; padding: 5px; border: 1px solid #eee; }
        .wish-input-container input { border: none; background: transparent; padding: 8px 15px; flex: 1; outline: none; }
        .wish-input-container button { background: #e74c3c; color: white; border: none; width: 35px; height: 35px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.2s; }
        .wish-input-container button:hover { transform: scale(1.1); }
        .sent-msg { width: 100%; text-align: center; color: #2ecc71; font-weight: bold; padding: 8px; }

        .btn-register { width: 100%; padding: 10px; border-radius: 8px; border: none; background: #2c3e50; color: white; cursor: pointer; font-weight: 600; }
        .btn-register.outline { background: transparent; border: 1px solid #2c3e50; color: #2c3e50; }
        .btn-register:hover { opacity: 0.9; }

        @media (max-width: 768px) {
          .event-hero { flex-direction: column; text-align: center; gap: 15px; }
          .hero-date { width: 100%; }
        }
      `}</style>
    </div>
  );
};

// --- 5. SUB-COMPONENT: STUDENT SEARCH ---
const StudentDirectory = ({ students }) => {
  const [skillSearch, setSkillSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [batchFilter, setBatchFilter] = useState("All");

  const departments = ["All", ...new Set(students.map(s => s.dept))];
  const batches = ["All", ...new Set(students.map(s => s.batch))];

  const filtered = students.filter(student => {
    const matchDept = deptFilter === "All" || student.dept === deptFilter;
    const matchBatch = batchFilter === "All" || student.batch === batchFilter;
    const matchSkill = skillSearch === "" || student.skills.toLowerCase().includes(skillSearch.toLowerCase());
    return matchDept && matchBatch && matchSkill;
  });

  return (
    <div className="animate-fade-in full-width-container">
      <div className="section-card full-screen-card">
        <h3 className="section-title">Find Students</h3>
        <div className="filter-bar">
          <div className="filter-item">
            <label>Department</label>
            <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="filter-item">
            <label>Batch</label>
            <select value={batchFilter} onChange={(e) => setBatchFilter(e.target.value)}>
              {batches.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div className="filter-item grow">
            <label>Search Skills</label>
            <div className="input-icon-wrapper">
              <FaSearch className="input-icon" />
              <input type="text" placeholder="e.g. React, Java, Design..." value={skillSearch} onChange={(e) => setSkillSearch(e.target.value)} />
            </div>
          </div>
        </div>
        <h4 style={{marginTop:'30px', marginBottom:'15px', color:'#7f8c8d'}}>Search Results ({filtered.length})</h4>
        <div className="student-table-container">
          {filtered.length > 0 ? (
            <table className="student-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Batch</th>
                  <th>Skills</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.id}>
                    <td>
                      <div className="student-name-cell">
                        <div className="avatar-small">{s.name.charAt(0)}</div>
                        <span>{s.name}</span>
                      </div>
                    </td>
                    <td>{s.dept}</td>
                    <td>{s.batch}</td>
                    <td><span className="skill-pill">{s.skills}</span></td>
                    <td><button className="btn-table">View Profile</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
             <div className="empty-state">
                <p>No students found matching these filters.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- 6. SUB-COMPONENT: CONTACT SUPPORT ---
const ContactSupport = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="animate-fade-in full-width-container">
      <div className="section-card full-screen-card">
        <h3 className="section-title">
          Contact System Admin
        </h3>
        
        {!submitted ? (
          <div className="support-layout">
            <div className="support-info">
              <div className="info-box">
                <FaHeadset className="info-icon" />
                <h4>Need Help?</h4>
                <p>If you need to change restricted details (like Name or Batch) or report a bug, please raise a ticket below.</p>
              </div>
            </div>

            <form className="support-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Username</label>
                <div className="input-icon-wrapper">
                  <FaUser className="input-icon" />
                  <input type="text" placeholder="Enter your username" required />
                </div>
              </div>

              <div className="form-group">
                <label>Registered Email</label>
                <div className="input-icon-wrapper">
                  <FaEnvelope className="input-icon" />
                  <input type="email" placeholder="email@example.com" required />
                </div>
              </div>

              <div className="form-group">
                <label>Describe the Problem</label>
                <div className="input-icon-wrapper">
                  <FaExclamationCircle className="input-icon" style={{top: '15px'}} />
                  <textarea 
                    rows="5" 
                    placeholder="E.g. I need to update my Batch year from 2017 to 2018..." 
                    style={{width: '100%', padding: '12px 12px 12px 40px', border: '1px solid #ddd', borderRadius: '8px'}}
                    required
                  ></textarea>
                </div>
              </div>

              <button type="submit" className="btn-primary large-btn">Submit Ticket</button>
            </form>
          </div>
        ) : (
          <div className="empty-state">
             <div style={{width: '80px', height: '80px', background: '#e8f6f3', borderRadius: '50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', color: '#2ecc71', fontSize: '2.5em'}}>
                <FaCheck />
             </div>
             <h2 style={{color: '#2c3e50'}}>Ticket Sent Successfully!</h2>
             <p>The Administrator has received your request. You will be contacted via email shortly.</p>
             <button className="btn-outline" onClick={() => setSubmitted(false)} style={{marginTop: '20px'}}>Raise Another Ticket</button>
          </div>
        )}
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---
const Alumni = () => {
  const [activeTab, setActiveTab] = useState('home');
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([
    { id: 1, student: "Rahul Verma", dept: "Computer Science", year: "3rd", message: "Requesting mentorship for AI Project." },
    { id: 2, student: "Priya S.", dept: "Math", year: "2nd", message: "Needs career guidance for Data Science." }
  ]);

  const [students] = useState([
    { id: 1, name: "Arun Kumar", dept: "Computer Science", batch: "2024", skills: "React, Node.js" },
    { id: 2, name: "Anita Raj", dept: "Commerce", batch: "2025", skills: "Accounting, Tally" },
    { id: 3, name: "David M.", dept: "Physics", batch: "2023", skills: "Data Analysis, Python" },
    { id: 4, name: "Sarah Lee", dept: "Computer Science", batch: "2024", skills: "Java, Spring" },
  ]);

  const handleLogout = () => navigate('/');

  const handleNotificationAction = (id, action) => {
    setNotifications(notifications.filter(n => n.id !== id));
    alert(`Request ${action === 'accept' ? 'Accepted' : 'Declined'}!`);
  };

  return (
    <div className="layout-container">
      {/* INTERNAL CSS STYLES */}
      <style>{`
        :root { --primary: #3498db; --dark: #2c3e50; --bg: #f4f6f9; --white: #ffffff; --border: #e0e0e0; }
        .layout-container { display: flex; min-height: 100vh; background: var(--bg); font-family: 'Segoe UI', sans-serif; }
        
        /* Sidebar */
        .sidebar { width: 260px; background: var(--dark); color: #ecf0f1; display: flex; flex-direction: column; position: fixed; height: 100%; z-index: 100; box-shadow: 2px 0 10px rgba(0,0,0,0.1); }
        .logo-area { padding: 25px; font-size: 1.4em; font-weight: bold; border-bottom: 1px solid #34495e; display: flex; align-items: center; gap: 12px; }
        .menu { padding: 20px 0; flex: 1; }
        .menu-item { padding: 15px 25px; cursor: pointer; display: flex; align-items: center; gap: 15px; color: #bdc3c7; transition: 0.2s; font-size: 1em; border-left: 4px solid transparent; }
        .menu-item:hover { background: rgba(255,255,255,0.05); color: white; }
        .menu-item.active { background: #34495e; color: white; border-left: 4px solid var(--primary); }
        .badge-count { background: #e74c3c; font-size: 0.7em; padding: 2px 6px; border-radius: 10px; margin-left: auto; }
        
        /* Main Content */
        .main-content { flex: 1; margin-left: 260px; padding: 30px; display: flex; flex-direction: column; }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
        .profile-badge { width: 45px; height: 45px; border-radius: 50%; background: var(--primary); color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.1em; }

        /* Full Width Container Utilities */
        .full-width-container { width: 100%; flex: 1; }
        .section-card.full-screen-card { max-width: none; width: 100%; padding: 30px; margin: 0; }
        
        /* Stats Grid */
        .grid-container { display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px; }
        .stat-card { background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); position: relative; cursor: pointer; transition: transform 0.2s; overflow: hidden; height: 150px; display: flex; flex-direction: column; justify-content: center; }
        .stat-card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
        .stat-content h2 { margin: 0; font-size: 2.5em; color: var(--dark); }
        .stat-content p { margin: 5px 0 0; color: #7f8c8d; font-weight: 500; font-size: 1.1em; }
        .stat-icon { position: absolute; right: 25px; top: 25px; font-size: 4em; opacity: 0.1; }
        .blue-card { border-bottom: 5px solid #3498db; } .blue-card .stat-icon { color: #3498db; }
        .red-card { border-bottom: 5px solid #e74c3c; } .red-card .stat-icon { color: #e74c3c; }
        .green-card { border-bottom: 5px solid #2ecc71; } .green-card .stat-icon { color: #2ecc71; }

        /* Sections General */
        .section-card { background: white; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.03); }
        .section-title { font-size: 1.5em; color: var(--dark); border-bottom: 1px solid #eee; padding-bottom: 15px; margin-bottom: 25px; display: flex; align-items: center; justify-content: space-between; }
        .sub-title { color: #7f8c8d; margin: 0 0 15px; font-size: 0.9em; text-transform: uppercase; letter-spacing: 1px; font-weight: bold; }

        /* Profile Grid Layout */
        .form-grid-layout { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 40px; }
        .form-column { display: flex; flex-direction: column; gap: 15px; }
        .security-column { border-left: 1px solid #eee; padding-left: 40px; }
        .form-row-split { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
        
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; font-size: 0.9em; color: #555; }
        .input-icon-wrapper { position: relative; }
        .input-icon { position: absolute; left: 12px; top: 12px; color: #999; }
        input, select, textarea { width: 100%; padding: 12px 12px 12px 40px; border: 1px solid #ddd; border-radius: 8px; font-size: 1em; background: #fdfdfd; transition: border 0.3s; font-family: inherit; }
        input:focus, textarea:focus { border-color: var(--primary); outline: none; background: white; }
        .form-footer { margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px; text-align: right; }
        .large-btn { padding: 12px 40px; font-size: 1em; }

        /* Search Filter Bar */
        .filter-bar { display: flex; gap: 20px; background: #f8f9fa; padding: 20px; border-radius: 10px; border: 1px solid #eee; align-items: flex-end; }
        .filter-item { flex: 1; }
        .filter-item.grow { flex: 2; }
        
        /* Student Table */
        .student-table-container { overflow-x: auto; }
        .student-table { width: 100%; border-collapse: collapse; }
        .student-table th { text-align: left; padding: 15px; background: #f8f9fa; color: #7f8c8d; font-weight: 600; border-bottom: 2px solid #eee; }
        .student-table td { padding: 15px; border-bottom: 1px solid #eee; vertical-align: middle; }
        .student-name-cell { display: flex; align-items: center; gap: 12px; font-weight: 600; color: var(--dark); }
        .avatar-small { width: 35px; height: 35px; background: #eef2f7; color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; }
        .btn-table { background: transparent; border: 1px solid var(--primary); color: var(--primary); padding: 6px 15px; border-radius: 6px; cursor: pointer; transition: 0.2s; }
        .btn-table:hover { background: var(--primary); color: white; }
        .skill-pill { background: #f0f2f5; color: #555; padding: 4px 10px; border-radius: 15px; font-size: 0.85em; }

        /* Notifications Grid */
        .notif-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(400px, 1fr)); gap: 20px; }
        .notif-item { background: white; border: 1px solid #eee; border-radius: 10px; padding: 20px; box-shadow: 0 2px 5px rgba(0,0,0,0.02); display: flex; flex-direction: column; gap: 15px; }
        .notif-header { display: flex; align-items: center; gap: 15px; }
        .notif-icon-box { width: 40px; height: 40px; background: #e8f6f3; color: #16a085; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.2em; }
        .notif-meta h4 { margin: 0; color: var(--dark); }
        .time-ago { font-size: 0.8em; color: #999; }
        .message-text { background: #f9f9f9; padding: 10px; border-radius: 8px; font-style: italic; color: #666; margin-top: 5px; }
        .notif-actions { display: flex; gap: 10px; margin-top: auto; }
        
        /* Support Page Styles */
        .support-layout { display: flex; gap: 40px; }
        .support-info { flex: 1; display: flex; flex-direction: column; gap: 20px; }
        .info-box { background: #f8f9fa; padding: 25px; border-radius: 12px; border: 1px solid #eee; }
        .info-icon { font-size: 2em; color: var(--primary); margin-bottom: 15px; }
        .info-box h4 { margin: 0 0 10px 0; color: var(--dark); }
        .support-form { flex: 2; background: white; }

        /* Buttons General */
        .btn-primary { background: var(--primary); color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 600; }
        .btn-accept { background: #2ecc71; color: white; border: none; padding: 8px 15px; border-radius: 6px; cursor: pointer; flex: 1; }
        .btn-decline { background: #e74c3c; color: white; border: none; padding: 8px 15px; border-radius: 6px; cursor: pointer; flex: 1; }
        .btn-outline { background: transparent; border: 1px solid #ccc; padding: 8px 20px; border-radius: 6px; cursor: pointer; }
        .btn-outline:hover { border-color: var(--dark); background: var(--dark); color: white; }

        @media (max-width: 1200px) {
           .grid-container { grid-template-columns: 1fr; }
           .form-grid-layout { grid-template-columns: 1fr; }
           .security-column { border-left: none; padding-left: 0; border-top: 1px solid #eee; padding-top: 30px; }
           .support-layout { flex-direction: column; }
        }
      `}</style>

      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="logo-area">
          <FaUniversity /> AIS Portal
        </div>
        <div className="menu">
          <div className={`menu-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
            <FaHome /> Dashboard
          </div>
          <div className={`menu-item ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>
            <FaBell /> Notifications
            {notifications.length > 0 && <span className="badge-count">{notifications.length}</span>}
          </div>
          <div className={`menu-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
            <FaUserEdit /> My Profile
          </div>
          <div className={`menu-item ${activeTab === 'events' ? 'active' : ''}`} onClick={() => setActiveTab('events')}>
            <FaCalendarAlt /> Events
          </div>
          <div className={`menu-item ${activeTab === 'search' ? 'active' : ''}`} onClick={() => setActiveTab('search')}>
            <FaSearch /> Find Students
          </div>
          <div className={`menu-item ${activeTab === 'support' ? 'active' : ''}`} onClick={() => setActiveTab('support')}>
            <FaHeadset /> Contact Support
          </div>
        </div>
        <div className="menu">
          <div className="menu-item" style={{ color: '#e74c3c' }} onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        <div className="header">
          <div>
            <h1 style={{ margin: 0, color: '#2c3e50', fontSize: '1.5em' }}>Alumni Portal</h1>
          </div>
          <div className="profile-badge">JS</div>
        </div>

        {activeTab === 'home' && <DashboardHome notifications={notifications} navigateTab={setActiveTab} />}
        {activeTab === 'notifications' && <NotificationsView notifications={notifications} handleAction={handleNotificationAction} />}
        {activeTab === 'profile' && <UserProfile />}
        {activeTab === 'events' && <EventsCalendar />}
        {activeTab === 'search' && <StudentDirectory students={students} />}
        {activeTab === 'support' && <ContactSupport />}
      </div>
    </div>
  );
};

export default Alumni;