import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Global.css";

export default function Registro({ setUsuarios }) {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegistro = (e) => {
    e.preventDefault();

    if (!nombre || !correo || !password) {
      setError("Por favor completa todos los campos.");
      return;
    }

    const nuevoUsuario = {
      id: Date.now(),
      nombre,
      correo,
      password,
    };

    if (setUsuarios) {
      setUsuarios((prev) => [...prev, nuevoUsuario]);
    }

    alert("Registro exitoso 🎉 Ahora puedes iniciar sesión.");
    navigate("/");
  };

  return (
    <div className="login-background">
      <div className="form-container">
        <h2>Crear Cuenta</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleRegistro}>
          <label>Nombre completo</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <label>Correo electrónico</label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
          <label>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Registrarse</button>
        </form>
        <p>
          ¿Ya tienes una cuenta?{" "}
          <span className="link" onClick={() => navigate("/")}>
            Inicia sesión aquí
          </span>
        </p>
      </div>
    </div>
  );
}