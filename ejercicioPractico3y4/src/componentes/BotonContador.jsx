import React from 'react';

function BotonContador({ contador, incrementarContador, etiqueta, color }) {
  // 3. Configurar componente hijo para usar props
  const estiloBoton = {
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: color,
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    minWidth: '120px',
    transition: 'all 0.3s ease'
  };

  const estiloContador = {
    fontSize: '20px',
    fontWeight: 'bold',
    color: color,
    marginTop: '10px'
  };

  return (
    <div style={{
      textAlign: 'center',
      padding: '20px',
      border: `2px solid ${color}`,
      borderRadius: '10px',
      backgroundColor: '#f9f9f9',
      minWidth: '180px'
    }}>
      <button 
        onClick={incrementarContador}
        style={estiloBoton}
        onMouseEnter={(e) => {
          e.target.style.transform = 'scale(1.05)';
          e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'scale(1)';
          e.target.style.boxShadow = 'none';
        }}
      >
        {etiqueta}
      </button>
      <p style={{ marginTop: '10px' }}>Este botón muestra:</p>
      <div style={estiloContador}>
        {contador}
      </div>
      <p style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
        (Se actualiza con ambos botones)
      </p>
    </div>
  );
}

export default BotonContador;