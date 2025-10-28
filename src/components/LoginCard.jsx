import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginCard({ setIsLoggedIn }) {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!correo || !password) {
      setError("Rellene con los datos suegeridos.");
      return;
    }

    setIsLoggedIn(true);
    localStorage.setItem("logueado", "true");
    navigate("/inicio");
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Iniciar Sesión</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleLogin}>
          <label>Correo electrónico : </label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="Ingrese su correo electrónico "
          />
          <label>Contraseña : </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingrese su contraseña"
          />
          <button type="submit" className="btn-primary">Ingresar</button>
        </form>
        <p>
          ¿No tienes cuenta?{" "}
          <span className="link" onClick={() => navigate("/registro")}>
            Regístrate aquí
          </span>
        </p>
      </div>
    </div>
  );
}