import React from "react";
import { useMatriculas } from "../hooks/useMatriculas";
import Matriculas from "../components/Matriculas";
import NuevaMatricula from "../components/NuevaMatricula";

export default function MatriculasPage() {
  const { matriculas, agregarMatricula, borrarMatricula } = useMatriculas();

  return (
    <div className="pagina-contenido">
      <h2>Gestión de Matrículas</h2>
      <NuevaMatricula onAdd={agregarMatricula} />
      <Matriculas lista={matriculas} onDelete={borrarMatricula} />
    </div>
  );
}