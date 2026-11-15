import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './auth/ProtectedRoute'
import { useAuth } from './auth/useAuth'
import Cadastro from './pages/Cadastro'
import LojaExemplo from './pages/LojaExemplo'
import Login from './pages/Login'
import Medidas from './pages/Medidas'
import NotFound from './pages/NotFound'

/** "/" leva para /medidas (logado) ou /login. */
function RedirecionarRaiz() {
  const { autenticado } = useAuth()
  return <Navigate to={autenticado ? '/medidas' : '/login'} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RedirecionarRaiz />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route
        path="/medidas"
        element={
          <ProtectedRoute>
            <Medidas />
          </ProtectedRoute>
        }
      />
      <Route path="/loja-exemplo" element={<LojaExemplo />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
