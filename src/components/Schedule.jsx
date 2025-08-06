import React from 'react';
import '../styles/Schedule.css'; // Importamos los estilos dedicados
import { FiChevronLeft, FiChevronRight, FiEdit, FiTrash2 } from 'react-icons/fi';

// --- Datos de ejemplo para poblar la tabla ---
const appointmentsData = [
    {
        time: '9:00 AM',
        patient: { name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/40?img=1' },
        type: 'Regular Checkup',
        status: 'Confirmed'
    },
    {
        time: '10:30 AM',
        patient: { name: 'Mike Peters', avatar: 'https://i.pravatar.cc/40?img=2' },
        type: 'Follow-up',
        status: 'Pending'
    },
    {
        time: '2:00 PM',
        patient: { name: 'Emily Davis', avatar: 'https://i.pravatar.cc/40?img=3' },
        type: 'Consultation',
        status: 'Confirmed'
    }
];

const SchedulePage = () => {
    return (
        <div className="schedule-container">
            {/* --- Cabecera: Título y Botón de Nueva Cita --- */}
            <div className="schedule-header">
                <div className="schedule-title-group">
                    <h2>Schedule</h2>
                    <div className="view-toggle">
                        <button className="toggle-btn">Calendar</button>
                        <button className="toggle-btn active">List</button>
                    </div>
                </div>
                <button className="new-appointment-btn">+ New Appointment</button>
            </div>

            {/* --- Controles de Fecha y Filtros --- */}
            <div className="date-controls">
                <div className="date-nav">
                    <button className="date-arrow"><FiChevronLeft /></button>
                    <h3>April 24, 2025</h3>
                    <button className="date-arrow"><FiChevronRight /></button>
                </div>
                <div className="time-filters">
                    <button className="today-btn">Today</button>
                    <select className="week-select">
                        <option>Week</option>
                        <option>Month</option>
                    </select>
                </div>
            </div>

            {/* --- Tabla de Citas --- */}
            <table className="appointments-table">
                <thead>
                    <tr>
                        <th>Time</th>
                        <th>Patient</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {appointmentsData.map((appt, index) => (
                        <tr key={index}>
                            <td>{appt.time}</td>
                            <td className="patient-cell">
                                <img src={appt.patient.avatar} alt={appt.patient.name} className="patient-avatar" />
                                <span>{appt.patient.name}</span>
                            </td>
                            <td>{appt.type}</td>
                            <td>
                                {/* La clase del badge cambia según el estado */}
                                <span className={`status-badge status-${appt.status.toLowerCase()}`}>
                                    {appt.status}
                                </span>
                            </td>
                            <td className="actions-cell">
                                <button className="icon-action-btn"><FiEdit /></button>
                                <button className="icon-action-btn"><FiTrash2 /></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default SchedulePage;