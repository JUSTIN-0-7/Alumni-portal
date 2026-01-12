import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { 
  FaHome, FaUserShield, FaUsers, FaUserGraduate, FaBriefcase, 
  FaSignOutAlt, FaSearch, FaTrash, FaEdit,
  FaExclamationTriangle, FaUniversity, FaHistory, FaCalendarAlt, 
  FaPlus, FaEnvelope, FaUser, FaHeadset 
} from 'react-icons/fa';

// Register ChartJS components
ChartJS.register(ArcElement, Tooltip, Legend);

// --- 1. ADMIN HOME (Updated: Removed Verification Table) ---
const AdminHome = ({ stats }) => {
  
  // Calculate breakdown for Alumni (Mock percentages)
  const alu = stats.totalAlumni;
  const alumniData = [
    Math.round(alu * 0.40), // Post-2010
    Math.round(alu * 0.25), // 2000-2010
    Math.round(alu * 0.15), // 1990-2000
    Math.round(alu * 0.10), // 1980-1990
    Math.round(alu * 0.10)  // Pre-1980
  ];

  const chartData = {
    labels: [
      'Alumni (Post-2010)', 
      'Alumni (2000-2010)', 
      'Alumni (1990-2000)', 
      'Alumni (1980-1990)', 
      'Alumni (Pre-1980)', 
      'Students', 
      'Pending'
    ],
    datasets: [
      {
        data: [...alumniData, stats.totalStudents, stats.pending],
        backgroundColor: [
          '#2c3e50', // Alumni: Dark Blue
          '#3498db', // Alumni: Blue
          '#9b59b6', // Alumni: Purple
          '#e67e22', // Alumni: Orange
          '#e74c3c', // Alumni: Red
          '#2ecc71', // Students: Green
          '#f1c40f', // Pending: Yellow
        ],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="animate-fade-in full-width-container">
      {/* 4 Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card card-blue">
          <h2>{stats.totalAlumni}</h2>
          <p>Total Alumni Records</p>
          <div className="card-icon-bg"><FaUserGraduate /></div>
        </div>
        <div className="stat-card card-yellow">
          <h2>{stats.pending}</h2>
          <p>Pending Reviews</p>
          <div className="card-icon-bg"><FaExclamationTriangle /></div>
        </div>
        <div className="stat-card card-green">
          <h2>{stats.totalStudents}</h2>
          <p>Active Students</p>
          <div className="card-icon-bg"><FaUsers /></div>
        </div>
        <div className="stat-card card-red">
          <h2>1940s</h2>
          <p>Oldest Record (A. Uma...)</p>
          <div className="card-icon-bg"><FaHistory /></div>
        </div>
      </div>

      {/* Main Chart Section (Full Width Now) */}
      <div className="content-card chart-card">
        <div className="card-header">Overall Database Distribution</div>
        <div className="chart-wrapper">
          <Doughnut 
            data={chartData} 
            options={{ 
              maintainAspectRatio: false, 
              plugins: { 
                legend: { position: 'bottom', labels: { usePointStyle: true, padding: 25, font: {size: 12} } } 
              } 
            }} 
          />
        </div>
      </div>
    </div>
  );
};

// --- 2. MANAGE EVENTS ---
const ManageEvents = () => {
  const [events, setEvents] = useState([
    { id: 1, title: "Convocation 2025", date: "15 Mar 2025", type: "College Function", location: "Main Audi" },
    { id: 2, title: "Alumni Annual Meet", date: "10 Apr 2025", type: "Reunion", location: "Grounds" },
    { id: 3, title: "AI Guest Lecture", date: "Tomorrow", type: "Workshop", location: "Hall A" },
  ]);

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this event?")) {
      setEvents(events.filter(e => e.id !== id));
    }
  };

  return (
    <div className="animate-fade-in full-width-container">
      <div className="content-card">
        <div className="card-header" style={{display:'flex', justifyContent:'space-between', alignItems: 'center'}}>
          <span>Manage Events</span>
          <button className="btn-create"><FaPlus /> Create New Event</button>
        </div>
        
        <table className="admin-table">
          <thead>
            <tr>
              <th>Event Title</th>
              <th>Date</th>
              <th>Type</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map(ev => (
              <tr key={ev.id}>
                <td><strong>{ev.title}</strong></td>
                <td>{ev.date}</td>
                <td><span className="badge-gray">{ev.type}</span></td>
                <td>{ev.location}</td>
                <td className="actions">
                  <button className="btn-icon btn-edit"><FaEdit /></button>
                  <button className="btn-icon btn-reject" onClick={() => handleDelete(ev.id)}><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- 3. USER DATABASE ---
const UserDatabase = ({ users }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("All");

  const filtered = users.filter(u => 
    (filterRole === "All" || u.role === filterRole) &&
    (u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.id_no.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="animate-fade-in full-width-container">
      <div className="content-card">
        <div className="card-header">User Database</div>
        
        <div className="filter-bar">
          <div className="filter-item grow">
            <div className="input-icon-wrapper">
              <FaSearch className="input-icon" />
              <input type="text" placeholder="Search by Name or ID..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>
          <div className="filter-item">
            <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)}>
              <option value="All">All Roles</option>
              <option value="Alumni">Alumni</option>
              <option value="Student">Student</option>
            </select>
          </div>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>ID / Reg.No</th>
              <th>Name</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(user => (
              <tr key={user.id}>
                <td>{user.id_no}</td>
                <td>
                  <div className="user-cell">
                    <div className="avatar-small">{user.name.charAt(0)}</div>
                    {user.name}
                  </div>
                </td>
                <td><span className={`role-badge ${user.role.toLowerCase()}`}>{user.role}</span></td>
                <td>{user.dept}</td>
                <td><span className="status-active">Active</span></td>
                <td>
                  <button className="btn-delete"><FaTrash /> Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- 4. SUPPORT TICKETS ---
const SupportTickets = ({ tickets }) => (
  <div className="animate-fade-in full-width-container">
    <div className="content-card">
      <div className="card-header">Support Tickets <span className="badge">{tickets.length}</span></div>
      
      <div className="tickets-grid">
        {tickets.map(ticket => (
          <div key={ticket.id} className="ticket-card">
            <div className="ticket-header">
              <span className="ticket-id">#{ticket.id}</span>
              <span className={`ticket-priority ${ticket.priority}`}>{ticket.priority}</span>
            </div>
            <h4>{ticket.issue}</h4>
            <p className="ticket-desc">"{ticket.desc}"</p>
            <div className="ticket-meta">
              <span><FaUser /> {ticket.user}</span>
              <span><FaEnvelope /> {ticket.email}</span>
            </div>
            <div className="ticket-actions">
              <button className="btn-outline small">Reply</button>
              <button className="btn-primary small">Resolve</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// --- MAIN ADMIN COMPONENT ---
const Admin = () => {
  const [activeTab, setActiveTab] = useState('home');
  const navigate = useNavigate();

  // --- MOCK DATA ---
  const stats = { totalAlumni: 15337, totalStudents: 3400, pending: 5, tickets: 3 };

  const [users] = useState([
    { id: 1, name: 'Sarah Smith', id_no: 'ALU-2018-001', role: 'Alumni', dept: 'Computer Science' },
    { id: 2, name: 'John Doe', id_no: '21UCS101', role: 'Student', dept: 'Computer Science' },
    { id: 3, name: 'Mike Ross', id_no: 'ALU-2015-045', role: 'Alumni', dept: 'Commerce' },
  ]);

  const [tickets] = useState([
    { id: 101, user: 'John Doe', email: 'john@college.edu', issue: 'Wrong Batch Year', desc: 'My batch is showing 2022 instead of 2023.', priority: 'High' },
    { id: 102, user: 'Priya K', email: 'priya@gmail.com', issue: 'Login Issue', desc: 'Cannot access the alumni events page.', priority: 'Medium' },
  ]);

  const handleLogout = () => navigate('/');

  return (
    <div className="layout-container">
      {/* CSS STYLES */}
      <style>{`
        :root { --primary: #2c3e50; --bg: #f4f6f9; --white: #ffffff; --green: #2ecc71; --red: #e74c3c; --blue: #3498db; --yellow: #f1c40f; }
        .layout-container { display: flex; min-height: 100vh; background: var(--bg); font-family: 'Segoe UI', sans-serif; }
        
        /* Sidebar */
        .sidebar { width: 250px; background: var(--primary); color: #ecf0f1; display: flex; flex-direction: column; position: fixed; height: 100%; z-index: 100; }
        .logo-area { padding: 20px; font-size: 1.4em; font-weight: bold; border-bottom: 1px solid #34495e; display: flex; align-items: center; gap: 10px; }
        .menu { padding: 20px 0; flex: 1; }
        .menu-item { padding: 15px 25px; cursor: pointer; display: flex; align-items: center; gap: 15px; color: #bdc3c7; transition: 0.2s; font-size: 0.95em; }
        .menu-item:hover, .menu-item.active { background: rgba(255,255,255,0.1); color: white; border-left: 4px solid var(--yellow); }
        .badge-count { background: var(--red); font-size: 0.7em; padding: 2px 6px; border-radius: 10px; margin-left: auto; }

        /* Main Content */
        .main-content { flex: 1; margin-left: 250px; padding: 30px; }
        .full-width-container { width: 100%; }

        /* Stats Grid */
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 30px; }
        .stat-card { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); border-left: 5px solid transparent; position: relative; overflow: hidden; }
        .stat-card h2 { margin: 0; font-size: 1.8em; color: var(--primary); }
        .stat-card p { margin: 5px 0 0; color: #7f8c8d; font-size: 0.9em; }
        .card-icon-bg { position: absolute; right: 20px; top: 20px; font-size: 2.5em; opacity: 0.15; color: var(--primary); }
        
        /* Card Colors */
        .card-blue { border-left-color: var(--blue); } .card-blue .card-icon-bg { color: var(--blue); }
        .card-yellow { border-left-color: var(--yellow); } .card-yellow .card-icon-bg { color: var(--yellow); }
        .card-green { border-left-color: var(--green); } .card-green .card-icon-bg { color: var(--green); }
        .card-red { border-left-color: var(--red); } .card-red .card-icon-bg { color: var(--red); }

        /* Content Cards */
        .content-card { background: white; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); padding: 25px; height: 100%; margin-bottom: 20px; }
        .card-header { font-size: 1.1em; font-weight: bold; color: var(--primary); margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #eee; }

        /* Table */
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th { text-align: left; font-size: 0.8em; color: #999; text-transform: uppercase; padding: 10px; border-bottom: 2px solid #eee; }
        .admin-table td { padding: 15px 10px; border-bottom: 1px solid #eee; font-size: 0.9em; color: #333; font-weight: 500; }
        .admin-table tr:last-child td { border-bottom: none; }
        
        /* Buttons */
        .actions { display: flex; gap: 10px; }
        .btn-icon { width: 30px; height: 30px; border-radius: 4px; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.2s; }
        .btn-edit { background: #eaf2f8; color: var(--blue); } .btn-edit:hover { background: var(--blue); color: white; }
        .btn-create { background: var(--primary); color: white; border: none; padding: 8px 15px; border-radius: 4px; font-weight: bold; cursor: pointer; display: flex; align-items: center; gap: 5px; }
        .btn-delete { background: #fdedec; color: var(--red); border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 0.85em; display: flex; align-items: center; gap: 5px; }
        .btn-delete:hover { background: var(--red); color: white; }
        .btn-reject { background: #fdedec; color: var(--red); } .btn-reject:hover { background: var(--red); color: white; }

        .badge { background: #eee; padding: 3px 8px; border-radius: 10px; font-size: 0.8em; color: #555; }
        .badge-gray { background: #eee; color: #555; padding: 2px 8px; border-radius: 12px; font-size: 0.8em; }
        
        /* Chart Area */
        .chart-wrapper { height: 400px; display: flex; justify-content: center; }

        /* Support Tickets */
        .tickets-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
        .ticket-card { border: 1px solid #eee; padding: 20px; border-radius: 8px; background: #fff; box-shadow: 0 2px 5px rgba(0,0,0,0.02); }
        .ticket-header { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.9em; }
        .ticket-id { color: #999; }
        .ticket-priority.High { color: var(--red); background: #fdedec; padding: 2px 8px; border-radius: 4px; font-weight: bold; font-size: 0.8em; }
        .ticket-priority.Medium { color: #f39c12; background: #fef9e7; padding: 2px 8px; border-radius: 4px; font-weight: bold; font-size: 0.8em; }
        .ticket-desc { color: #666; font-style: italic; background: #f9f9f9; padding: 10px; border-radius: 5px; margin: 10px 0; font-size: 0.9em; }
        .ticket-meta { font-size: 0.85em; color: #7f8c8d; display: flex; flex-direction: column; gap: 5px; margin-bottom: 15px; }
        .ticket-meta span { display: flex; align-items: center; gap: 8px; }
        .ticket-actions { display: flex; gap: 10px; }
        .btn-primary.small { padding: 6px 12px; font-size: 0.85em; width: auto; margin: 0; background: var(--primary); color: white; border: none; border-radius: 4px; cursor: pointer;}
        .btn-outline.small { padding: 6px 12px; font-size: 0.85em; border: 1px solid #ccc; background: transparent; cursor: pointer; border-radius: 4px; }

        .empty-state { text-align: center; padding: 40px; color: #999; }

        /* User DB */
        .filter-bar { display: flex; gap: 15px; margin-bottom: 20px; }
        .filter-item.grow { flex: 1; }
        .input-icon-wrapper { position: relative; }
        .input-icon { position: absolute; left: 12px; top: 12px; color: #999; }
        input, select { width: 100%; padding: 10px 10px 10px 35px; border: 1px solid #ddd; border-radius: 6px; font-size: 1em; background: white; }
        select { padding-left: 10px; }
        .user-cell { display: flex; align-items: center; gap: 10px; font-weight: 600; }
        .avatar-small { width: 30px; height: 30px; background: #eef2f7; color: var(--accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.8em; }
        .role-badge { padding: 4px 10px; border-radius: 12px; font-size: 0.8em; font-weight: bold; }
        .role-badge.alumni { background: #e8f6f3; color: #16a085; } .role-badge.student { background: #eef2f7; color: var(--blue); }
        .status-active { color: var(--green); font-weight: bold; font-size: 0.9em; }

        @media (max-width: 1200px) {
           .stats-grid { grid-template-columns: 1fr 1fr; }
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
          {/* Verification Tab Removed */}
          <div className={`menu-item ${activeTab === 'events' ? 'active' : ''}`} onClick={() => setActiveTab('events')}>
            <FaCalendarAlt /> Manage Events
          </div>
          <div className={`menu-item ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
            <FaUsers /> User Database
          </div>
          <div className={`menu-item ${activeTab === 'support' ? 'active' : ''}`} onClick={() => setActiveTab('support')}>
            <FaHeadset /> Support Tickets
            {tickets.length > 0 && <span className="badge-count">{tickets.length}</span>}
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
           <div className="admin-badge">
             <FaUserShield /> Super Admin
           </div>
        </div>

        {activeTab === 'home' && <AdminHome stats={stats} />}
        {activeTab === 'events' && <ManageEvents />}
        {activeTab === 'users' && <UserDatabase users={users} />}
        {activeTab === 'support' && <SupportTickets tickets={tickets} />}
      </div>
    </div>
  );
};

export default Admin;