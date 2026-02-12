import React, { useState } from 'react';
import LoginButton from '../LoginButton/LoginButton';
import LogoutButton from '../LogoutButton/LogoutButton';

function AuthStatus() {
  // Estado local para probar la lógica condicional
  const [estaLogueado, setEstaLogueado] = useState(false);
  const [usuario, setUsuario] = useState('');

  const handleLogin = () => {
    setEstaLogueado(true);
    setUsuario('Gerardo Barron');
  };

  const handleLogout = () => {
    setEstaLogueado(false);
    setUsuario('');
  };

  return (
    <div className="auth-container">
      <h2 className="auth-title">🔐 Autenticación Condicional</h2>
      
      <div className="auth-card">
        <div className="auth-status">
          {estaLogueado ? (
            <div className="status-badge status-online">
              🟢 Sesión Activa
            </div>
          ) : (
            <div className="status-badge status-offline">
              ⚪ Sesión Inactiva
            </div>
          )}
        </div>

        {estaLogueado && (
          <div className="user-info">
            <div className="user-avatar">
              {usuario.split(' ').map(n => n[0]).join('')}
            </div>
            <p className="user-name">Bienvenido, <strong>{usuario}</strong></p>
          </div>
        )}

        <div className="auth-buttons">
          {/* RENDERIZADO CONDICIONAL CON OPERADOR TERNARIO ? : */}
          {estaLogueado ? (
            <LogoutButton onClick={handleLogout} />
          ) : (
            <LoginButton onClick={handleLogin} />
          )}
        </div>

        <div className="code-example">
          <h4>📝 Lógica Condicional Implementada:</h4>
          
          <div className="example-box">
            <p><strong>✅ Operador Ternario:</strong></p>
            <pre>
{`{estaLogueado ? (
  <LogoutButton />  // True: Muestra botón de logout
) : (
  <LoginButton />   // False: Muestra botón de login
)}`}
            </pre>
          </div>

          <div className="example-box">
            <p><strong>✅ Operador && (and lógico):</strong></p>
            <pre>
{`{estaLogueado && (
  <div>Bienvenido, Usuario</div>  // Solo se muestra si es true
)}`}
            </pre>
          </div>

          <div className="prop-info">
            <h4>📦 Prop recibida:</h4>
            <code>estaLogueado: {estaLogueado ? 'true' : 'false'}</code>
            <p className="note">
              El componente <strong>AuthStatus</strong> recibe la prop booleana y renderiza 
              condicionalmente usando el operador ternario.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthStatus;