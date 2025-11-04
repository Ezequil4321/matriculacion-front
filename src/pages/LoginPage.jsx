import React, { useState } from "react";
import { loginUsuario } from "../api/services/auth";
import LoginCard from "../components/LoginCard";

export default function LoginPage() {
  const [error, setError] = useState("");

  const handleLogin = async (credenciales) => {
    try {
      const res = await loginUsuario(credenciales);
      console.log("Login exitoso:", res);
      // Podés guardar token, redirigir, etc.
    } catch (err) {
      setError("Credenciales inválidas o error de conexión.");
    }
  };

  return (
    <div className="pagina-contenido">
      <h2>Iniciar Sesión</h2>
      <LoginCard onLogin={handleLogin} />
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}