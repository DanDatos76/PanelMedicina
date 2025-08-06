import React from 'react';
import '../styles/Sidebar.css'; // Estilos dedicados para la barra lateral
// import { FiHome, FiCalendar, FiUser } from 'react-icons/fi'; // Opcional: para iconos

/**
 * @param {string} activeView - Recibe el ID de la vista activa desde App.js
 * @param {function} setActiveView - Recibe la función para cambiar la vista desde App.js
 */
const Sidebar = ({ activeView, setActiveView }) => {
  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'patients', label: 'Patients' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'profile', label: 'Profile' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'referrals', label: 'Referrals' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>MedPanel</h1>
      </div>
      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => (
            // Comprueba si el 'id' de este item es la vista activa para aplicar la clase
            <li key={item.id} className={activeView === item.id ? 'active' : ''}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault(); // Previene que la página se recargue
                  setActiveView(item.id); // Llama a la función de App.js para cambiar la vista
                }}
              >
                {/* Opcional: {item.icon} */}
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;