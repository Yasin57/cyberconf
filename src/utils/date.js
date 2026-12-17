// toLocaleString : formate une date selon la langue
export const formatDate = (iso) =>
  new Date(iso).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })

// Convertit une date ISO au format attendu par <input type="datetime-local">
export function toInputDate(iso) {
  if (!iso) return ''
  const date = new Date(iso)
  // getTimezoneOffset : décalage en minutes avec l'heure universelle
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 16)
}
