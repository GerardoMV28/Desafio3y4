import React from 'react';
import BotonEstado from './componentes/BotonEstado';
import ContadorApp from './componentes/ContadorApp'; 
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>Desafíos React</h1>
        <p>Implementación de componentes con estado y lifting state up</p>
        <div className="challenge-badge">2 Desafíos Completados</div>
      </header>
      
      <main>
        <div className="section-divider">
          <span>Desafío 3</span>
        </div>
        
        <section>
          <BotonEstado />
        </section>
        
        <div className="section-divider">
          <span>Desafío 4</span>
        </div>
        
        <section>
          <ContadorApp />
        </section>
      </main>
      

    </div>
  );
}

export default App;