import React, { useState } from "react";
import { useCursos } from "../hooks/useCursos";
import { useAlumnos } from "../hooks/useAlumnos";
import { useMatriculas } from "../hooks/useMatriculas";
import "../styles/Global.css";

export default function Cursos() {
  const { cursos, agregarCurso, borrarCurso } = useCursos();
  const { alumnos } = useAlumnos();
  const { matriculas } = useMatriculas();

  const [nuevoCodigo, setNuevoCodigo] = useState("");
  const [nuevoTitulo, setNuevoTitulo] = useState("");
  const [nuevaCapacidad, setNuevaCapacidad] = useState("");
  const [cursoSeleccionado, setCursoSeleccionado] = useState(null);
  const [error, setError] = useState("");

  const handleAgregar = () => {
    if (!nuevoCodigo || !nuevoTitulo || !nuevaCapacidad) {
      setError("Por favor completá todos los campos.");
      return;
    }

    const nuevoCurso = {
      codigo: nuevoCodigo,
      titulo: nuevoTitulo,
      capacidad: parseInt(nuevaCapacidad),
    };

    agregarCurso(nuevoCurso);
    setNuevoCodigo("");
    setNuevoTitulo("");
    setNuevaCapacidad("");
    setError("");
  };

  const handleEliminar = (id) => {
    borrarCurso(id);
    setCursoSeleccionado(null);
  };

  const verCurso = (curso) => {
    const inscritos = matriculas
      .filter((m) => m.idCurso === curso.id)
      .map((m) => alumnos.find((a) => a.id === m.idAlumno))
      .filter(Boolean);

    setCursoSeleccionado({ ...curso, inscritos });
  };

  return (
    <div className="pagina-contenido">
      <h2>Gestión de Cursos</h2>

      <div className="formulario-alumno">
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
        <button className="btn-primary" onClick={handleAgregar}>Agregar Curso</button>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="table-container">
        <table className="tabla-alumnos">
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
                  <button className="btn-primary" onClick={() => verCurso(curso)}>Ver</button>
                  <button className="btn-primary" onClick={() => handleEliminar(curso.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {cursoSeleccionado && (
        <div className="detalle-curso">
          <h3>Detalles del Curso</h3>
          <p><strong>ID:</strong> {cursoSeleccionado.id}</p>
          <p><strong>Código:</strong> {cursoSeleccionado.codigo}</p>
          <p><strong>Título:</strong> {cursoSeleccionado.titulo}</p>
          <p><strong>Capacidad:</strong> {cursoSeleccionado.capacidad}</p>
          <p><strong>Inscritos:</strong> {cursoSeleccionado.inscritos.length}</p>
          <p><strong>Disponibles:</strong> {cursoSeleccionado.capacidad - cursoSeleccionado.inscritos.length}</p>
          <ul>
            {cursoSeleccionado.inscritos.map((al) => (
              <li key={al.id}>{al.nombre} {al.apellido}</li>
            ))}
          </ul>
          <button className="btn-primary" onClick={() => setCursoSeleccionado(null)}>Cerrar</button>
        </div>
      )}
    </div>
  );
}