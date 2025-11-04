import React, { useState } from "react";
import { useMatriculas } from "../hooks/useMatriculas";
import "../styles/Global.css";

export default function Matriculas() {
  const { matriculas, agregarMatricula, borrarMatricula } = useMatriculas();

  const [alumno, setAlumno] = useState("");
  const [curso, setCurso] = useState("");
  const [error, setError] = useState("");

  const handleAgregar = () => {
    if (!alumno.trim() || !curso.trim()) {
      setError("Por favor completá ambos campos.");
      return;
    }

    const nueva = {
      alumno,
      curso,
      fecha: new Date().toLocaleString(),
    };

    agregarMatricula(nueva);
    setAlumno("");
    setCurso("");
    setError("");
  };

  return (
    <div className="pagina-contenido">
      <h2>Gestión de Matrículas</h2>

      <div className="formulario-alumno">
        <input
          type="text"
          placeholder="Nombre del alumno"
          value={alumno}
          onChange={(e) => setAlumno(e.target.value)}
        />
        <input
          type="text"
          placeholder="Nombre del curso"
          value={curso}
          onChange={(e) => setCurso(e.target.value)}
        />
        <button className="btn-primary" onClick={handleAgregar}>
          Agregar Matrícula
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="table-container">
        <table className="tabla-alumnos">
          <thead>
            <tr>
              <th>ID</th>
              <th>Alumno</th>
              <th>Curso</th>
              <th>Fecha de Inscripción</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {matriculas.map((m) => (
              <tr key={m.id}>
                <td>{m.id}</td>
                <td>{m.alumno}</td>
                <td>{m.curso}</td>
                <td>{m.fecha}</td>
                <td>
                  <button className="btn-primary" onClick={() => borrarMatricula(m.id)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}