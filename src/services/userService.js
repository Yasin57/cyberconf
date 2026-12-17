import { request } from './api'

export const getUsers = () => request('/users')
export const changeUserType = (id, newType) =>
  request(`/usertype/${encodeURIComponent(id)}`, { method: 'PATCH', body: { newType } })
