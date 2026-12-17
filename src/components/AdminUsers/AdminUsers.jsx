import { useState } from 'react'
import Loader from '../shared/Loader/Loader'
import Message from '../shared/Message/Message'
import { useAuth } from '../../context/AuthContext'
import { useFetch } from '../../hooks/useFetch'
import { changeUserType, getUsers } from '../../services/userService'
import './AdminUsers.css'

export default function AdminUsersPage() {
  const { data: users, loading, error, reload } = useFetch(getUsers)
  const { login } = useAuth()
  const [busyId, setBusyId] = useState(null)
  const [actionError, setActionError] = useState('')

  async function toggleType(user) {
    setBusyId(user.id)
    setActionError('')
    try {
      await changeUserType(user.id, user.type === 'admin' ? 'user' : 'admin')
    } catch (err) {
      setActionError(err.message)
    } finally {
      setBusyId(null)
      reload()
    }
  }

  if (loading) return <Loader />
  if (error) return <Message type="error">{error.message}</Message>

  return (
    <>
      <h1>Gestion des utilisateurs</h1>
      <Message type="error">{actionError}</Message>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>Login</th><th>Type</th><th>Action</th></tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.type}</td>
                <td>
                  <button onClick={() => toggleType(user)}
                    disabled={user.id === login || busyId !== null}>
                    {user.type === 'admin' ? 'Retirer les droits admin' : 'Passer admin'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
