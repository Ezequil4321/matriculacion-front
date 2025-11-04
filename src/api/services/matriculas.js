import { request } from "../http";

// Inscribir alumno
export const matricularAlumno = (data) =>
  request("/api/inscripciones/matricular", {
    method: "POST",
    body: JSON.stringify(data),
  });

// Reporte: cursos por alumno
export const getCursosPorAlumno = (id) =>
  request(`/api/inscripciones/reporte/cursos-por-alumno/${id}`);

// Reporte: alumnos por curso
export const getAlumnosPorCurso = (id) =>
  request(`/api/inscripciones/reporte/alumnos-por-curso/${id}`);

// Obtener inscripciones por curso (no es lo mismo que reporte)
export const getInscripcionesPorCurso = (cursoId) =>
  request(`/api/inscripciones/por-curso/${cursoId}`);

// Obtener inscripciones por alumno (no es lo mismo que reporte)
export const getInscripcionesPorAlumno = (alumnoId) =>
  request(`/api/inscripciones/por-alumno/${alumnoId}`);

// Eliminar inscripción
export const eliminarInscripcion = (id) =>
  request(`/api/inscripciones/${id}`, {
    method: "DELETE",
  });
