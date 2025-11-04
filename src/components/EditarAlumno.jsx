import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAlumnos } from "../hooks/useAlumnos";
import "../styles/Global.css";

export default function EditarAlumno() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { alumnos, actualizarAlumno } = useAlumnos();

  const alumnoOriginal = alumnos.find((al) => al.id === parseInt(id));
  const [nombre, setNombre] = useState("");
  const [carrera, setCarrera] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (alumnoOriginal) {
      setNombre(alumnoOriginal.nombre || "");
      setCarrera(alumnoOriginal.carrera || "");
    }
  }, [alumnoOriginal]);

  const handleSave = async (e) => {
    e.preventDefault();

    if (!nombre.trim() || !carrera.trim()) {
      setError("Por favor completá todos los campos.");
      return;
    }

    const actualizado = {
      ...alumnoOriginal,
      nombre,
      carrera,
    };

    try {
      await actualizarAlumno(actualizado.id, actualizado);
      navigate("/alumnos");
    } catch (err) {
      setError("Error al actualizar el alumno.");
    }
  };

  if (!alumnoOriginal) {
    return (
      <div className="pagina-contenido">
        <h2>Editar Alumno</h2>
        <p className="error-message">Alumno no encontrado.</p>
      </div>
    );
  }

  return (
    <div className="pagina-contenido">
      <h2>Editar Alumno</h2>
      <form className="form-container" onSubmit={handleSave}>
        <label>Nombre</label>
        <input
          type="text"
          placeholder="Nombre del alumno"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <label>Carrera</label>
        <input
          type="text"
          placeholder="Carrera del alumno"
          value={carrera}
          onChange={(e) => setCarrera(e.target.value)}
        />
        {error && <p className="error-message">{error}</p>}
        <button type="submit" className="btn-primary">Actualizar</button>
      </form>
    </div>
  );
}