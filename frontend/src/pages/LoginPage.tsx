import { Link } from "react-router"

function LoginPage() {
  return (
    <>
      <h2>Login</h2>
      <Link to="/register">¿No tienes cuenta? Regístrate</Link>
    </>
  )
}

export default LoginPage