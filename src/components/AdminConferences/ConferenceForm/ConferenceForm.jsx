import { useState } from 'react'
import Field from '../../shared/Field/Field'
import Message from '../../shared/Message/Message'
import SpeakerFields from '../SpeakerFields/SpeakerFields'
import { toInputDate } from '../../../utils/date'
import './ConferenceForm.css'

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
    addressl1: conference?.osMap?.addressl1 ?? '',
    addressl2: conference?.osMap?.addressl2 ?? '',
    postalCode: conference?.osMap?.postalCode ?? '',
    city: conference?.osMap?.city ?? '',
  })
  const [speakers, setSpeakers] = useState(
    () => conference?.speakers?.map((s) => ({ ...s, key: s._id ?? crypto.randomUUID() })) ?? [],
  )
  const [stakeholders, setStakeholders] = useState(
    () => conference?.stakeholders?.map((s) => ({ ...s, key: s._id ?? crypto.randomUUID() })) ?? [],
  )
  const [error, setError] = useState(null)
  const [sending, setSending] = useState(false)
  const errors = error?.details ?? []

  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name.replace('design.', '')]: value })
  }

  function addStakeholder() {
    setStakeholders([...stakeholders, {
      key: crypto.randomUUID(),
      firstname: '',
      lastname: '',
      job: '',
      img: '',
    }])
  }

  function updateStakeholder(key, field, value) {
    setStakeholders(stakeholders.map((person) =>
      person.key === key ? { ...person, [field]: value } : person,
    ))
  }

  function removeStakeholder(key) {
    setStakeholders(stakeholders.filter((person) => person.key !== key))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSending(true)
    setError(null)
    const {
      mainColor, secondColor, duration, date,
      addressl1, addressl2, postalCode, city,
      ...texts
    } = values
    const body = {
      ...texts,
      date: date ? new Date(date).toISOString() : '',
      design: { mainColor, secondColor },
      osMap: {
        ...(conference?.osMap ?? {}),
        addressl1, addressl2, postalCode, city,
      },
      speakers: speakers.map(({ firstname, lastname }) => ({ firstname, lastname })),
      stakeholders: stakeholders.map(({ firstname, lastname, job, img }) => ({
        firstname, lastname, job, img,
      })),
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
    <form className="panel" onSubmit={handleSubmit}>
      <h2>{conference ? 'Modifier la conférence' : 'Nouvelle conférence'}</h2>
      <Message type="error">{error?.message}</Message>
      <Field label="Titre" required {...field('title')} />
      <Field label="Date" type="datetime-local" required {...field('date')} />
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

      <fieldset>
        <legend>Adresse</legend>
        <Field label="Nom du lieu / établissement" {...field('addressl1')} />
        <Field label="Adresse (complément)" {...field('addressl2')} />
        <div className="row">
          <Field label="Code postal" {...field('postalCode')} />
          <Field label="Ville" {...field('city')} />
        </div>
      </fieldset>

      <SpeakerFields speakers={speakers} onChange={setSpeakers} errors={errors} />

      <fieldset>
        <legend>Parties prenantes</legend>
        {stakeholders.map((person) => (
          <div className="stakeholder-fields" key={person.key}>
            <div className="row">
              <input aria-label="Prénom de la partie prenante" placeholder="Prénom"
                value={person.firstname ?? ''}
                onChange={(event) => updateStakeholder(person.key, 'firstname', event.target.value)} />
              <input aria-label="Nom de la partie prenante" placeholder="Nom"
                value={person.lastname ?? ''}
                onChange={(event) => updateStakeholder(person.key, 'lastname', event.target.value)} />
            </div>
            <Field label="Fonction" value={person.job ?? ''}
              onChange={(event) => updateStakeholder(person.key, 'job', event.target.value)} />
            <Field label="Photo (URL, facultatif)" value={person.img ?? ''}
              onChange={(event) => updateStakeholder(person.key, 'img', event.target.value)} />
            <button type="button" className="danger"
              onClick={() => removeStakeholder(person.key)}>
              Retirer cette partie prenante
            </button>
          </div>
        ))}
        <button type="button" className="secondary" onClick={addStakeholder}>
          Ajouter une partie prenante
        </button>
      </fieldset>

      <div className="row">
        <button disabled={sending}>{sending ? 'Envoi…' : 'Enregistrer'}</button>
        <button type="button" className="secondary" onClick={onCancel} disabled={sending}>Annuler</button>
      </div>
    </form>
  )
}
