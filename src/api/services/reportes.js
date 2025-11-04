import { request } from "../http";

export const getReporteInscripciones = () =>
  request("/api/reportes/inscripciones");

export const getReporteCursos = () =>
  request("/api/reportes/cursos");

export const getAlumnosPorCursoReporte = (id) =>
  request(`/api/reportes/curso/${id}/alumnos`);

export const getCursosPorAlumnoReporte = (id) =>
  request(`/api/reportes/alumno/${id}/cursos`);
