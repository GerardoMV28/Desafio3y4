import React from 'react';
import './App.css';

// DESAFÍO 1: Creación y Anidación
import UserProfile from './componentes/UserProfile/UserProfile';

// DESAFÍO 2: Renderizado de Listas
import ListaTecnologias from './componentes/ListaTecnologias/ListaTecnologias';

// DESAFÍO 3: Estado e Interacción
import BotonEstado from './componentes/BotonEstado/BotonEstado';

// DESAFÍO 4: Levantamiento de Estado
import ContadorApp from './componentes/ContadorApp/ContadorApp';

// DESAFÍO 5: Lógica Condicional
import AuthStatus from './componentes/AuthStatus/AuthStatus';

function App() {
  return (
    <div className="App">
      {/* HEADER - Información del estudiante */}
      <header>
        <div className="header-content">
          <div className="header-left">
            <h1>🏆 Desafíos React</h1>
            <h2>Gerardo Manzano Villafaña</h2>
            <p>Implementación de componentes con estado, lifting state up, listas y lógica condicional</p>
          </div>
          <div className="header-right">
            <div className="challenge-badge">5/5 Desafíos Completados</div>
            <div className="student-id">
              <span className="id-label">Matrícula:</span>
              <span className="id-value">2023-12345</span>
            </div>
          </div>
        </div>
        
        {/* Navegación rápida */}
        <nav className="challenge-nav">
          <a href="#desafio1">📋 Desafío 1</a>
          <a href="#desafio2">📊 Desafío 2</a>
          <a href="#desafio3">🎯 Desafío 3</a>
          <a href="#desafio4">🔄 Desafío 4</a>
          <a href="#desafio5">🔐 Desafío 5</a>
        </nav>
      </header>

      <main>
        {/* ========== DESAFÍO 1: Creación y Anidación ========== */}
        <div id="desafio1" className="challenge-section">
          <div className="section-header">
            <span className="challenge-number">Desafío 1</span>
            <h2 className="challenge-title">📋 Creación y Anidación de Componentes</h2>
            <span className="challenge-points">0.4 pts</span>
          </div>
          <div className="section-divider"></div>
          
          <section className="challenge-content">
            <div className="concept-badge">
              <span className="badge">✅ Componente con mayúscula</span>
              <span className="badge">✅ Anidación correcta</span>
            </div>
            <UserProfile />
          </section>
        </div>

        {/* ========== DESAFÍO 2: Renderizado de Listas ========== */}
        <div id="desafio2" className="challenge-section">
          <div className="section-header">
            <span className="challenge-number">Desafío 2</span>
            <h2 className="challenge-title">📊 Renderizado de Listas con map() y keys</h2>
            <span className="challenge-points">0.4 pts</span>
          </div>
          <div className="section-divider"></div>
          
          <section className="challenge-content">
            <div className="concept-badge">
              <span className="badge">✅ map()</span>
              <span className="badge">✅ key única</span>
              <span className="badge">✅ Arreglo de objetos</span>
            </div>
            <ListaTecnologias />
          </section>
        </div>

        {/* ========== DESAFÍO 3: Estado e Interacción ========== */}
        <div id="desafio3" className="challenge-section">
          <div className="section-header">
            <span className="challenge-number">Desafío 3</span>
            <h2 className="challenge-title">🎯 Estado e Interacción con useState</h2>
            <span className="challenge-points">0.4 pts</span>
          </div>
          <div className="section-divider"></div>
          
          <section className="challenge-content">
            <div className="concept-badge">
              <span className="badge">✅ useState</span>
              <span className="badge">✅ Eventos</span>
              <span className="badge">✅ Estado local</span>
            </div>
            <BotonEstado />
          </section>
        </div>

        {/* ========== DESAFÍO 4: Levantamiento de Estado ========== */}
        <div id="desafio4" className="challenge-section">
          <div className="section-header">
            <span className="challenge-number">Desafío 4</span>
            <h2 className="challenge-title">🔄 Levantamiento de Estado (Lifting State Up)</h2>
            <span className="challenge-points">0.4 pts</span>
          </div>
          <div className="section-divider"></div>
          
          <section className="challenge-content">
            <div className="concept-badge">
              <span className="badge">✅ Estado en padre</span>
              <span className="badge">✅ Props</span>
              <span className="badge">✅ Componentes sincronizados</span>
            </div>
            <ContadorApp />
          </section>
        </div>

        {/* ========== DESAFÍO 5: Lógica Condicional ========== */}
        <div id="desafio5" className="challenge-section">
          <div className="section-header">
            <span className="challenge-number">Desafío 5</span>
            <h2 className="challenge-title">🔐 Lógica Condicional con Props Booleanas</h2>
            <span className="challenge-points">0.4 pts</span>
          </div>
          <div className="section-divider"></div>
          
          <section className="challenge-content">
            <div className="concept-badge">
              <span className="badge">✅ Prop booleana</span>
              <span className="badge">✅ Ternario ? :</span>
              <span className="badge">✅ Operador &&</span>
            </div>
            <AuthStatus />
          </section>
        </div>
      </main>

      {/* FOOTER - Resumen */}
      <footer>
        <div className="footer-content">
          <div className="footer-stats">
            <div className="stat">
              <span className="stat-value">5</span>
              <span className="stat-label">Desafíos</span>
            </div>
            <div className="stat">
              <span className="stat-value">2.0</span>
              <span className="stat-label">Puntos</span>
            </div>
            <div className="stat">
              <span className="stat-value">✓</span>
              <span className="stat-label">Completados</span>
            </div>
          </div>
          
          <div className="footer-components">
            <p>Componentes implementados:</p>
            <div className="components-grid">
              <span>UserProfile.jsx</span>
              <span>ListaTecnologias.jsx</span>
              <span>BotonEstado.jsx</span>
              <span>ContadorApp.jsx</span>
              <span>BotonContador.jsx</span>
              <span>AuthStatus.jsx</span>
              <span>LoginButton.jsx</span>
              <span>LogoutButton.jsx</span>
            </div>
          </div>
          
          <p className="footer-note">
            React • useState • Lifting State Up • Renderizado de Listas • Lógica Condicional
          </p>
          <small>© 2024 - Gerardo Manzano Villafaña - Todos los desafíos completados</small>
        </div>
      </footer>
    </div>
  );
}

export default App;