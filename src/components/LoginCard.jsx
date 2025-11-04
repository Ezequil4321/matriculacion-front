import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUsuario } from "../api/services/auth";

export default function LoginCard() {
  const [form, setForm] = useState({ correo: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUsuario(form);
      localStorage.setItem("token", data.token);
      navigate("/alumnos");
    } catch (err) {
      setError("Credenciales incorrectas");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input type="email" name="correo" placeholder="Correo" onChange={handleChange} />
        <input type="password" name="password" placeholder="Contraseña" onChange={handleChange} />
        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
}
