import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Global.css";

export default function Materias() {
  const [materias, setMaterias] = useState([
    { id: 1, codigo: "TPR", titulo: "Teoría de la programación", capacidad: 30 },
    { id: 2, codigo: "PSIS", titulo: "Principios de Sistemas de Información", capacidad: 25 },
    { id: 3, codigo: "ESD", titulo: "Estructura de datos", capacidad: 30 },
  ]);

  const [codigo, setCodigo] = useState("");
  const [titulo, setTitulo] = useState("");
  const [capacidad, setCapacidad] = useState("");
  const navigate = useNavigate();

  const agregarMateria = () => {
    if (codigo && titulo && capacidad) {
      const nueva = {
        id: Date.now(),
        codigo,
        titulo,
        capacidad: parseInt(capacidad),
      };
      setMaterias([...materias, nueva]);
      setCodigo("");
      setTitulo("");
      setCapacidad("");
    }
  };

  const eliminarMateria = (id) => {
    setMaterias(materias.filter((m) => m.id !== id));
  };

  const editarMateria = (id) => {
    navigate(`/editar-materia/${id}`);
  };

  return (
    <div className="pagina-contenido">
      <h2>Gestión de Materias</h2>

      <div className="formulario-materia">
        <input
          type="text"
          placeholder="Código"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
        />
        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
        <input
          type="number"
          placeholder="Capacidad"
          value={capacidad}
          onChange={(e) => setCapacidad(e.target.value)}
        />
        <button onClick={agregarMateria}>Agregar Materia</button>
      </div>

      <table className="tabla-materias">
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
          {materias.map((m) => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.codigo}</td>
              <td>{m.titulo}</td>
              <td>{m.capacidad}</td>
              <td>
                <button onClick={() => editarMateria(m.id)}>Editar</button>
                <button onClick={() => eliminarMateria(m.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}