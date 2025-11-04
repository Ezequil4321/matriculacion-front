import React, { useState } from "react";
import { useAlumnos } from "../hooks/useAlumnos";
import { useMatriculas } from "../hooks/useMatriculas";
import "../styles/Global.css";

export default function Alumnos() {
  const { alumnos, agregarAlumno, borrarAlumno } = useAlumnos();
  const { matriculas } = useMatriculas();

  const [nuevoAlumno, setNuevoAlumno] = useState({
    nombre: "",
    apellido: "",
    email: "",
    cedula: "",
  });

  const [error, setError] = useState("");

  const handleAgregar = () => {
    const { nombre, apellido, email, cedula } = nuevoAlumno;
    if (!nombre || !apellido || !email || !cedula) {
      setError("Por favor completá todos los campos.");
      return;
    }

    agregarAlumno(nuevoAlumno);
    setNuevoAlumno({ nombre: "", apellido: "", email: "", cedula: "" });
    setError("");
  };

  const handleEliminar = (id) => {
    borrarAlumno(id);
  };

  const verMatriculas = (idAlumno) => {
    const alumno = alumnos.find((a) => a.id === idAlumno);
    const inscripciones = matriculas.filter((m) => m.idAlumno === idAlumno);

    const mensaje = inscripciones.length
      ? inscripciones.map((m) => `• ${m.curso} (${m.año})`).join("\n")
      : "Este alumno no está matriculado en ningún curso.";

    alert(`Alumno: ${alumno.nombre} ${alumno.apellido}\n\nMatriculado en:\n${mensaje}`);
  };

  return (
    <div className="section-container">
      <h2>Gestión de Alumnos</h2>

      <div className="botones-superior">
        <button className="btn-primary" onClick={handleAgregar}>+ Nuevo Alumno</button>
      </div>

      <div className="formulario-alumno">
        <input
          type="text"
          placeholder="Nombre"
          value={nuevoAlumno.nombre}
          onChange={(e) => setNuevoAlumno({ ...nuevoAlumno, nombre: e.target.value })}
        />
        <input
          type="text"
          placeholder="Apellido"
          value={nuevoAlumno.apellido}
          onChange={(e) => setNuevoAlumno({ ...nuevoAlumno, apellido: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={nuevoAlumno.email}
          onChange={(e) => setNuevoAlumno({ ...nuevoAlumno, email: e.target.value })}
        />
        <input
          type="text"
          placeholder="Cédula"
          value={nuevoAlumno.cedula}
          onChange={(e) => setNuevoAlumno({ ...nuevoAlumno, cedula: e.target.value })}
        />
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="table-container">
        <table className="tabla-alumnos">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Email</th>
              <th>Cédula</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {alumnos.map((al) => (
              <tr key={al.id}>
                <td>{al.id}</td>
                <td>{al.nombre}</td>
                <td>{al.apellido}</td>
                <td>{al.email}</td>
                <td>{al.cedula}</td>
                <td>
                  <button className="btn-primary" onClick={() => verMatriculas(al.id)}>Ver</button>
                  <button className="btn-primary" onClick={() => alert("Función de edición pendiente")}>Editar</button>
                  <button className="btn-primary" onClick={() => handleEliminar(al.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}