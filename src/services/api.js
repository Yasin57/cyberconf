const API_URL = '/api' // seul endroit où l'URL de l'API est définie
const UNREACHABLE = 'Le serveur est injoignable. Vérifiez que l’API est démarrée.'

const MESSAGES = {
  INVALID_CREDENTIALS: 'Identifiant ou mot de passe incorrect.',
  USER_ALREADY_EXISTS: 'Ce login est déjà utilisé.',
  CANNOT_MODIFY_SELF: 'Vous ne pouvez pas changer votre propre type.',
  ADMIN_REQUIRED: 'Accès réservé aux administrateurs.',
  CONFERENCE_NOT_FOUND: 'Conférence introuvable.',
  USER_NOT_FOUND: 'Cet utilisateur n’existe plus.',
  PAYLOAD_TOO_LARGE: 'Image trop lourde (requête de plus de 3 Mo).',
  VALIDATION_ERROR: 'Certains champs sont manquants ou invalides.',
  INTERNAL_ERROR: 'Erreur du serveur, réessayez plus tard.',
  DATABASE_UNAVAILABLE: 'Base de données indisponible, réessayez plus tard.',
}

export class ApiError extends Error {
  constructor(status, code, message, details = []) {
    super(message)
    this.status = status
    this.code = code
    this.details = details
  }
}

// Fonctions fournies par AuthContext pour réagir aux 401 et 403
let handlers = {}
export function setAuthHandlers(newHandlers) {
  handlers = newHandlers
}

export async function request(path, { method = 'GET', body } = {}) {
  const headers = {}
  // localStorage : stockage du navigateur, conservé après rechargement
  const token = localStorage.getItem('token')
  if (token) headers.Authorization = `Bearer ${token}`
  if (body) headers['Content-Type'] = 'application/json'

  let response
  try {
    response = await fetch(API_URL + path, { method, headers, body: body && JSON.stringify(body) })
  } catch {
    throw new ApiError(0, 'NETWORK', UNREACHABLE)
  }

  const data = await response.json().catch(() => null)
  if (response.ok) return data

  if (response.status === 401 && path !== '/login') handlers.onUnauthorized?.()
  if (response.status === 403) handlers.onForbidden?.()

  // Sans code d'erreur, la réponse vient du proxy : l'API est éteinte
  const code = data?.code ?? (response.status === 413 ? 'PAYLOAD_TOO_LARGE' : 'NETWORK')
  const message = MESSAGES[code] ?? data?.message ?? UNREACHABLE
  throw new ApiError(response.status, code, message, data?.details)
}
