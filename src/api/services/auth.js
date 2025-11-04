import { request } from "../http";

// Login usuario
export const loginUsuario = (data) =>
  request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });

// Registrar usuario
export const registrarUsuario = (data) =>
  request("/api/auth/registrar", {
    method: "POST",
    body: JSON.stringify(data),
  });
