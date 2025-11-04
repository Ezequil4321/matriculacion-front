import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAlumnos } from "../hooks/useAlumnos";
import "../styles/Global.css";

export default function NuevoAlumno() {
  const navigate = useNavigate();
  const { agregarAlumno } = useAlumnos();

  const carrerasDisponibles = [
    "Ingeniería en Informática",
    "Matemática Aplicada",
    "Análisis de Sistemas",
    "Ciencias de la Computación",
  ];

  const [nombre, setNombre] = useState("");
  const [carrera, setCarrera] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nombre.trim() || !carrera) {
      setError("Por favor, completá todos los campos.");
      return;
    }

    const nuevoAlumno = { nombre, carrera };

    try {
      await agregarAlumno(nuevoAlumno);
      navigate("/alumnos");
    } catch (err) {
      setError("Error al agregar el alumno.");
    }
  };

  return (
    <div className="pagina-contenido">
      <h2>Agregar Nuevo Alumno</h2>
      <form className="form-container" onSubmit={handleSubmit}>
        <label>Nombre del Alumno</label>
        <input
          type="text"
          placeholder="Ej: Juan Pérez"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <label>Carrera</label>
        <select value={carrera} onChange={(e) => setCarrera(e.target.value)}>
          <option value="">-- Selecciona una carrera --</option>
          {carrerasDisponibles.map((carrera, index) => (
            <option key={index} value={carrera}>{carrera}</option>
          ))}
        </select>

        {error && <p className="error-message">{error}</p>}
        <button type="submit" className="btn-primary">Guardar</button>
      </form>
    </div>
  );
}