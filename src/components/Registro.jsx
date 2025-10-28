import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Registro({ setUsuarios }) {
  const [correo, setCorreo] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [password, setPassword] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegistro = (e) => {
    e.preventDefault();

    if (!correo || !nombre || !apellido || !password || !confirmar) {
      setError("Completa todos los campos.");
      return;
    }

    if (password !== confirmar) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    const nuevoUsuario = {
      id: Date.now(),
      correo,
      nombre,
      apellido,
      password,
    };

    if (setUsuarios) {
      setUsuarios((prev) => [...prev, nuevoUsuario]);
    }

    alert("Registro exitoso 🎉");
    navigate("/");
  };

  return (
    <div className="registro-wrapper">
      <div className="registro-card">
        <h2>Registro de Usuario</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleRegistro}>
          <label>Correo electrónico</label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="Ingrese su correo electrónico"
          />
          <label>Nombre</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ingrese su nombre"
          />
          <label>Apellido</label>
          <input
            type="text"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
            placeholder="Ingrese sus apellidos"
          />
          <label>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingrese una contraseña"
          />
          <label>Confirmar Contraseña</label>
          <input
            type="password"
            value={confirmar}
            onChange={(e) => setConfirmar(e.target.value)}
            placeholder="Confirme su contraseña"
          />
          <button type="submit" className="btn-primary">Registrarse</button>
        </form>
        <p>
          ¿Ya tienes cuenta?{" "}
          <span className="link" onClick={() => navigate("/")}>
            Inicia sesión aquí
          </span>
        </p>
      </div>
    </div>
  );
}








































































