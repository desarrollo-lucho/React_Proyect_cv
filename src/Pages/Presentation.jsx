import React from 'react';
// Asegúrate de que la importación del CSS siga ahí
import './Presentacion.css';
import fotoPerfil from "./img/Logo.png";

export default function Presentacion() {
  return (
    <div className="presentacion-wrapper">
      
      {/* 1. El Banner Superior de Color (Hero) */}
      <div className="hero-banner"></div>

      {/* 2. La Tarjeta Principal de Contenido (se superpondrá al banner) */}
      <div className="profile-card-container">

        {/* Parte Superior de la Tarjeta: Foto y Datos Básicos */}
        <header className="profile-header-section">
          <div className="profile-image-wrapper">
            {/* IMAGEN PLACEHOLDER: Cambiaremos esto por tu foto real luego */}
            <img 
                src={fotoPerfil} 
                alt="Foto de Perfil de Vemseb" 
                className="profile-img" 
            />
          </div>

          <div className="profile-info-header">
            <h1>Luis Antonio</h1>
            <h2>Desarrollador junior</h2>
            {/* Pequeña info de contacto rápido tipo la imagen 1 */}
            <div className="quick-contact">
              <span>Bogotá D.C, Colombia</span> | <span>hola@somoskufer.com</span>
            </div>
          </div>
        </header>

        <hr className="divider" />

        {/* Parte Inferior de la Tarjeta: Sobre Mí y Detalles */}
        <div className="profile-body-section">
          <section className="sobre-mi">
            <h3>Habilidades</h3>
            <p>
           Desarrollador apasionado por las tecnologías de la información, con experiencia en infraestructura y un firme compromiso con la mejora continua y la excelencia técnica.

            </p>
            <p>
              Mi trayectoria ha estado centrada en la infraestructura tecnológica, donde he aportado soluciones efectivas y adquirido amplia experiencia.
            </p>
          </section>

          {/* Una vista rápida de skills como "píldoras" */}
          <section className="skills-preview">
            <h3>Tecnologías Utilizadas</h3>
            <div className="skills-badges">
              <span>Github</span>
              <span>React</span>
              <span>CSS3</span>
              <span>Firewall Fortinet</span>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}