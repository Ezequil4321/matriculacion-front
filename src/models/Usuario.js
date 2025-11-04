export const UsuarioSchema = {
  id: Number,
  nombre: String,
  correo: String,
  password: String, // no se devuelve en respuesta, solo en registro/login
};