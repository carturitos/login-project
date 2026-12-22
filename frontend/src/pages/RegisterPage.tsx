import { useState, type SubmitEvent } from "react";
import { Link } from "react-router";
import { formatoEmail } from "../utils/validaciones";

function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!nombre) {
      setError('El nombre no puede estar vacío');
      return;
    }
    if (nombre.length > 50) {
      setError('El nombre no puede tener más de 50 caracteres');
      return;
    }
    if (!formatoEmail.test(email)) {
      setError('El correo no es válido');
      return;
    }
    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres');
      return;
    }
    setError('');
  }

  return (
    <>
      <h2>Registro</h2>
      <form noValidate onSubmit={handleSubmit}>

        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p role="alert">{error}</p>}
        <button type="submit">Registrarse</button>

      </form>
      <Link to="/login">¿Ya tienes cuenta? Inicia sesión</Link>
    </>
  )
}


export default RegisterPage
