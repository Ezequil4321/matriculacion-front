import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Global.css";

export default function Navbar({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("logueado");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <div className="navbar">
      <h1 onClick={() => navigate("/inicio")}>Proyecto de PSIS</h1>
      <div className="navbar-buttons">
        <button onClick={() => navigate("/inicio")}>Inicio</button>
        <button onClick={() => navigate("/alumnos")}>Alumnos</button>
        <button onClick={() => navigate("/cursos")}>Cursos</button>
        <button onClick={() => navigate("/materias")}>Materias</button>
        <button onClick={() => navigate("/matriculas")}>Matrículas</button>
        <button onClick={handleLogout}>Cerrar Sesión</button>
      </div>
    </div>
  );
}