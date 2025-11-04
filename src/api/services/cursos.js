import { request } from "../http";

// Obtener todos los cursos
export const getCursos = () => request("/api/cursos");

// Obtener curso por ID
export const getCursoById = (id) => request(`/api/cursos/${id}`);

// Crear curso
export const crearCurso = (data) =>
  request("/api/cursos", {
    method: "POST",
    body: JSON.stringify(data),
  });

// Editar curso
export const editarCurso = (id, data) =>
  request(`/api/cursos/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

// Eliminar curso
export const eliminarCurso = (id) =>
  request(`/api/cursos/${id}`, {
    method: "DELETE",
  });
