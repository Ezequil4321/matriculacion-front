import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Global.css";

export default function NuevoAlumno({ setAlumnos }) {
  const [nombre, setNombre] = useState("");
  const [curso, setCurso] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nombre || !curso) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    const nuevoAlumno = {
      id: Date.now(),
      nombre,
      carrera: curso,
    };

    setAlumnos((prev) => [...prev, nuevoAlumno]);
    navigate("/alumnos");
  };

  return (
    <div className="pagina-contenido">
      <h2>Agregar Nuevo Alumno</h2>
      <form className="form-container" onSubmit={handleSubmit}>
        <label>Nombre del Alumno</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <label>Carrera</label>
        <input
          type="text"
          value={curso}
          onChange={(e) => setCurso(e.target.value)}
        />
        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}