import React from 'react';
import './styles/App.css'; // ¡Importante! Aquí definiremos el layout

import Sidebar from './components/Sidebar';
import HomePage from './components/HomePage'; // Tu dashboard

import Schedule from './components/Schedule';
import PatientsPage from './components/PatientsPage';
import ProfilePage from './components/ProfilePage';
import { useState } from 'react';
import ReviewsPage from './components/ReviewsPage';

function App() {
  // --- 2. El estado que controla qué vista está activa ---
  // Por defecto, mostramos 'home'.
  const [activeView, setActiveView] = useState('home');

  // --- 3. Función que decide qué componente mostrar ---
  //    Esto mantiene el código del return limpio y legible.
  const renderView = () => {
    switch (activeView) {
      case 'home':
        return <HomePage />;
      case 'schedule':
        return <Schedule />;
       case 'patients':
        return <PatientsPage />;
        case 'profile':
        return <ProfilePage />;
        case 'reviews':
        return <ReviewsPage />;
     
      // Puedes añadir más vistas aquí
      // case 'patients':
      //   return <PatientsPage />;
      default:
        // Si algo sale mal, volvemos a la página de inicio.
        return <HomePage />;
    }
  };

  return (
    <div className="app-layout">
      {/* 
        --- 4. Pasamos el estado y la función al Sidebar ---
        activeView: Para que sepa qué resaltar.
        setActiveView: Para que pueda cambiar la vista.
      */}
      <Sidebar activeView={activeView} setActiveView={setActiveView} />

      <main className="main-content">
        {/* --- 5. Aquí se renderiza la vista activa --- */}
        {renderView()}
      </main>
    </div>
  );
}

export default App;