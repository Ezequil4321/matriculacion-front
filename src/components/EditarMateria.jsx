import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/Global.css";

export default function EditarMateria({ materias, setMaterias }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const materiaOriginal = materias.find((m) => m.id === parseInt(id));
  const [nombre, setNombre] = useState("");
  const [profesor, setProfesor] = useState("");

  useEffect(() => {
    if (materiaOriginal) {
      setNombre(materiaOriginal.nombre);
      setProfesor(materiaOriginal.profesor);
    }
  }, [materiaOriginal]);

  const handleSave = (e) => {
    e.preventDefault();
    const actualizada = {
      ...materiaOriginal,
      nombre,
      profesor,
    };
    const nuevasMaterias = materias.map((m) =>
      m.id === actualizada.id ? actualizada : m
    );
    setMaterias(nuevasMaterias);
    navigate("/materias");
  };

  if (!materiaOriginal) {
    return <p>Materia no encontrada</p>;
  }

  return (
    <div className="pagina-contenido">
      <h2>Editar Materia</h2>
      <form className="form-container" onSubmit={handleSave}>
        <label>Nombre</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <label>Profesor</label>
        <input
          type="text"
          value={profesor}
          onChange={(e) => setProfesor(e.target.value)}
        />
        <button type="submit">Actualizar</button>
      </form>
    </div>
  );
}
