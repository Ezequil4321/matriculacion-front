import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/Global.css";

export default function EditarCurso({ cursos, setCursos }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const cursoOriginal = cursos.find((c) => c.id === parseInt(id));
  const [codigo, setCodigo] = useState("");
  const [titulo, setTitulo] = useState("");
  const [capacidad, setCapacidad] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (cursoOriginal) {
      setCodigo(cursoOriginal.codigo);
      setTitulo(cursoOriginal.titulo);
      setCapacidad(cursoOriginal.capacidad);
    }
  }, [cursoOriginal]);

  const handleGuardar = (e) => {
    e.preventDefault();
    if (!codigo || !titulo || !capacidad) {
      setError("Por favor, complete todos los campos.");
      return;
    }

    const actualizado = {
      ...cursoOriginal,
      codigo,
      titulo,
      capacidad: parseInt(capacidad),
    };

    const nuevosCursos = cursos.map((c) =>
      c.id === actualizado.id ? actualizado : c
    );

    setCursos(nuevosCursos);
    navigate("/cursos");
  };

  if (!cursoOriginal) {
    return <p>Curso no encontrado</p>;
  }

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <h2>Editar Curso</h2>
        <form onSubmit={handleGuardar}>
          <label>Código:</label>
          <input
            type="text"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
          />
          <label>Título:</label>
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />
          <label>Capacidad:</label>
          <input
            type="number"
            value={capacidad}
            onChange={(e) => setCapacidad(e.target.value)}
          />

          {error && <p className="error-msg">{error}</p>}
          <button type="submit" className="btn btn-primary">
            Guardar Cambios
          </button>
        </form>
      </div>
    </div>
  );
}