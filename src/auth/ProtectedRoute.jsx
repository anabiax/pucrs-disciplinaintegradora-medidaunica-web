import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './useAuth'

/** Sem sessão válida, redireciona para /login guardando a rota de origem. */
export function ProtectedRoute({ children }) {
  const { autenticado } = useAuth()
  const location = useLocation()

  if (!autenticado) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}
