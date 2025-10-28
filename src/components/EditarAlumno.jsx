import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/Global.css";

export default function EditarAlumno({ alumnos, setAlumnos }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const alumnoOriginal = alumnos.find((al) => al.id === parseInt(id));
  const [nombre, setNombre] = useState("");
  const [carrera, setCarrera] = useState("");

  useEffect(() => {
    if (alumnoOriginal) {
      setNombre(alumnoOriginal.nombre);
      setCarrera(alumnoOriginal.carrera);
    }
  }, [alumnoOriginal]);

  const handleSave = (e) => {
    e.preventDefault();
    const actualizado = {
      ...alumnoOriginal,
      nombre,
      carrera,
    };
    const nuevosAlumnos = alumnos.map((al) =>
      al.id === actualizado.id ? actualizado : al
    );
    setAlumnos(nuevosAlumnos);
    navigate("/alumnos");
  };

  if (!alumnoOriginal) {
    return <p>Alumno no encontrado</p>;
  }

  return (
    <div className="pagina-contenido">
      <h2>Editar Alumno</h2>
      <form className="form-container" onSubmit={handleSave}>
        <label>Nombre</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <label>Carrera</label>
        <input
          type="text"
          value={carrera}
          onChange={(e) => setCarrera(e.target.value)}
        />
        <button type="submit">Actualizar</button>
      </form>
    </div>
  );
}