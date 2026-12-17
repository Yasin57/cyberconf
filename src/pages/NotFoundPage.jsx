import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <>
      <h1>404 : page introuvable</h1>
      <p>Cette page ou cette conférence n’existe pas.</p>
      <Link to="/">Retour à l’accueil</Link>
    </>
  )
}
