import { useState } from 'react'
import { useNavigate } from 'react-router'
import Field from '../shared/Field/Field'
import Message from '../shared/Message/Message'
import { useAuth } from '../../context/AuthContext'
import { signup } from '../../services/authService'
import './Login.css'

export default function LoginPage() {
  const [isSignup, setIsSignup] = useState(false)
  const [form, setForm] = useState({ id: '', password: '' })
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState('')
  const [sending, setSending] = useState(false)
  const { signIn, expired } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  function switchMode() {
    setIsSignup(!isSignup)
    setError(null)
    setSuccess('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSending(true)
    setError(null)
    setSuccess('')
    try {
      if (isSignup) {
        await signup(form.id, form.password)
        setIsSignup(false)
        setSuccess('Compte créé, vous pouvez vous connecter.')
      } else {
        await signIn(form.id, form.password)
        navigate('/')
      }
    } catch (err) {
      setError(err)
    } finally {
      setSending(false)
    }
  }

  return (
    <form className="panel narrow" onSubmit={handleSubmit} noValidate>
      <h1>{isSignup ? 'Inscription' : 'Connexion'}</h1>
      {expired && <Message type="error">Votre session a expiré, reconnectez-vous.</Message>}
      <Message type="success">{success}</Message>
      <Message type="error">{error?.message}</Message>
      <Field label="Identifiant" name="id" autoComplete="username" errors={error?.details}
        value={form.id} onChange={handleChange} />
      <Field label="Mot de passe" name="password" type="password" errors={error?.details}
        autoComplete={isSignup ? 'new-password' : 'current-password'}
        value={form.password} onChange={handleChange} />
      <button disabled={sending}>
        {sending ? 'Envoi…' : isSignup ? 'Créer mon compte' : 'Se connecter'}
      </button>
      <button type="button" className="link" onClick={switchMode} disabled={sending}>
        {isSignup ? 'J’ai déjà un compte' : 'Créer un compte'}
      </button>
    </form>
  )
}
