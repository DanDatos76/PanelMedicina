import React from 'react';
import '../styles/PatientsPage.css'; // Importamos los estilos para esta página
import { FiEye, FiEdit2, FiTrash2 } from 'react-icons/fi';

// --- Datos de ejemplo para la lista de pacientes ---
const patientsData = [
    { id: '#12345', name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/40?img=1', email: 'sarah.j@email.com', phone: '+1 234 567 000', lastVisit: 'Apr 15, 2025', nextAppointment: 'Apr 24, 2025' },
    { id: '#12346', name: 'Mike Peters', avatar: 'https://i.pravatar.cc/40?img=2', email: 'mike.p@email.com', phone: '+1 234 567 001', lastVisit: 'Apr 10, 2025', nextAppointment: 'Apr 25, 2025' },
    { id: '#12347', name: 'Emily Davis', avatar: 'https://i.pravatar.cc/40?img=3', email: 'emily.d@email.com', phone: '+1 234 567 002', lastVisit: 'Apr 05, 2025', nextAppointment: 'Apr 14, 2025' },
    { id: '#12348', name: 'John Smith', avatar: 'https://i.pravatar.cc/40?img=4', email: 'john.s@email.com', phone: '+1 234 567 003', lastVisit: 'Apr 01, 2025', nextAppointment: 'Apr 10, 2025' },
    { id: '#12349', name: 'Jane Brown', avatar: 'https://i.pravatar.cc/40?img=5', email: 'jane.b@email.com', phone: '+1 234 567 004', lastVisit: 'Apr 20, 2025', nextAppointment: 'Apr 29, 2025' },
    { id: '#12350', name: 'David Wilson', avatar: 'https://i.pravatar.cc/40?img=6', email: 'david.w@email.com', phone: '+1 234 567 005', lastVisit: 'Apr 12, 2025', nextAppointment: 'Apr 21, 2025' },
    { id: '#12351', name: 'Anna Johnson', avatar: 'https://i.pravatar.cc/40?img=7', email: 'anna.j@email.com', phone: '+1 234 567 006', lastVisit: 'Apr 08, 2025', nextAppointment: 'Apr 17, 2025' },
    { id: '#12352', name: 'Michael Brown', avatar: 'https://i.pravatar.cc/40?img=8', email: 'michael.b@email.com', phone: '+1 234 567 007', lastVisit: 'Apr 03, 2025', nextAppointment: 'Apr 12, 2025' },
    { id: '#12353', name: 'Emily Davis', avatar: 'https://i.pravatar.cc/40?img=9', email: 'emily.d2@email.com', phone: '+1 234 567 008', lastVisit: 'Apr 25, 2025', nextAppointment: 'Apr 30, 2025' },
    { id: '#12354', name: 'John Smith', avatar: 'https://i.pravatar.cc/40?img=10', email: 'john.s2@email.com', phone: '+1 234 567 009', lastVisit: 'Apr 18, 2025', nextAppointment: 'May 08, 2025' },
];


const PatientsPage = () => {
    return (
        <div className="patients-container">
            {/* --- Cabecera y botón de añadir --- */}
            <div className="patients-header">
                <h2>Patients List</h2>
                <button className="add-patient-btn">+ Add Patient</button>
            </div>

            {/* --- Filtro de ordenación --- */}
            <div className="filter-controls">
                <select className="sort-by-select">
                    <option>Sort by</option>
                    <option>Name</option>
                    <option>Last Visit</option>
                </select>
            </div>

            {/* --- Tabla de Pacientes --- */}
            <table className="patients-table">
                <thead>
                    <tr>
                        <th>Patient</th>
                        <th>Contact</th>
                        <th>Last Visit</th>
                        <th>Next Appointment</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {patientsData.map((patient) => (
                        <tr key={patient.id}>
                            <td>
                                <div className="patient-info">
                                    <img src={patient.avatar} alt={patient.name} className="patient-avatar" />
                                    <div>
                                        <div className="patient-name">{patient.name}</div>
                                        <div className="patient-id">ID: {patient.id}</div>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div className="contact-info">
                                    <div className="contact-email">{patient.email}</div>
                                    <div className="contact-phone">{patient.phone}</div>
                                </div>
                            </td>
                            <td>{patient.lastVisit}</td>
                            <td>{patient.nextAppointment}</td>
                            <td>
                                <div className="action-buttons">
                                    <button className="icon-btn"><FiEye /></button>
                                    <button className="icon-btn"><FiEdit2 /></button>
                                    <button className="icon-btn"><FiTrash2 /></button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* --- Pie de página y Paginación --- */}
            <div className="pagination-footer">
                <div className="entries-info">
                    Showing 1 to 10 of 50 entries
                </div>
                <div className="pagination-controls">
                    <button>Previous</button>
                    <button className="active">1</button>
                    <button>2</button>
                    <button>3</button>
                    <button>Next</button>
                </div>
            </div>
        </div>
    );
};

export default PatientsPage;