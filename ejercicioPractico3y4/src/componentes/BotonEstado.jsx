import React, { useState } from 'react';

function BotonEstado() {
  // 1. Declarar variable de estado con useState
  const [textoBoton, setTextoBoton] = useState('Haz clic aquí');

  // 2. Función controladora de eventos
  const manejarClic = () => {
    setTextoBoton('¡Botón presionado!');
  };

  return (
    <div style={{
      padding: '20px',
      border: '2px solid #4CAF50',
      borderRadius: '10px',
      margin: '20px 0'
    }}>
      <h3>Desafío 3: Botón con Estado</h3>
      {/* 3. Pasar función al onClick sin paréntesis */}
      <button 
        onClick={manejarClic}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        {textoBoton}
      </button>
      <p>Estado actual: <strong>"{textoBoton}"</strong></p>
    </div>
  );
}

export default BotonEstado;