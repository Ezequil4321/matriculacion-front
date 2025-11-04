import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Global.css";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Borrar token JWT
    localStorage.removeItem("token");

    // Redirigir al login
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-title" onClick={() => navigate("/inicio")}>
        Proyecto de PSIS
      </div>
      <div className="navbar-buttons">
        <button className="btn-primary" onClick={() => navigate("/inicio")}>Inicio</button>
        <button className="btn-primary" onClick={() => navigate("/alumnos")}>Alumnos</button>
        <button className="btn-primary" onClick={() => navigate("/cursos")}>Cursos</button>
        <button className="btn-primary" onClick={() => navigate("/matriculas")}>Matrículas</button>
        <button className="btn-primary" onClick={handleLogout}>Cerrar Sesión</button>
      </div>
    </nav>
  );
}
