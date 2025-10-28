import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Inicio from "./components/Inicio";
import LoginCard from "./components/LoginCard";
import Registro from "./components/Registro";
import Alumnos from "./components/Alumnos";
import Cursos from "./components/Cursos";
import Materias from "./components/Materias";
import Matriculas from "./components/Matriculas";
import NuevoAlumno from "./components/NuevoAlumno";
import NuevoCurso from "./components/NuevoCurso";
import NuevaMateria from "./components/NuevaMateria";
import NuevaMatricula from "./components/NuevaMatricula";
import EditarAlumno from "./components/EditarAlumno";
import EditarMateria from "./components/EditarMateria";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [usuarios, setUsuarios] = useState([]);
  const [alumnos, setAlumnos] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [materias, setMaterias] = useState([]);
  const [matriculas, setMatriculas] = useState([]);

  // ✅ Recuperar login desde localStorage
  useEffect(() => {
    const logueado = localStorage.getItem("logueado");
    if (logueado === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <Router>
      {isLoggedIn && <Navbar setIsLoggedIn={setIsLoggedIn} />}
      <Routes>
        {!isLoggedIn ? (
          <>
            <Route path="/" element={<LoginCard setIsLoggedIn={setIsLoggedIn} />} />
            <Route path="/registro" element={<Registro setUsuarios={setUsuarios} />} />
            <Route path="*" element={<LoginCard setIsLoggedIn={setIsLoggedIn} />} />
          </>
        ) : (
          <>
            <Route path="/inicio" element={<Inicio />} />

            {/* Alumnos */}
            <Route path="/alumnos" element={<Alumnos alumnos={alumnos} setAlumnos={setAlumnos} />} />
            <Route path="/nuevo-alumno" element={<NuevoAlumno setAlumnos={setAlumnos} />} />
            <Route path="/editar-alumno/:id" element={<EditarAlumno alumnos={alumnos} setAlumnos={setAlumnos} />} />

            {/* Cursos */}
            <Route path="/cursos" element={<Cursos cursos={cursos} setCursos={setCursos} />} />
            <Route path="/nuevo-curso" element={<NuevoCurso setCursos={setCursos} />} />

            {/* Materias */}
            <Route path="/materias" element={<Materias materias={materias} setMaterias={setMaterias} />} />
            <Route path="/nueva-materia" element={<NuevaMateria setMaterias={setMaterias} />} />
            <Route path="/editar-materia/:id" element={<EditarMateria materias={materias} setMaterias={setMaterias} />} />

            {/* Matrículas */}
            <Route path="/matriculas" element={<Matriculas matriculas={matriculas} setMatriculas={setMatriculas} />} />
            <Route path="/nueva-matricula" element={<NuevaMatricula setMatriculas={setMatriculas} />} />
          </>
        )}
      </Routes>
    </Router>
  );
}