import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Global.css";

export default function NuevaMatricula({ setMatriculas }) {
  const [alumno, setAlumno] = useState("");
  const [curso, setCurso] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!alumno || !curso) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    const nuevaMatricula = {
      id: Date.now(),
      alumno,
      curso,
      fecha: new Date().toLocaleString(),
    };

    setMatriculas((prev) => [...prev, nuevaMatricula]);
    navigate("/matriculas");
  };

  return (
    <div className="pagina-contenido">
      <h2>Registrar Nueva Matrícula</h2>
      <form className="form-container" onSubmit={handleSubmit}>
        <label>Alumno</label>
        <input
          type="text"
          value={alumno}
          onChange={(e) => setAlumno(e.target.value)}
        />
        <label>Curso</label>
        <input
          type="text"
          value={curso}
          onChange={(e) => setCurso(e.target.value)}
        />
        <button type="submit">Guardar Matrícula</button>
      </form>
    </div>
  );
}