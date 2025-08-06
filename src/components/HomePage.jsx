
import React from 'react';
import DashboardCard from './DashboardCard'; // Importamos nuestro componente de tarjeta
import '../styles/HomePage.css'; // Importamos los estilos específicos de la página

// --- Datos de Ejemplo (separados para mayor claridad) ---
const appointments = [
    { time: '9:00', name: 'Sarah Johnson' },
    { time: '10:30', name: 'Mike Peters' },
    { time: '11:45', name: 'Emma Wilson' },
];

const recentPatients = [
    { name: 'Robert Smith', visit: 'Last visit: Apr 20, 2025', avatar: 'https://i.pravatar.cc/40?img=5' },
    { name: 'Lucy Brown', visit: 'Last visit: Apr 18, 2025', avatar: 'https://i.pravatar.cc/40?img=6' },
];

const pendingReferrals = [
    { specialty: 'Cardiology', count: 3 },
    { specialty: 'Neurology', count: 1 },
    { specialty: 'Orthopedics', count: 2 },
];

// --- Componente de la Página ---
const HomePage = () => {
    return (
        <div className="home-page-grid">
            
            <DashboardCard title="Today's Appointments">
                <ul className="list">
                    {appointments.map(appt => (
                        <li key={appt.time}>
                            <span className="time-tag">{appt.time}</span>
                            <span>{appt.name}</span>
                        </li>
                    ))}
                </ul>
            </DashboardCard>

            <DashboardCard title="Recent Patients">
                <ul className="list patient-list">
                    {recentPatients.map(patient => (
                        <li key={patient.name}>
                            <img src={patient.avatar} alt={patient.name} className="avatar" />
                            <div>
                                <h4>{patient.name}</h4>
                                <p>{patient.visit}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </DashboardCard>

            <DashboardCard title="Pending Referrals">
                <ul className="list">
                    {pendingReferrals.map(ref => (
                        <li key={ref.specialty} className="list-item-space-between">
                            <span>{ref.specialty}</span>
                            <span className="count-badge">{ref.count}</span>
                        </li>
                    ))}
                </ul>
            </DashboardCard>

            <DashboardCard title="Review Reminders">
                <div className="review-content">
                    <h4>Patient Feedback</h4>
                    <p>12 new reviews this week</p>
                    <button className="review-button">View All Reviews</button>
                </div>
            </DashboardCard>

        </div>
    );
};

export default HomePage;