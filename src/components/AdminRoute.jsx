// Navigate redirige, Outlet affiche la route enfant
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Loader from './Loader'
import Message from './Message'

export default function AdminRoute() {
  const { token, isAdmin, adminError } = useAuth()

  if (!token) return <Navigate to="/connexion" replace />
  if (adminError) return <Message type="error">{adminError.message}</Message>
  if (isAdmin === null) return <Loader />
  if (!isAdmin) return <Navigate to="/" replace />
  return <Outlet />
}
