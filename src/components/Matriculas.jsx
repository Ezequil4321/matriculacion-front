import React, { useState } from "react";
import "../styles/Global.css";

export default function Matriculas() {
  const [matriculas, setMatriculas] = useState([
    {
      id: 1,
      alumno: "Juan Pérez",
      curso: "Programación I",
      fecha: "2025-10-27 00:47",
    },
    {
      id: 2,
      alumno: "Ana López",
      curso: "Matemática",
      fecha: "2025-10-27 00:47",
    },
    {
      id: 3,
      alumno: "Pedro García",
      curso: "Lógica",
      fecha: "2025-10-27 00:47",
    },
  ]);

  const [alumno, setAlumno] = useState("");
  const [curso, setCurso] = useState("");

  const agregarMatricula = () => {
    if (alumno && curso) {
      const nueva = {
        id: Date.now(),
        alumno,
        curso,
        fecha: new Date().toLocaleString(),
      };
      setMatriculas([...matriculas, nueva]);
      setAlumno("");
      setCurso("");
    }
  };

  const eliminarMatricula = (id) => {
    setMatriculas(matriculas.filter((m) => m.id !== id));
  };

  return (
    <div className="pagina-contenido">
      <h2>Gestión de Matrículas</h2>

      <div className="formulario-matricula">
        <input
          type="text"
          placeholder="Nombre del alumno"
          value={alumno}
          onChange={(e) => setAlumno(e.target.value)}
        />
        <input
          type="text"
          placeholder="Curso"
          value={curso}
          onChange={(e) => setCurso(e.target.value)}
        />
        <button onClick={agregarMatricula}>Agregar Matrícula</button>
      </div>

      <table className="tabla-matriculas">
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
                <button onClick={() => eliminarMatricula(m.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}