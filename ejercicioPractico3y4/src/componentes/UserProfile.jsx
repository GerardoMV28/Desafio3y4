import React from 'react';

// COMPONENTE CON MAYÚSCULA ✅
function UserProfile() {
  // Datos personales
  const nombre = "Gerardo Manzano";
  const carrera = "Ingenieria en Desarrollo de Software Multiplataforma";
  const matricula = "2026-12345";
  const semestre = "8vo Semestre";

  return (
    <div className="user-profile">
      <div className="profile-header">
        <div className="profile-avatar">
          <span className="avatar-initials">
            {nombre.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <h1 className="profile-name">{nombre}</h1>
      </div>
      
      <div className="profile-details">
        <div className="detail-item">
          <span className="detail-label">🎓 Carrera:</span>
          <span className="detail-value">{carrera}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Matrícula:</span>
          <span className="detail-value">{matricula}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Semestre:</span>
          <span className="detail-value">{semestre}</span>
        </div>
      </div>
      
      <div className="profile-footer">
        <p>✅ Componente anidado correctamente</p>
        <p className="note">React diferencia componentes (UserProfile) de etiquetas HTML (div, h1)</p>
      </div>
    </div>
  );
}

export default UserProfile;