import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginCard from "./components/LoginCard";
import Registro from "./components/Registro";
import Alumnos from "./components/Alumnos";
import Cursos from "./components/Cursos";
import Matriculas from "./components/Matriculas";
import NuevoAlumno from "./components/NuevoAlumno";
import EditarAlumno from "./components/EditarAlumno";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const logueado = localStorage.getItem("logueado");
    if (logueado === "true") setIsLoggedIn(true);
  }, []);

  return (
    <Router>
      {isLoggedIn && <Navbar setIsLoggedIn={setIsLoggedIn} />}
      <Routes>
        {!isLoggedIn ? (
          <>
            <Route path="/" element={<LoginCard setIsLoggedIn={setIsLoggedIn} />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="*" element={<LoginCard setIsLoggedIn={setIsLoggedIn} />} />
          </>
        ) : (
          <>
            <Route path="/inicio" element={<Inicio />} />

            {/* Alumnos */}
            <Route path="/alumnos" element={<Alumnos />} />
            <Route path="/nuevo-alumno" element={<NuevoAlumno />} />
            <Route path="/editar-alumno/:id" element={<EditarAlumno />} />

            {/* Cursos */}
            <Route path="/cursos" element={<Cursos />} />
            <Route path="/nuevo-curso" element={<NuevoCurso />} />
            <Route path="/editar-curso/:id" element={<EditarCurso />} />

            {/* Matrículas */}
            <Route path="/matriculas" element={<Matriculas />} />
            <Route path="/nueva-matricula" element={<NuevaMatricula />} />

            {/* Ruta por defecto */}
            <Route path="*" element={<Inicio />} />
          </>
        )}
      </Routes>
    </Router>
  );
}