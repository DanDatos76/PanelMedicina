import React, { useState } from 'react';
import '../styles/MedPanel.css'; // Usaremos el mismo archivo CSS, pero con nuevas clases
import {
    FiHome, FiUsers, FiCalendar, FiUser, FiStar, FiShare2,
    FiSearch, FiBell, FiSettings, FiChevronsLeft, FiChevronsRight,
    FiEdit, FiTrash2
} from 'react-icons/fi';

// --- DATOS DE EJEMPLO PARA LAS PÁGINAS ---

const homeData = {
    todaysAppointments: [
        { time: '9:00', name: 'Sarah Johnson' },
        { time: '10:30', name: 'Mike Peters' },
        { time: '11:45', name: 'Emma Wilson' },
    ],
    recentPatients: [
        { name: 'Robert Smith', lastVisit: 'Apr 20, 2025', avatar: 'https://i.pravatar.cc/40?img=5' },
        { name: 'Lucy Brown', lastVisit: 'Apr 18, 2025', avatar: 'https://i.pravatar.cc/40?img=6' },
    ],
    pendingReferrals: [
        { specialty: 'Cardiology', count: 3 },
        { specialty: 'Neurology', count: 1 },
        { specialty: 'Orthopedics', count: 2 },
    ]
};

const scheduleData = [
    { time: '9:00 AM', patient: { name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/40?img=1' }, type: 'Regular Checkup', status: 'Confirmed' },
    { time: '10:30 AM', patient: { name: 'Mike Peters', avatar: 'https://i.pravatar.cc/40?img=2' }, type: 'Follow-up', status: 'Pending' },
    { time: '2:00 PM', patient: { name: 'Emily Davis', avatar: 'https://i.pravatar.cc/40?img=3' }, type: 'Consultation', status: 'Confirmed' }
];

// --- COMPONENTES DE LAYOUT (REUTILIZABLES) ---

const Sidebar = ({ activeView, setActiveView }) => {
    const navItems = [
        { id: 'home', text: 'Home', icon: <FiHome /> },
        { id: 'patients', text: 'Patients', icon: <FiUsers /> },
        { id: 'schedule', text: 'Schedule', icon: <FiCalendar /> },
        { id: 'profile', text: 'Profile', icon: <FiUser /> },
        { id: 'reviews', text: 'Reviews', icon: <FiStar /> },
        { id: 'referrals', text: 'Referrals', icon: <FiShare2 /> },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header"><h1>MedPanel</h1></div>
            <nav className="sidebar-nav">
                <ul>
                    {navItems.map(item => (
                        <li key={item.id} className={activeView === item.id ? 'active' : ''}>
                            <a href="#" onClick={(e) => { e.preventDefault(); setActiveView(item.id); }}>
                                {item.icon} {item.text}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

const Header = () => (
    <header className="main-header">
        <div className="search-bar">
            <FiSearch />
            <input type="text" placeholder="Search patients or appointments..." />
        </div>
        <div className="header-actions">
            <label className="switch">
                <span className="available-text">Available</span>
                <input type="checkbox" />
                <span className="slider round"></span>
            </label>
            <button className="icon-button"><FiBell /></button>
            <button className="icon-button"><FiSettings /></button>
            <div className="user-profile">
                <img src="https://i.pravatar.cc/40?img=4" alt="User Avatar" />
                <span>&#9662;</span>
            </div>
        </div>
    </header>
);


// --- COMPONENTES DE PÁGINA (VISTAS) ---

const HomePage = () => (
    <div className="dashboard-grid">
        <div className="dashboard-card">
            <div className="card-header"><h3>Today's Appointments</h3><span>{homeData.todaysAppointments.length}</span></div>
            <ul className="card-list">
                {homeData.todaysAppointments.map(appt => <li key={appt.time}><span>{appt.time}</span> {appt.name}</li>)}
            </ul>
        </div>
        <div className="dashboard-card">
            <div className="card-header"><h3>Recent Patients</h3></div>
            <ul className="card-list patient-list">
                {homeData.recentPatients.map(p => <li key={p.name}><img src={p.avatar} alt={p.name}/> <div><h4>{p.name}</h4><p>Last visit: {p.lastVisit}</p></div></li>)}
            </ul>
        </div>
        <div className="dashboard-card">
            <div className="card-header"><h3>Pending Referrals</h3></div>
            <ul className="card-list referral-list">
                {homeData.pendingReferrals.map(r => <li key={r.specialty}><span>{r.specialty}</span><span className="count-badge">{r.count}</span></li>)}
            </ul>
        </div>
        <div className="dashboard-card">
            <div className="card-header"><h3>Review Reminders</h3></div>
            <div className="review-card-body">
                <h4>Patient Feedback</h4>
                <p>12 new reviews this week</p>
                <button className="view-all-btn">View All Reviews</button>
            </div>
        </div>
    </div>
);

const SchedulePage = () => (
    <div className="appointments-container">
        {/* Este es el código de la respuesta anterior, ahora como un componente de página */}
        <div className="appointments-header">
            <div className="schedule-title"><h2>Schedule</h2><div className="view-toggle"><button>Calendar</button><button className="active">List</button></div></div>
            <button className="new-appointment-btn">+ New Appointment</button>
        </div>
        <div className="date-controls">
            <div className="date-nav"><button><FiChevronsLeft /></button><h3>April 24, 2025</h3><button><FiChevronsRight /></button></div>
            <div className="time-filters"><button className="today-btn">Today</button><select className="week-select"><option>Week</option></select></div>
        </div>
        <table className="appointments-table">
            <thead><tr><th>Time</th><th>Patient</th><th>Type</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
                {scheduleData.map((appt, index) => (
                    <tr key={index}>
                        <td>{appt.time}</td>
                        <td className="patient-cell"><img src={appt.patient.avatar} alt={appt.patient.name} className="patient-avatar" /> {appt.patient.name}</td>
                        <td>{appt.type}</td>
                        <td><span className={`status-badge status-${appt.status.toLowerCase()}`}>{appt.status}</span></td>
                        <td className="actions-cell"><button className="icon-button"><FiEdit /></button><button className="icon-button"><FiTrash2 /></button></td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);


// --- COMPONENTE PRINCIPAL QUE CONTROLA TODO ---

const MedPanel = () => {
    const [activeView, setActiveView] = useState('home'); // 'home' es la vista por defecto

    const renderView = () => {
        // Añade aquí más 'cases' para otras vistas como 'patients', 'profile', etc.
        switch (activeView) {
            case 'home':
                return <HomePage />;
            case 'schedule':
                return <SchedulePage />;
            case 'patients': // Placeholder
                return <div><h2>Patients Page Coming Soon</h2></div>;
            case 'profile': // Placeholder
                 return <div><h2>Profile Page Coming Soon</h2></div>;
            case 'reviews': // Placeholder
                 return <div><h2>Reviews Page Coming Soon</h2></div>;
            case 'referrals': // Placeholder
                 return <div><h2>Referrals Page Coming Soon</h2></div>;
            default:
                return <HomePage />;
        }
    };

    return (
        <div className="medpanel-layout">
            <Sidebar activeView={activeView} setActiveView={setActiveView} />
            <main className="main-content">
                <Header />
                <div className="main-view-area">
                    {renderView()}
                </div>
            </main>
        </div>
    );
};

export default MedPanel;