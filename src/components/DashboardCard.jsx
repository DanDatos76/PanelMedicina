import React from 'react';
import '../styles/DashboardCard.css'; // Sus propios estilos

/**
 * Un componente reutilizable para mostrar una tarjeta en el dashboard.
 * @param {string} title - El título que se mostrará en la cabecera.
 * @param {React.ReactNode} children - El contenido que irá dentro.
 */
const DashboardCard = ({ title, children }) => {
    return (
        <div className="dashboard-card">
            <div className="dashboard-card__header">
                <h3>{title}</h3>
            </div>
            <div className="dashboard-card__content">
                {children}
            </div>
        </div>
    );
};

export default DashboardCard;