import React, { useState } from 'react';
import BotonContador from './BotonContador';

function ContadorApp() {
  // 1. Estado movido al componente padre
  const [contador, setContador] = useState(0);

  const incrementarContador = () => {
    setContador(contador + 1);
  };

  const reiniciarContador = () => {
    setContador(0);
  };

  return (
    <div style={{
      padding: '20px',
      border: '2px solid #2196F3',
      borderRadius: '10px',
      margin: '20px 0'
    }}>
      <h3>Desafío 4: Contadores Sincronizados</h3>
      
      <div style={{
        backgroundColor: '#f0f8ff',
        padding: '15px',
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <p style={{ fontSize: '18px' }}>
          <strong>Contador Global:</strong> 
          <span style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#2196F3',
            marginLeft: '10px'
          }}>
            {contador}
          </span>
        </p>
      </div>
      
      <div style={{ 
        display: 'flex', 
        gap: '30px', 
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        {/* 2. Pasar estado y función a través de props */}
        <BotonContador 
          contador={contador} 
          incrementarContador={incrementarContador}
          etiqueta="Botón 1"
          color="#FF5722"
        />
        
        <BotonContador 
          contador={contador} 
          incrementarContador={incrementarContador}
          etiqueta="Botón 2"
          color="#9C27B0"
        />
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <button 
          onClick={reiniciarContador}
          style={{
            padding: '8px 16px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Reiniciar Contador
        </button>
      </div>
    </div>
  );
}

export default ContadorApp;