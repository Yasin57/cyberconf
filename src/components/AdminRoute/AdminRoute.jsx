import { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router'
import Loader from '../shared/Loader/Loader'
import Message from '../shared/Message/Message'
import { useAuth } from '../../context/AuthContext'

export default function AdminRoute() {
  const { token, isAdmin, adminError } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!token) navigate('/connexion')
    else if (isAdmin === false) navigate('/')
  }, [token, isAdmin, navigate])

  if (adminError) return <Message type="error">{adminError.message}</Message>
  if (!token || !isAdmin) return <Loader />
  return <Outlet />
}
