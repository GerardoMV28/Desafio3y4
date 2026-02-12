import React from 'react';

// Arreglo de objetos con id y nombre
const tecnologias = [
  { id: 1, nombre: 'React.js', categoria: 'Frontend', experiencia: 'Avanzado', icon: '⚛️' },
  { id: 2, nombre: 'Node.js', categoria: 'Backend', experiencia: 'Intermedio', icon: '🟢' },
  { id: 3, nombre: 'Python', categoria: 'Backend', experiencia: 'Intermedio', icon: '🐍' },
  { id: 4, nombre: 'TypeScript', categoria: 'Lenguaje', experiencia: 'Básico', icon: '🔷' },
  { id: 5, nombre: 'Docker', categoria: 'DevOps', experiencia: 'Básico', icon: '🐳' },
  { id: 6, nombre: 'PostgreSQL', categoria: 'Base de Datos', experiencia: 'Intermedio', icon: '🐘' },
  { id: 7, nombre: 'Tailwind CSS', categoria: 'Estilos', experiencia: 'Avanzado', icon: '🎨' },
  { id: 8, nombre: 'Git', categoria: 'Control de Versiones', experiencia: 'Avanzado', icon: '📦' }
];

function ListaTecnologias() {
  return (
    <div className="tecnologias-container">
      <h2 className="tecnologias-title">🛠️ Tecnologías que domino</h2>
      <p className="tecnologias-subtitle">
        Lista renderizada con <code>map()</code> y <code>key</code> única
      </p>
      
      <div className="stats">
        <span className="stats-badge">
          📊 Total: {tecnologias.length} tecnologías
        </span>
      </div>
      
      {/* RENDERIZADO DE LISTA CON MAP() */}
      <ul className="tecnologias-list">
        {tecnologias.map((tech) => (
          // KEY ÚNICA (ID) - React la necesita para tracking
          <li key={tech.id} className="tecnologia-item">
            <div className="tecnologia-icon">{tech.icon}</div>
            <div className="tecnologia-info">
              <span className="tecnologia-nombre">{tech.nombre}</span>
              <span className="tecnologia-categoria">{tech.categoria}</span>
              <span className={`tecnologia-experiencia ${tech.experiencia.toLowerCase()}`}>
                {tech.experiencia}
              </span>
            </div>
          </li>
        ))}
      </ul>
      
      <div className="codigo-ejemplo">
        <h4>📝 Código de renderizado:</h4>
        <pre>
{`{tecnologias.map((tech) => (
  <li key={tech.id}>   {/* KEY ÚNICA ✅ */}
    {tech.nombre}
  </li>
))}`}
        </pre>
        <p className="note">
          ⚠️ <strong>Importante:</strong> La prop <code>key</code> debe ser única entre hermanos.
          Aquí usamos el <code>id</code> de cada objeto.
        </p>
      </div>
    </div>
  );
}

export default ListaTecnologias;