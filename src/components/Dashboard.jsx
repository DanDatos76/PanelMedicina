import React from 'react';
import { FaUser, FaCalendarAlt, FaUserMd, FaStar, FaShareAlt, FaHome } from 'react-icons/fa';
import '../styles/Dashboard.css'


const Dashboard = () => {
  return (
    <main className="dashboard">
      <div className="search-bar">
        <input type="text" placeholder="Search patients or appointments..." />
        <div className="status">
          <span>Available</span>
          <input type="checkbox" />
        </div>
        <img className="avatar" src="https://i.pravatar.cc/40" alt="user" />
      </div>

      <div className="panels">
        <div className="card">
          <h3>Today's Appointments <span>8</span></h3>
          <div className="appt">
            <button onClick={() => console.log('Sarah Johnson')}>9:00 Sarah Johnson</button>
            <button onClick={() => console.log('Mike Peters')}>10:30 Mike Peters</button>
            <button onClick={() => console.log('Emma Wilson')}>11:45 Emma Wilson</button>
          </div>
        </div>

        <div className="card">
          <h3>Recent Patients</h3>
          <p>👨 Robert Smith <br /><small>Last visit: Apr 20, 2025</small></p>
          <p>👩 Lucy Brown <br /><small>Last visit: Apr 19, 2025</small></p>
        </div>

        <div className="card">
          <h3>Pending Referrals</h3>
          <p>Cardiology <span className="badge">3</span></p>
          <p>Neurology <span className="badge">1</span></p>
          <p>Orthopedics <span className="badge">2</span></p>
        </div>

        <div className="card">
          <h3>Review Reminders</h3>
          <p>Patient Feedback <strong>4.8/5</strong></p>
          <small>12 new reviews this week</small>
          <button onClick={() => console.log('View All Reviews')}>View All Reviews</button>
        </div>
      </div>
    </main>
  )
}

export default Dashboard
