// Context : partage la session avec tous les composants sans passer par les props
import { createContext, useContext, useEffect, useState } from 'react'
// useNavigate : permet de changer de page depuis le code
import { useNavigate } from 'react-router-dom'
import * as authService from '../services/authService'
import { setAuthHandlers } from '../services/api'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [login, setLogin] = useState(() => localStorage.getItem('login'))
  const [isAdmin, setIsAdmin] = useState(null) // null = pas encore vérifié
  const [adminError, setAdminError] = useState(null)
  const [expired, setExpired] = useState(false)
  const navigate = useNavigate()

  function clearSession() {
    localStorage.removeItem('token')
    localStorage.removeItem('login')
    setToken(null)
    setLogin(null)
    setIsAdmin(null)
    setAdminError(null)
  }

  useEffect(() => {
    setAuthHandlers({
      onUnauthorized: () => {
        clearSession()
        setExpired(true)
        navigate('/connexion')
      },
      onForbidden: () => setIsAdmin(false),
    })
  }, [navigate])

  useEffect(() => {
    if (!token) return
    let cancelled = false // ignore la réponse si le token a changé entre-temps
    authService
      .checkAdmin()
      .then((data) => !cancelled && setIsAdmin(data.isAdmin))
      .catch((error) => !cancelled && setAdminError(error))
    return () => {
      cancelled = true
    }
  }, [token])

  async function signIn(id, password) {
    const newToken = await authService.login(id, password)
    localStorage.setItem('token', newToken)
    localStorage.setItem('login', id)
    setExpired(false)
    setIsAdmin(null)
    setAdminError(null)
    setLogin(id)
    setToken(newToken)
  }

  function signOut() {
    setExpired(false)
    clearSession()
  }

  const value = { token, login, isAdmin, adminError, expired, signIn, signOut }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
