import React, { useState } from "react";
import "../styles/Alumnos.css";

export default function Alumnos() {
  const [alumnos, setAlumnos] = useState([
    { id: 1, nombre: "Juan", apellido: "Pérez", email: "juan@example.com", cedula: "12345678" },
    { id: 2, nombre: "María", apellido: "López", email: "maria@example.com", cedula: "87654321" },
    { id: 3, nombre: "Carlos", apellido: "Ruiz", email: "carlos@example.com", cedula: "246857" },
  ]);

  const [nuevoAlumno, setNuevoAlumno] = useState({
    nombre: "",
    apellido: "",
    email: "",
    cedula: "",
  });

  const agregarAlumno = () => {
    const { nombre, apellido, email, cedula } = nuevoAlumno;
    if (nombre && apellido && email && cedula) {
      const nuevo = {
        id: Date.now(),
        ...nuevoAlumno,
      };
      setAlumnos([...alumnos, nuevo]);
      setNuevoAlumno({ nombre: "", apellido: "", email: "", cedula: "" });
    }
  };

  const eliminarAlumno = (id) => {
    setAlumnos(alumnos.filter((al) => al.id !== id));
  };

  return (
    <div className="section-container">
      <h2>Gestión de Alumnos</h2>

      <div className="botones-superior">
        <button onClick={agregarAlumno}>+ Nuevo Alumno</button>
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
                <button onClick={() => alert(JSON.stringify(al, null, 2))}>Ver</button>
                <button onClick={() => alert("Función de edición pendiente")}>Editar</button>
                <button onClick={() => eliminarAlumno(al.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}