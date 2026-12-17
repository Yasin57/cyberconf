import { useState } from 'react'
import Field from '../../shared/Field/Field'
import Message from '../../shared/Message/Message'
import SpeakerFields from '../SpeakerFields/SpeakerFields'
import { toInputDate } from '../../../utils/date'
import './ConferenceForm.css'

// Sert à la création (conference = null) et à la modification
export default function ConferenceForm({ conference, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    title: conference?.title ?? '',
    date: toInputDate(conference?.date),
    description: conference?.description ?? '',
    content: conference?.content ?? '',
    img: conference?.img ?? '',
    duration: conference?.duration ?? '',
    mainColor: conference?.design?.mainColor ?? '#005470',
    secondColor: conference?.design?.secondColor ?? '#0092a3',
  })
  const [speakers, setSpeakers] = useState(
    () => conference?.speakers?.map((s) => ({ ...s, key: s._id ?? crypto.randomUUID() })) ?? [],
  )
  const [error, setError] = useState(null)
  const [sending, setSending] = useState(false)
  const errors = error?.details ?? []

  function handleChange(event) {
    const { name, value } = event.target
    // les noms "design.mainColor" correspondent aux champs d'erreur de l'API
    setValues({ ...values, [name.replace('design.', '')]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSending(true)
    setError(null)
    const { mainColor, secondColor, duration, date, ...texts } = values
    const body = {
      ...texts,
      date: date ? new Date(date).toISOString() : '',
      design: { mainColor, secondColor },
      speakers: speakers.map(({ firstname, lastname }) => ({ firstname, lastname })),
    }
    if (duration !== '' || conference?.duration) body.duration = String(duration)

    try {
      await onSubmit(body)
    } catch (err) {
      setError(err)
      setSending(false)
    }
  }

  const field = (name) => ({ name, errors, value: values[name], onChange: handleChange })

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <h2>{conference ? 'Modifier la conférence' : 'Nouvelle conférence'}</h2>
      <Message type="error">{error?.message}</Message>
      <Field label="Titre" {...field('title')} />
      <Field label="Date" type="datetime-local" {...field('date')} />
      <Field label="Durée en heures (facultatif)" type="number" min="0" step="0.5" {...field('duration')} />
      <Field label="Description courte" as="textarea" rows="2" {...field('description')} />
      <Field label="Contenu" as="textarea" rows="6" {...field('content')} />
      <Field label="Image (URL)" {...field('img')} />
      <div className="row">
        <Field label="Couleur principale" type="color" name="design.mainColor" errors={errors}
          value={values.mainColor} onChange={handleChange} />
        <Field label="Couleur secondaire" type="color" name="design.secondColor" errors={errors}
          value={values.secondColor} onChange={handleChange} />
      </div>
      <SpeakerFields speakers={speakers} onChange={setSpeakers} errors={errors} />
      <div className="row">
        <button disabled={sending}>{sending ? 'Envoi…' : 'Enregistrer'}</button>
        <button type="button" className="secondary" onClick={onCancel} disabled={sending}>Annuler</button>
      </div>
    </form>
  )
}
