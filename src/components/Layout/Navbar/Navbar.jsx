import { Link, NavLink, useNavigate } from 'react-router'
import { useAuth } from '../../../context/AuthContext'
import './Navbar.css'

export default function Navbar() {
  const { token, login, isAdmin, signOut } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    signOut()
    navigate('/connexion')
  }

  return (
    <header className="navbar">
      <Link to="/" className="logo">CyberConf</Link>
      <nav>
        <NavLink to="/" end>Accueil</NavLink>
        {isAdmin && <NavLink to="/admin/conferences">Admin conférences</NavLink>}
        {isAdmin && <NavLink to="/admin/utilisateurs">Admin utilisateurs</NavLink>}
        {token ? (
          <button className="secondary" onClick={handleLogout}>Déconnexion ({login})</button>
        ) : (
          <NavLink to="/connexion">Connexion</NavLink>
        )}
      </nav>
    </header>
  )
}
