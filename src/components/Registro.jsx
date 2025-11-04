import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registrarUsuario } from "../api/services/auth";
import "../styles/Global.css";

export default function Registro() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { nombre, correo, password } = form;

    if (!nombre || !correo || !password) {
      setError("Por favor completá todos los campos.");
      setExito("");
      return;
    }

    try {
      await registrarUsuario(form);
      setExito("Usuario registrado correctamente.");
      setError("");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setError("Error al registrar. Verificá los datos.");
      setExito("");
    }
  };

  return (
    <div className="registro-wrapper">
      <div className="registro-card">
        <h2>Registro de Usuario</h2>
        {error && <p className="error-message">{error}</p>}
        {exito && <p className="success-message">{exito}</p>}
        <form onSubmit={handleSubmit}>
          <label>Nombre completo</label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Ej: Juan Pérez"
          />
          <label>Correo electrónico</label>
          <input
            type="email"
            name="correo"
            value={form.correo}
            onChange={handleChange}
            placeholder="Ej: juan@example.com"
          />
          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Mínimo 6 caracteres"
          />
          <button type="submit" className="btn-primary">Registrarse</button>
        </form>
        <p>
          ¿Ya tenés cuenta?{" "}
          <span className="link" onClick={() => navigate("/")}>
            Iniciá sesión
          </span>
        </p>
      </div>
    </div>
  );
}