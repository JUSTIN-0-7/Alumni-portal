import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaHome, FaUserGraduate, FaSearch, FaChalkboardTeacher, 
  FaSignOutAlt, FaBuilding, FaCheck, FaFileAlt, FaHeadset, FaUser, 
  FaEnvelope, FaLinkedin, FaGithub, FaCloudUploadAlt, FaIdCard, FaLock, 
  FaUniversity, FaBriefcase, FaFilter, FaCalendarAlt, FaMapMarkerAlt
} from 'react-icons/fa';

// --- 1. HOME DASHBOARD ---
const DashboardHome = ({ navigateTab }) => {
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
          <h2 className="page-title">{greeting}, John! 🎓</h2>
          <p className="page-subtitle">Track your academic progress and mentorships.</p>
        </div>
      </div>

      <div className="grid-container">
        {/* Card 1: Profile (Moved for consistency) */}
        <div className="stat-card green-card" onClick={() => navigateTab('profile')}>
          <div className="stat-content">
            <h2>85%</h2>
            <p>Profile Completeness</p>
          </div>
          <FaUserGraduate className="stat-icon" />
        </div>

        {/* Card 2: Mentors */}
        <div className="stat-card red-card" onClick={() => navigateTab('mentors')}>
          <div className="stat-content">
            <h2>2</h2>
            <p>My Alumni Mentors</p>
          </div>
          <FaChalkboardTeacher className="stat-icon" />
        </div>

        {/* Card 3: Events */}
        <div className="stat-card blue-card" onClick={() => navigateTab('events')}>
          <div className="stat-content">
            <h2>5</h2>
            <p>Upcoming Events</p>
          </div>
          <FaCalendarAlt className="stat-icon" />
        </div>
      </div>
    </div>
  );
};

// --- 2. STUDENT PROFILE (Updated: Resume Upload) ---
const StudentProfile = () => {
  // Logic for File Upload
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("John_Doe_Resume.pdf");

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
      // In a real app, you would upload the file to the backend here
      alert(`Resume updated to: ${file.name}`);
    }
  };

  return (
    <div className="animate-fade-in full-width-container">
      <div className="section-card full-screen-card">
        <h3 className="section-title">My Profile & Settings</h3>
        
        <div className="form-grid-layout">
          {/* Left: Personal */}
          <div className="form-column">
            <h4 className="sub-title">Academic Identity</h4>
            <div className="form-group">
              <label>D.No / Username (Cannot Change)</label>
              <div className="input-icon-wrapper">
                <FaIdCard className="input-icon" />
                <input 
                  type="text" 
                  defaultValue="21UCS101" 
                  disabled 
                  style={{background: '#f0f0f0', color: '#777', cursor: 'not-allowed'}} 
                />
              </div>
            </div>
            <div className="form-group">
              <label>Full Name</label>
              <div className="input-icon-wrapper">
                <FaUserGraduate className="input-icon" />
                <input type="text" defaultValue="John Doe" />
              </div>
            </div>
            <div className="form-group">
              <label>Department</label>
              <div className="input-icon-wrapper">
                <FaUniversity className="input-icon" />
                <input type="text" defaultValue="Computer Science" />
              </div>
            </div>
             <div className="form-group">
              <label>Email ID</label>
              <div className="input-icon-wrapper">
                <FaBriefcase className="input-icon" />
                <input type="email" defaultValue="john.doe@college.edu" />
              </div>
            </div>
          </div>

          {/* Middle: Links & Resume */}
          <div className="form-column">
            <h4 className="sub-title">Portfolio Links</h4>
            <div className="form-group">
              <label>LinkedIn</label>
              <div className="input-icon-wrapper">
                <FaLinkedin className="input-icon" style={{color: '#0077b5'}} />
                <input type="text" placeholder="linkedin.com/in/john..." />
              </div>
            </div>
            <div className="form-group">
              <label>GitHub / Portfolio</label>
              <div className="input-icon-wrapper">
                <FaGithub className="input-icon" />
                <input type="text" placeholder="github.com/john..." />
              </div>
            </div>
            
             {/* RESUME UPLOAD SECTION */}
             <div className="resume-box" style={{marginTop: '20px'}}>
               <FaFileAlt style={{fontSize:'3em', color:'#bdc3c7', marginBottom:'10px'}} />
               <p style={{fontWeight: 'bold', color: '#2c3e50'}}>{fileName}</p>
               
               {/* Hidden File Input */}
               <input 
                 type="file" 
                 ref={fileInputRef}
                 style={{display: 'none'}} 
                 accept=".pdf,.doc,.docx"
                 onChange={handleFileChange}
               />
               
               <button className="btn-outline small" onClick={handleButtonClick}>
                 <FaCloudUploadAlt /> Update Resume
               </button>
            </div>
          </div>

          {/* Right: Security */}
          <div className="form-column security-column">
            <h4 className="sub-title" style={{color: '#e74c3c'}}>Security Settings</h4>
            <div className="form-group">
               <label>New Password</label>
               <div className="input-icon-wrapper">
                  <FaLock className="input-icon" />
                  <input type="password" placeholder="Enter new password" />
               </div>
            </div>
            <div className="form-group">
               <label>Re-enter Password</label>
               <div className="input-icon-wrapper">
                  <FaLock className="input-icon" />
                  <input type="password" placeholder="Confirm new password" />
               </div>
            </div>
          </div>
        </div>
        <div className="form-footer">
          <button className="btn-primary large-btn">Save Profile</button>
        </div>
      </div>
    </div>
  );
};

// --- 3. FIND MENTORS ---
const FindMentors = ({ mentors }) => {
  const [searchName, setSearchName] = useState("");
  const [filterSkill, setFilterSkill] = useState("");
  const [filterCompany, setFilterCompany] = useState("");
  const [filterRole, setFilterRole] = useState("");
  const [filterDept, setFilterDept] = useState("All");
  const [filterBatch, setFilterBatch] = useState("All");
  const [requests, setRequests] = useState([]);

  const departments = ["All", ...new Set(mentors.map(m => m.dept))];
  const batches = ["All", ...new Set(mentors.map(m => m.batch))];

  const handleConnect = (id) => {
    setRequests([...requests, id]);
    alert("Mentorship request sent successfully!");
  };

  const filtered = mentors.filter(m => {
    const matchName = m.name.toLowerCase().includes(searchName.toLowerCase());
    const matchSkill = filterSkill === "" || m.skills.toLowerCase().includes(filterSkill.toLowerCase());
    const matchCompany = filterCompany === "" || m.company.toLowerCase().includes(filterCompany.toLowerCase());
    const matchRole = filterRole === "" || m.role.toLowerCase().includes(filterRole.toLowerCase());
    const matchDept = filterDept === "All" || m.dept === filterDept;
    const matchBatch = filterBatch === "All" || m.batch === filterBatch;
    return matchName && matchSkill && matchCompany && matchRole && matchDept && matchBatch;
  });

  return (
    <div className="animate-fade-in full-width-container">
      <div className="section-card full-screen-card">
        <h3 className="section-title">Find Alumni Mentors</h3>
        <div className="filter-panel">
          <div className="filter-row">
             <div className="filter-group grow">
                <label>Search by Name</label>
                <div className="input-icon-wrapper">
                  <FaSearch className="input-icon" />
                  <input type="text" placeholder="e.g. Sarah..." value={searchName} onChange={(e) => setSearchName(e.target.value)} />
                </div>
             </div>
             <div className="filter-group grow">
                <label>Filter by Skill</label>
                <div className="input-icon-wrapper">
                  <FaFilter className="input-icon" />
                  <input type="text" placeholder="e.g. Python, AI..." value={filterSkill} onChange={(e) => setFilterSkill(e.target.value)} />
                </div>
             </div>
          </div>
          <div className="filter-row">
             <div className="filter-group">
                <label>Department</label>
                <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)}>
                   {departments.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
             </div>
             <div className="filter-group">
                <label>Batch</label>
                <select value={filterBatch} onChange={(e) => setFilterBatch(e.target.value)}>
                   {batches.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
             </div>
             <div className="filter-group grow">
                <label>Company</label>
                <input type="text" placeholder="e.g. Google" value={filterCompany} onChange={(e) => setFilterCompany(e.target.value)} />
             </div>
             <div className="filter-group grow">
                <label>Job Role</label>
                <input type="text" placeholder="e.g. Manager" value={filterRole} onChange={(e) => setFilterRole(e.target.value)} />
             </div>
          </div>
        </div>
        <div className="mentor-grid">
          {filtered.length > 0 ? filtered.map(m => (
            <div key={m.id} className="mentor-card">
              <div className="mentor-header">
                <div className="avatar-large">{m.name.charAt(0)}</div>
                <div>
                  <h4>{m.name}</h4>
                  <p className="highlight-text">{m.role}</p>
                </div>
              </div>
              <div className="mentor-body">
                <p><FaBuilding /> <strong>{m.company}</strong></p>
                <p><FaUniversity /> {m.dept} • Batch {m.batch}</p>
                <div className="skill-tags-container">
                   {m.skills.split(',').map((skill, i) => (
                      <span key={i} className="skill-tag">{skill.trim()}</span>
                   ))}
                </div>
              </div>
              {requests.includes(m.id) ? (
                <button className="btn-outline" disabled>Request Sent</button>
              ) : (
                <button className="btn-primary full-width" onClick={() => handleConnect(m.id)}>
                   Request Mentorship
                </button>
              )}
            </div>
          )) : (
            <div className="empty-state">No mentors found matching your criteria.</div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- 4. EVENTS CALENDAR ---
const EventsCalendar = () => {
  return (
    <div className="animate-fade-in full-width-container">
      <div className="section-card full-screen-card" style={{background: 'transparent', boxShadow: 'none', padding: 0}}>
        <div className="event-hero">
          <div className="hero-date">
            <span className="hero-day">20</span>
            <span className="hero-month">MAR</span>
          </div>
          <div className="hero-content">
            <span className="tag-college"><FaUniversity /> Campus Drive</span>
            <h2>TCS Recruitment Drive 2025</h2>
            <p className="hero-details">
              <span><FaMapMarkerAlt /> Placement Block, Hall A</span>
              <span>•</span>
              <span>09:00 AM - 04:00 PM</span>
            </p>
            <p className="hero-desc">
              Open for Final Year CS & IT Students. Aptitude test followed by technical interview. Bring 3 copies of your resume.
            </p>
          </div>
          <div className="hero-action">
            <button className="btn-white">Register</button>
          </div>
        </div>
        <h3 className="section-subtitle">Seminars & Workshops</h3>
        <div className="events-grid-modern">
          <div className="modern-card workshop-card">
            <div className="card-top">
              <div className="mini-date">TOMORROW</div>
              <div className="card-icon"><FaChalkboardTeacher /></div>
            </div>
            <h3>AI in Healthcare</h3>
            <p className="sub-text">Guest Lecture by Dr. Ravi (Alumni)</p>
            <button className="btn-register">Join Session</button>
          </div>
          <div className="modern-card reunion-card">
            <div className="card-top">
              <div className="mini-date">15 APR</div>
              <div className="card-icon"><FaUserGraduate /></div>
            </div>
            <h3>Annual Cultural Fest</h3>
            <p className="sub-text">Dance, Music & Drama</p>
            <button className="btn-register outline">View Schedule</button>
          </div>
           <div className="modern-card birthday-card">
            <div className="card-top">
              <div className="mini-date">01 MAY</div>
              <div className="card-icon"><FaFileAlt /></div>
            </div>
            <h3>Semester Exams</h3>
            <p className="sub-text">Final Theory Examinations Begin</p>
            <button className="btn-register outline">Download Time Table</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 5. CONTACT SUPPORT ---
const ContactSupport = () => {
    const [submitted, setSubmitted] = useState(false);
    const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };
    return (
      <div className="animate-fade-in full-width-container">
        <div className="section-card full-screen-card">
          <h3 className="section-title">Contact Support</h3>
          {!submitted ? (
            <div className="support-layout">
              <div className="support-info">
                <div className="info-box">
                  <FaHeadset className="info-icon" />
                  <h4>Technical Issue?</h4>
                  <p>Use this form to report issues with your D.No, Login, or Profile data.</p>
                </div>
              </div>
              <form className="support-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Register Number (D.No)</label>
                  <input type="text" placeholder="e.g. 21UCS101" required />
                </div>
                <div className="form-group">
                  <label>Your Email Address</label>
                  <input type="email" placeholder="student@college.edu" required />
                </div>
                <div className="form-group">
                  <label>Describe Issue</label>
                  <textarea rows="5" placeholder="Typing..." required style={{width:'100%', padding:'10px', borderRadius:'8px', border:'1px solid #ddd'}}></textarea>
                </div>
                <button type="submit" className="btn-primary large-btn">Submit Ticket</button>
              </form>
            </div>
          ) : (
            <div className="empty-state">
               <FaCheck style={{fontSize:'3em', color:'#2ecc71'}} />
               <h2>Ticket Raised!</h2>
               <p>We have sent a confirmation to your email.</p>
               <button className="btn-outline" onClick={() => setSubmitted(false)}>New Ticket</button>
            </div>
          )}
        </div>
      </div>
    );
};

// --- MAIN COMPONENT ---
const Student = () => {
  const [activeTab, setActiveTab] = useState('home');
  const navigate = useNavigate();

  const mentors = [
    { id: 1, name: "Sarah Smith", company: "Google", role: "Software Engineer", dept: "CS", batch: "2018", skills: "React, AI, Python" },
    { id: 2, name: "Mike Ross", company: "Deloitte", role: "Financial Analyst", dept: "Commerce", batch: "2015", skills: "Finance, Tally, Excel" },
    { id: 3, name: "Priya K", company: "TCS", role: "System Architect", dept: "CS", batch: "2012", skills: "Java, Cloud, AWS" },
    { id: 4, name: "David L", company: "ISRO", role: "Researcher", dept: "Physics", batch: "2010", skills: "Physics, Data Analysis" },
  ];

  const handleLogout = () => navigate('/');

  return (
    <div className="layout-container">
      {/* CSS STYLES */}
      <style>{`
        :root { --primary: #3498db; --dark: #2c3e50; --bg: #f4f6f9; --white: #ffffff; }
        .layout-container { display: flex; min-height: 100vh; background: var(--bg); font-family: 'Segoe UI', sans-serif; }
        
        /* Sidebar */
        .sidebar { width: 260px; background: var(--dark); color: #ecf0f1; display: flex; flex-direction: column; position: fixed; height: 100%; z-index: 100; box-shadow: 2px 0 10px rgba(0,0,0,0.1); }
        .logo-area { padding: 25px; font-size: 1.4em; font-weight: bold; border-bottom: 1px solid #34495e; display: flex; align-items: center; gap: 12px; }
        .menu { padding: 20px 0; flex: 1; }
        .menu-item { padding: 15px 25px; cursor: pointer; display: flex; align-items: center; gap: 15px; color: #bdc3c7; transition: 0.2s; font-size: 1em; border-left: 4px solid transparent; }
        .menu-item:hover, .menu-item.active { background: #34495e; color: white; border-left: 4px solid var(--primary); }
        
        /* Main Content */
        .main-content { flex: 1; margin-left: 260px; padding: 30px; display: flex; flex-direction: column; }
        .page-header { margin-bottom: 30px; }
        .page-title { margin: 0; color: var(--dark); font-size: 2em; }
        .page-subtitle { color: #7f8c8d; margin-top: 5px; }
        .profile-badge { width: 45px; height: 45px; border-radius: 50%; background: var(--primary); color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.1em; }
        .header-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }

        /* Full Width Utilities */
        .full-width-container { width: 100%; flex: 1; }
        .section-card { background: white; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.03); padding: 30px; }
        .section-title { font-size: 1.5em; color: var(--dark); border-bottom: 1px solid #eee; padding-bottom: 15px; margin-bottom: 25px; }
        .section-subtitle { font-size: 1.2em; color: #2c3e50; margin-bottom: 20px; padding-left: 5px; border-left: 4px solid #3498db; line-height: 1; padding: 5px 0 5px 15px; }
        .sub-title { color: #7f8c8d; margin: 0 0 15px; font-size: 0.9em; text-transform: uppercase; letter-spacing: 1px; font-weight: bold; }

        /* Grid */
        .grid-container { display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px; }
        .stat-card { background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); position: relative; cursor: pointer; transition: transform 0.2s; overflow: hidden; height: 150px; display: flex; flex-direction: column; justify-content: center; }
        .stat-card:hover { transform: translateY(-5px); }
        .stat-content h2 { margin: 0; font-size: 2.5em; color: var(--dark); }
        .stat-content p { margin: 5px 0 0; color: #7f8c8d; font-weight: 500; font-size: 1.1em; }
        .stat-icon { position: absolute; right: 25px; top: 25px; font-size: 4em; opacity: 0.1; }
        .blue-card { border-bottom: 5px solid #3498db; } .blue-card .stat-icon { color: #3498db; }
        .red-card { border-bottom: 5px solid #e74c3c; } .red-card .stat-icon { color: #e74c3c; }
        .green-card { border-bottom: 5px solid #2ecc71; } .green-card .stat-icon { color: #2ecc71; }

        /* Filter Panel */
        .filter-panel { background: #f8f9fa; padding: 20px; border-radius: 10px; margin-bottom: 20px; border: 1px solid #eee; }
        .filter-row { display: flex; gap: 20px; margin-bottom: 15px; flex-wrap: wrap; }
        .filter-row:last-child { margin-bottom: 0; }
        .filter-group { flex: 1; min-width: 150px; }
        .filter-group.grow { flex: 2; }

        /* Mentor Grid */
        .mentor-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
        .mentor-card { border: 1px solid #eee; padding: 25px; border-radius: 12px; background: white; transition: 0.2s; display: flex; flex-direction: column; }
        .mentor-card:hover { border-color: var(--primary); box-shadow: 0 5px 15px rgba(0,0,0,0.05); }
        .mentor-header { display: flex; gap: 15px; align-items: center; margin-bottom: 15px; }
        .avatar-large { width: 60px; height: 60px; background: #eef2f7; color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5em; font-weight: bold; }
        .highlight-text { color: var(--primary); font-size: 0.9em; font-weight: 500; }
        .mentor-body { flex: 1; }
        .mentor-body p { display: flex; align-items: center; gap: 8px; color: #666; font-size: 0.9em; margin: 5px 0; }
        .skill-tags-container { margin-top: 10px; display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 15px; }
        .skill-tag { background: #f0f2f5; color: #555; padding: 2px 8px; border-radius: 4px; font-size: 0.75em; }

        /* Forms */
        .form-grid-layout { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 40px; }
        .form-column { display: flex; flex-direction: column; gap: 15px; }
        .security-column { border-left: 1px solid #eee; padding-left: 40px; }
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; font-size: 0.9em; color: #555; }
        .input-icon-wrapper { position: relative; }
        .input-icon { position: absolute; left: 12px; top: 12px; color: #999; }
        input, select, textarea { width: 100%; padding: 12px 12px 12px 40px; border: 1px solid #ddd; border-radius: 8px; font-size: 1em; background: #fdfdfd; font-family: inherit; }
        .input-icon-wrapper input { padding-left: 40px; }
        
        .resume-box { border: 2px dashed #bdc3c7; padding: 20px; text-align: center; border-radius: 10px; background: #f9f9f9; }
        .btn-primary { background: var(--primary); color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 600; }
        .full-width { width: 100%; margin-top: 15px; }
        .large-btn { padding: 12px 40px; margin-top: 20px; }
        .btn-outline { background: transparent; border: 1px solid #ccc; padding: 8px 15px; border-radius: 6px; cursor: pointer; color: #666; }
        .btn-outline:hover { border-color: var(--dark); background: var(--dark); color: white; }
        
        /* Support */
        .support-layout { display: flex; gap: 40px; }
        .support-info { flex: 1; }
        .support-form { flex: 2; }
        .info-box { background: #f8f9fa; padding: 25px; border-radius: 12px; border: 1px solid #eee; }
        .info-icon { font-size: 2em; color: var(--primary); margin-bottom: 10px; }
        .empty-state { text-align: center; padding: 50px; color: #7f8c8d; }

        /* Event Styles */
        .event-hero { background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); color: white; padding: 30px; border-radius: 15px; display: flex; align-items: center; gap: 30px; box-shadow: 0 10px 25px rgba(52, 152, 219, 0.3); margin-bottom: 40px; position: relative; overflow: hidden; }
        .event-hero::after { content: ''; position: absolute; right: -50px; top: -50px; width: 200px; height: 200px; background: rgba(255,255,255,0.1); border-radius: 50%; }
        .hero-date { background: rgba(255,255,255,0.2); padding: 15px 25px; border-radius: 12px; text-align: center; border: 1px solid rgba(255,255,255,0.3); }
        .hero-day { display: block; font-size: 2.5em; font-weight: 800; line-height: 1; }
        .hero-month { font-size: 0.9em; text-transform: uppercase; letter-spacing: 2px; }
        .hero-content { flex: 1; z-index: 1; }
        .hero-content h2 { margin: 10px 0; font-size: 1.8em; }
        .tag-college { background: rgba(255,255,255,0.2); padding: 4px 12px; border-radius: 20px; font-size: 0.8em; display: inline-flex; align-items: center; gap: 5px; }
        .hero-details { display: flex; gap: 15px; color: rgba(255,255,255,0.8); font-size: 0.95em; margin-bottom: 10px; }
        .hero-desc { color: rgba(255,255,255,0.9); font-size: 0.95em; max-width: 600px; }
        .btn-white { background: white; color: #2c3e50; border: none; padding: 12px 25px; border-radius: 30px; font-weight: bold; cursor: pointer; }
        .events-grid-modern { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; }
        .modern-card { background: white; border-radius: 15px; padding: 25px; position: relative; border: 1px solid #eee; display: flex; flex-direction: column; }
        .card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 15px; }
        .mini-date { font-size: 0.8em; font-weight: bold; padding: 5px 10px; border-radius: 8px; letter-spacing: 1px; }
        .card-icon { font-size: 1.5em; opacity: 0.2; }
        .modern-card h3 { margin: 0 0 5px 0; color: #2c3e50; font-size: 1.3em; }
        .sub-text { color: #7f8c8d; font-size: 0.9em; margin-bottom: 20px; flex: 1; }
        .btn-register { width: 100%; padding: 10px; border-radius: 8px; border: none; background: #2c3e50; color: white; cursor: pointer; font-weight: 600; }
        .btn-register.outline { background: transparent; border: 1px solid #2c3e50; color: #2c3e50; }
        .birthday-card { border-bottom: 4px solid #e74c3c; } .birthday-card .mini-date { background: #fdedec; color: #e74c3c; } .birthday-card .card-icon { color: #e74c3c; opacity: 1; background: #fdedec; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 50%; }
        .reunion-card { border-bottom: 4px solid #8e44ad; } .reunion-card .mini-date { background: #f4ecf7; color: #8e44ad; } .reunion-card .card-icon { color: #8e44ad; }
        .workshop-card { border-bottom: 4px solid #f39c12; } .workshop-card .mini-date { background: #fef5e7; color: #f39c12; } .workshop-card .card-icon { color: #f39c12; }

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
          {/* PROFILE IS NOW 2nd */}
          <div className={`menu-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
            <FaUserGraduate /> My Profile
          </div>
          <div className={`menu-item ${activeTab === 'mentors' ? 'active' : ''}`} onClick={() => setActiveTab('mentors')}>
            <FaSearch /> Find Mentors
          </div>
          <div className={`menu-item ${activeTab === 'events' ? 'active' : ''}`} onClick={() => setActiveTab('events')}>
            <FaCalendarAlt /> Events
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
        <div className="header-top">
           <div></div>
           <div className="profile-badge">JD</div>
        </div>

        {activeTab === 'home' && <DashboardHome navigateTab={setActiveTab} />}
        {activeTab === 'mentors' && <FindMentors mentors={mentors} />}
        {activeTab === 'profile' && <StudentProfile />}
        {activeTab === 'events' && <EventsCalendar />}
        {activeTab === 'support' && <ContactSupport />}
      </div>
    </div>
  );
};

export default Student;