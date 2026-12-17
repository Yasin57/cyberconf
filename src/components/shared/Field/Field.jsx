import './Field.css'

// Champ de formulaire avec l'erreur de validation affichée en dessous
// ...props : récupère toutes les autres props et les transmet au champ
export default function Field({ label, name, errors, as: Tag = 'input', ...props }) {
  const error = errors?.find((detail) => detail.field === name)
  return (
    <label className="field">
      <span>{label}</span>
      <Tag name={name} aria-invalid={Boolean(error)} {...props} />
      {error && <small className="field-error">{error.message}</small>}
    </label>
  )
}
