export default function SpeakerFields({ speakers, onChange, errors }) {
  const speakerErrors = errors.filter((detail) => detail.field.startsWith('speakers'))

  function addSpeaker() {
    // crypto.randomUUID : génère un identifiant unique, utilisé comme key
    onChange([...speakers, { key: crypto.randomUUID(), firstname: '', lastname: '' }])
  }

  function updateSpeaker(key, field, value) {
    onChange(speakers.map((s) => (s.key === key ? { ...s, [field]: value } : s)))
  }

  return (
    <fieldset>
      <legend>Intervenants</legend>
      {speakers.map((speaker) => (
        <div className="row" key={speaker.key}>
          <input aria-label="Prénom" placeholder="Prénom" value={speaker.firstname}
            onChange={(e) => updateSpeaker(speaker.key, 'firstname', e.target.value)} />
          <input aria-label="Nom" placeholder="Nom" value={speaker.lastname}
            onChange={(e) => updateSpeaker(speaker.key, 'lastname', e.target.value)} />
          <button type="button" className="danger"
            onClick={() => onChange(speakers.filter((s) => s.key !== speaker.key))}>
            Retirer
          </button>
        </div>
      ))}
      {speakerErrors.length > 0 && (
        <small className="field-error">
          Chaque intervenant doit avoir un prénom et un nom valides.
        </small>
      )}
      <button type="button" className="secondary" onClick={addSpeaker}>Ajouter un intervenant</button>
    </fieldset>
  )
}
