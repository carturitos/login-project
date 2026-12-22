import { useState, type SubmitEvent } from "react"
import { Link } from "react-router"
import { formatoEmail } from "../utils/validaciones"

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!formatoEmail.test(email)) {
      setError('El correo no es válido')
      return
    }
    if (!password) {
      setError('La contraseña no puede estar vacía')
      return
    }
    setError('')
  }

  return (
    <>
      <h2>Login</h2>
      <form noValidate onSubmit={handleSubmit}>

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
        <button type="submit">Ingresar</button>
          
      </form>
      <Link to="/register">¿No tienes cuenta? Regístrate</Link>
    </>
  )
}

export default LoginPage