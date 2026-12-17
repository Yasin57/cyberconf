import { useState } from 'react'
import ConferenceForm from './ConferenceForm/ConferenceForm'
import Loader from '../shared/Loader/Loader'
import Message from '../shared/Message/Message'
import { useFetch } from '../../hooks/useFetch'
import { deleteConference, createConference, getConference, getConferences, updateConference } from '../../services/conferenceService'
import { formatDate } from '../../utils/date'
import './AdminConferences.css'

export default function AdminConferencesPage() {
  const { data: conferences, loading, error, reload } = useFetch(getConferences)
  const [editor, setEditor] = useState(null) // null = formulaire fermé
  const [success, setSuccess] = useState('')
  const [actionError, setActionError] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirmId, setConfirmId] = useState(null) // suppression à confirmer

  function openEditor(conference) {
    setSuccess('')
    setActionError('')
    setEditor({ conference })
  }

  async function handleEdit(id) {
    setBusy(true)
    try {
      openEditor(await getConference(id))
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
    if (conference) await updateConference(conference.id, body)
    else await createConference(body)
    setEditor(null)
    setSuccess(conference ? 'Conférence modifiée.' : 'Conférence créée.')
    reload()
  }

  async function handleDelete(id) {
    setConfirmId(null)
    setBusy(true)
    setSuccess('')
    setActionError('')
    try {
      await deleteConference(id)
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
      <title>Admin conférences · CyberConf</title>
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
              {confirmId === conference.id ? (
                <>
                  <button className="danger" onClick={() => handleDelete(conference.id)}>
                    Confirmer la suppression
                  </button>
                  <button className="secondary" onClick={() => setConfirmId(null)}>Annuler</button>
                </>
              ) : (
                <button className="danger" disabled={busy || Boolean(editor)}
                  onClick={() => setConfirmId(conference.id)}>Supprimer</button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
