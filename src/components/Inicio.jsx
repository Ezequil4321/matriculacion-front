import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Global.css";

export default function Inicio() {
  const navigate = useNavigate();

  return (
    <div className="inicio-pagina">
      <div className="inicio-dashboard">
        <h2>Sistema de Matrículas</h2>
        <p>Gestión de Alumnos</p>

        <div className="accesos-rapidos">
          <h3>Accesos rápidos</h3>
          <div className="botones-acceso">
            <button onClick={() => navigate("/alumnos")}>Alumnos</button>
            <button onClick={() => navigate("/cursos")}>Cursos</button>
            <button onClick={() => navigate("/materias")}>Materias</button>
            <button onClick={() => navigate("/matriculas")}>Matrículas</button>
          </div>
        </div>
      </div>
    </div>
  );
}