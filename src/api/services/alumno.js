import { request } from "../http";

// Obtener todos los alumnos
export const getAlumnos = () => request("/api/alumnos");

// Obtener un alumno por ID
export const getAlumnoById = (id) =>
  request(`/api/alumnos/${id}`);

// Crear un nuevo alumno
export const crearAlumno = (data) =>
  request("/api/alumnos", {
    method: "POST",
    body: JSON.stringify(data),
  });

// Editar un alumno existente
export const editarAlumno = (id, data) =>
  request(`/api/alumnos/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

// Eliminar un alumno
export const eliminarAlumno = (id) =>
  request(`/api/alumnos/${id}`, {
    method: "DELETE",
  });