import { useState, useEffect } from "react";
import { 
  getAlumnos, 
  crearAlumno, 
  editarAlumno, 
  eliminarAlumno 
} from "../api/services/alumnos";

export const useAlumnos = () => {
  const [alumnos, setAlumnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarAlumnos = async () => {
    try {
      setLoading(true);
      const data = await getAlumnos();
      setAlumnos(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const agregarAlumno = async (data) => {
    await crearAlumno(data);
    await cargarAlumnos();
  };

  const actualizarAlumno = async (id, data) => {
    await editarAlumno(id, data);
    await cargarAlumnos();
  };

  const borrarAlumno = async (id) => {
    await eliminarAlumno(id);
    await cargarAlumnos();
  };

  useEffect(() => {
    cargarAlumnos();
  }, []);

  return { 
    alumnos,
    loading,
    error,
    recargar: cargarAlumnos,
    agregarAlumno,
    actualizarAlumno,
    borrarAlumno 
  };
};
