import React from "react";
import { useAlumnos } from "../hooks/useAlumnos";
import Alumnos from "../components/Alumnos";
import NuevoAlumno from "../components/NuevoAlumno";

export default function AlumnosPage() {
  const { alumnos, agregarAlumno, borrarAlumno } = useAlumnos();

  return (
    <div className="pagina-contenido">
      <h2>Gestión de Alumnos</h2>
      <NuevoAlumno onAdd={agregarAlumno} />
      <Alumnos lista={alumnos} onDelete={borrarAlumno} />
    </div>
  );
}