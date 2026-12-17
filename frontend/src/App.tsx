import { Routes, Route } from "react-router"
import LoginPage from "./pages/LoginPage"
import PerfilPage from "./pages/PerfilPage"
import RegisterPage from "./pages/RegisterPage"

function App() {

  return (
    <>
      <h1>Login Project</h1>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/perfil" element={<PerfilPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </>
  )
}

export default App
