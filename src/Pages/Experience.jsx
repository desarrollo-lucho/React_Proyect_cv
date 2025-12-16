import React from 'react';
import './Experience.css'; // Dejamos lista la conexión a los estilos

export default function Experience() {
  return (
    <div className="experience-wrapper">
      
      <div className="experience-content">
        <h1 className="page-title">Expereincia Laboral</h1>

        <div className="timeline-container">
          
          {/* TRABAJO 1 (El más reciente) */}
          <div className="job-card">
            <div className="job-header">
              <div className="job-role">
                <h3>Auxiliar en TI</h3>
                <span className="company">Hyundai Electronics</span>
              </div>
              <span className="job-date">Marzo 2022 - Diciembre 2023</span>
            </div>
            <p className="job-description">
              Mantenimiento y Reparación de equipos de Computo.
              Administrador EMS (Antivirus)
             Administrador de Firewall
              Administrador de Directorio Activo
              Instalación de Infraestructura TI
              Instalación de Sistemas Operativos
              Backup Local.
              Administrar Accesos por VPN
              Vigilancia del Cumplimiento de las políticas de Seguridad
            </p>
            <div className="job-tags">
              <span>Fortinet</span>
              <span>Directorio Activo</span>
              <span>VPN</span>
            </div>
          </div>

          {/* TRABAJO 2 */}
          <div className="job-card">
            <div className="job-header">
              <div className="job-role">
                <h3>Asistencia y Venta de Productos de T.I a Empresas </h3>
                <span className="company">Mi Empresa Kufer</span>
              </div>
              <span className="job-date">Enero 2024 - Actualmente</span>
            </div>
            <p className="job-description">
             Comercialización de soluciones en Tecnologías de la Información: servidores, 
             puntos de acceso, switches, routers y cableado. Complementamos nuestra oferta con soporte técnico confiable, disponible en sitio o de forma remota, garantizando continuidad operativa para las empresas.

            </p>
            <div className="job-tags">
              <span>Syscom</span>
              <span>TP Link</span>
              <span>Panduit</span>
            </div>
          </div>

        </div>

        {/* SECCIÓN EDUCACIÓN (Opcional pero recomendada) */}
        <h2 className="section-subtitle">Educación</h2>
        <div className="education-grid">
          <div className="education-card">
            <h3>Técnico en Sistemas</h3>
            <span className="institution">SENA</span>
            <span className="edu-date">2021 - 2022</span>
          </div>
          {/* Puedes agregar más cuadros de educación aquí si tienes cursos */}
        </div>

      </div>
    </div>
  );
}