import { request } from './api'

export const getUsers = () => request('/users')
// encodeURIComponent : protège les caractères spéciaux dans l'URL
export const changeUserType = (id, newType) =>
  request(`/usertype/${encodeURIComponent(id)}`, { method: 'PATCH', body: { newType } })
