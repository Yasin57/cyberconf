import { useState } from 'react'
import ConferenceForm from '../components/ConferenceForm'
import Loader from '../components/Loader'
import Message from '../components/Message'
import { useFetch } from '../hooks/useFetch'
import * as service from '../services/conferenceService'
import { formatDate } from '../utils/date'

export default function AdminConferencesPage() {
  const { data: conferences, loading, error, reload } = useFetch(service.getConferences)
  const [editor, setEditor] = useState(null) // null = formulaire fermé
  const [success, setSuccess] = useState('')
  const [actionError, setActionError] = useState('')
  const [busy, setBusy] = useState(false)

  function openEditor(conference) {
    setSuccess('')
    setActionError('')
    setEditor({ conference })
  }

  async function handleEdit(id) {
    setBusy(true)
    try {
      openEditor(await service.getConference(id))
    } catch (err) {
      setActionError(err.message)
      reload()
    } finally {
      setBusy(false)
    }
  }

  // Les erreurs sont attrapées par ConferenceForm
  async function handleSave(body) {
    const { conference } = editor
    if (conference) await service.updateConference(conference.id, body)
    else await service.createConference(body)
    setEditor(null)
    setSuccess(conference ? 'Conférence modifiée.' : 'Conférence créée.')
    reload()
  }

  async function handleDelete({ id, title }) {
    if (!window.confirm(`Supprimer « ${title} » ?`)) return
    setBusy(true)
    setSuccess('')
    setActionError('')
    try {
      await service.deleteConference(id)
      setSuccess('Conférence supprimée.')
    } catch (err) {
      setActionError(err.message)
    } finally {
      setBusy(false)
      reload()
    }
  }

  if (loading) return <Loader />
  if (error) return <Message type="error">{error.message}</Message>

  return (
    <>
      <h1>Gestion des conférences</h1>
      <Message type="success">{success}</Message>
      <Message type="error">{actionError}</Message>
      {editor ? (
        <ConferenceForm key={editor.conference?.id ?? 'new'} conference={editor.conference}
          onSubmit={handleSave} onCancel={() => setEditor(null)} />
      ) : (
        <button onClick={() => openEditor(null)}>Ajouter une conférence</button>
      )}
      <ul className="admin-list">
        {conferences.map((conference) => (
          <li key={conference.id}>
            <span><strong>{conference.title}</strong><br />{formatDate(conference.date)}</span>
            <div className="row">
              <button className="secondary" disabled={busy || Boolean(editor)}
                onClick={() => handleEdit(conference.id)}>Modifier</button>
              <button className="danger" disabled={busy || Boolean(editor)}
                onClick={() => handleDelete(conference)}>Supprimer</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
