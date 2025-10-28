import React, { useState } from "react";
import "../styles/Global.css";

export default function Cursos() {
  const [cursos, setCursos] = useState([
    { id: 1, codigo: "TPR", titulo: "Teoría de la programación", capacidad: 30 },
    { id: 2, codigo: "PSIS", titulo: "Principios de Sistemas de Información", capacidad: 5 },
    { id: 3, codigo: "ESD", titulo: "Estructura de datos", capacidad: 30 },
  ]);

  const [nuevoCodigo, setNuevoCodigo] = useState("");
  const [nuevoTitulo, setNuevoTitulo] = useState("");
  const [nuevaCapacidad, setNuevaCapacidad] = useState("");
  const [cursoSeleccionado, setCursoSeleccionado] = useState(null);

  const agregarCurso = () => {
    if (nuevoCodigo && nuevoTitulo && nuevaCapacidad) {
      const nuevoCurso = {
        id: Date.now(),
        codigo: nuevoCodigo,
        titulo: nuevoTitulo,
        capacidad: parseInt(nuevaCapacidad),
      };
      setCursos([...cursos, nuevoCurso]);
      setNuevoCodigo("");
      setNuevoTitulo("");
      setNuevaCapacidad("");
    }
  };

  const eliminarCurso = (id) => {
    setCursos(cursos.filter((curso) => curso.id !== id));
    if (cursoSeleccionado?.id === id) {
      setCursoSeleccionado(null); 
    }
  };

  const verCurso = (curso) => {
    setCursoSeleccionado(curso);
  };

  return (
    <div className="pagina-contenido">
      <h2>Gestión de Cursos</h2>

      <div className="formulario-curso">
        <input
          type="text"
          placeholder="Código"
          value={nuevoCodigo}
          onChange={(e) => setNuevoCodigo(e.target.value)}
        />
        <input
          type="text"
          placeholder="Título"
          value={nuevoTitulo}
          onChange={(e) => setNuevoTitulo(e.target.value)}
        />
        <input
          type="number"
          placeholder="Capacidad"
          value={nuevaCapacidad}
          onChange={(e) => setNuevaCapacidad(e.target.value)}
        />
        <button onClick={agregarCurso}>Agregar Curso</button>
      </div>

      <table className="tabla-cursos">
        <thead>
          <tr>
            <th>ID</th>
            <th>Código</th>
            <th>Título</th>
            <th>Capacidad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {cursos.map((curso) => (
            <tr key={curso.id}>
              <td>{curso.id}</td>
              <td>{curso.codigo}</td>
              <td>{curso.titulo}</td>
              <td>{curso.capacidad}</td>
              <td>
                <button onClick={() => verCurso(curso)}>Ver</button>
                <button onClick={() => eliminarCurso(curso.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {cursoSeleccionado && (
        <div className="detalle-curso">
          <h3>Detalles del Curso</h3>
          <p><strong>ID:</strong> {cursoSeleccionado.id}</p>
          <p><strong>Código:</strong> {cursoSeleccionado.codigo}</p>
          <p><strong>Título:</strong> {cursoSeleccionado.titulo}</p>
          <p><strong>Capacidad:</strong> {cursoSeleccionado.capacidad}</p>
          <button onClick={() => setCursoSeleccionado(null)}>Cerrar</button>
        </div>
      )}
    </div>
  );
}