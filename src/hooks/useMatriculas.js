import { useEffect, useState } from "react";
import { 
  getMatriculas,
  crearMatricula,
  eliminarMatricula,
  getCursosPorAlumno
} from "../api/services/matriculas";

export const useMatriculas = () => {
  const [matriculas, setMatriculas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarMatriculas = async () => {
    try {
      setLoading(true);
      const data = await getMatriculas();
      setMatriculas(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const agregarMatricula = async (formData) => {
    await crearMatricula(formData);
    await cargarMatriculas();
  };

  const borrarMatricula = async (id) => {
    await eliminarMatricula(id);
    await cargarMatriculas();
  };

  const obtenerCursosDelAlumno = async (idAlumno) => {
    return await getCursosPorAlumno(idAlumno);
  };

  useEffect(() => {
    cargarMatriculas();
  }, []);

  return {
    matriculas,
    loading,
    error,
    recargar: cargarMatriculas,
    agregarMatricula,
    borrarMatricula,
    obtenerCursosDelAlumno
  };
};
