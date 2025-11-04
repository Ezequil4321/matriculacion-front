import React from "react";
import { useCursos } from "../hooks/useCursos";
import Cursos from "../components/Cursos";
import NuevoCurso from "../components/NuevoCurso";

export default function CursosPage() {
  const { cursos, agregarCurso, borrarCurso } = useCursos();

  return (
    <div className="pagina-contenido">
      <h2>Gestión de Cursos</h2>
      <NuevoCurso onAdd={agregarCurso} />
      <Cursos lista={cursos} onDelete={borrarCurso} />
    </div>
  );
}