import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Global.css";

export default function NuevaMateria({ setMaterias }) {
  const [codigo, setCodigo] = useState("");
  const [nombre, setNombre] = useState("");
  const [profesor, setProfesor] = useState("");
  const navigate = useNavigate();

  const guardarMateria = (e) => {
    e.preventDefault();
    if (!codigo || !nombre || !profesor) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    const nuevaMateria = {
      id: Date.now(),
      codigo,
      nombre,
      profesor,
    };

    setMaterias((prev) => [...prev, nuevaMateria]);
    navigate("/materias");
  };

  return (
    <div className="contenedor">
      <h2 className="titulo">Nueva Materia</h2>
      <form className="formulario" onSubmit={guardarMateria}>
        <label>Código:</label>
        <input
          type="text"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
        />

        <label>Nombre:</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <label>Profesor:</label>
        <input
          type="text"
          value={profesor}
          onChange={(e) => setProfesor(e.target.value)}
        />

        <div className="botones-form">
          <button type="submit" className="btn-guardar">Guardar</button>
          <button
            type="button"
            className="btn-cancelar"
            onClick={() => navigate("/materias")}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
