import React from 'react';
import '../styles/Profile.css'; // Importamos los estilos
import { FiAward, FiTrash2, FiUploadCloud, FiX, FiCamera } from 'react-icons/fi';

const ProfilePage = () => {
    return (
        <div className="profile-page-container">
            {/* --- CABECERA DEL PERFIL --- */}
            <header className="profile-header">
                <div className="profile-avatar-group">
                    <img src="https://i.pravatar.cc/80?img=1" alt="Dr. Sarah Johnson" className="profile-avatar" />
                    <div className="profile-name-group">
                        <h2>Dr. Sarah Johnson</h2>
                        <p>Cardiologist</p>
                        <span className="license-tag">
                            <FiAward /> License #12345
                        </span>
                    </div>
                </div>
                <button className="save-changes-btn">Save Changes</button>
            </header>

            {/* --- TARJETA 1: INFORMACIÓN PERSONAL --- */}
            <section className="profile-card">
                <h3 className="card-title">Personal Information</h3>
                <div className="info-grid">
                    <div className="info-field">
                        <label>Full Name</label>
                        <div className="info-value">Sarah Johnson</div>
                    </div>
                    <div className="info-field">
                        <label>Email</label>
                        <div className="info-value">sarah.j@medical.com</div>
                    </div>
                    <div className="info-field">
                        <label>Phone</label>
                        <div className="info-value">+1 234 567 8900</div>
                    </div>
                    <div className="info-field">
                        <label>Specialization</label>
                        <div className="info-value">Cardiology</div>
                    </div>
                </div>
            </section>

            {/* --- TARJETA 2: HORARIO DE DISPONIBILIDAD --- */}
            <section className="profile-card">
                <h3 className="card-title">Availability Schedule</h3>
                <div className="availability-row">
                    <span>Monday</span>
                    <input type="text" defaultValue="08:00 AM" />
                    <span>to</span>
                    <input type="text" defaultValue="12:00 PM" />
                    <button className="icon-btn"><FiTrash2 /></button>
                </div>
                <div className="availability-row">
                    <span>Tuesday</span>
                    <input type="text" defaultValue="10:00 AM" />
                    <span>to</span>
                    <input type="text" defaultValue="12:00 PM" />
                    <button className="icon-btn"><FiTrash2 /></button>
                </div>
                <button className="add-hours-btn">+ Add More Hours</button>
            </section>

            {/* --- TARJETA 3: CERTIFICADOS Y DOCUMENTOS --- */}
            <section className="profile-card">
                <h3 className="card-title">Certificates and Documents</h3>
                <div className="dropzone">
                    <FiUploadCloud />
                    <p><span>Drag files</span> or click to upload</p>
                </div>
                <div className="file-list-item">
                    <span className="file-icon">📄</span>
                    <span>Medical_License_1025.pdf</span>
                    <button className="icon-btn"><FiX /></button>
                </div>
            </section>

            {/* --- TARJETA 4: FOTOS DEL CONSULTORIO --- */}
            <section className="profile-card">
                <h3 className="card-title">Office Photos</h3>
                <div className="photo-upload-area">
                    <FiCamera />
                    <p>Upload photos of your office</p>
                </div>
                <div className="photo-grid">
                    <div className="photo-placeholder">Reception Area</div>
                    <div className="photo-placeholder">Consultation Room</div>
                    <div className="photo-placeholder">Equipment</div>
                </div>
            </section>
        </div>
    );
};

export default ProfilePage;