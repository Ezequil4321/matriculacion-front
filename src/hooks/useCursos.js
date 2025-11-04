import { useEffect, useState } from "react";
import {
  getCursos,
  crearCurso,
  editarCurso,
  eliminarCurso,
} from "../api/services/cursos";

export const useCursos = () => {
  const [cursos, setCursos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarCursos = async () => {
    try {
      setLoading(true);
      const data = await getCursos();
      setCursos(data.data); 
    } catch (e) {
      setError(e.message || "Error al cargar cursos");
    } finally {
      setLoading(false);
    }
  };

  const agregarCurso = async (formData) => {
    await crearCurso(formData);
    await cargarCursos();
  };

  const actualizarCurso = async (id, formData) => {
    await editarCurso(id, formData);
    await cargarCursos();
  };

  const borrarCurso = async (id) => {
    await eliminarCurso(id);
    await cargarCursos();
  };

  useEffect(() => {
    cargarCursos();
  }, []);

  return {
    cursos,
    loading,
    error,
    recargar: cargarCursos,
    agregarCurso,
    actualizarCurso,
    borrarCurso,
  };
};

