import { Link } from "react-router";

function RegisterPage() {
  return (
    <>
      <h2>Register</h2>
      <Link to="/login">¿Ya tienes cuenta? Inicia sesión</Link>
    </>
  )
}

export default RegisterPage