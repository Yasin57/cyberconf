import { request } from './api'

export const getConferences = () => request('/conferences')
export const getConference = (id) => request(`/conference/${id}`)
export const createConference = (body) => request('/conference', { method: 'POST', body })
export const updateConference = (id, body) => request(`/conference/${id}`, { method: 'PATCH', body })
export const deleteConference = (id) => request(`/conference/${id}`, { method: 'DELETE' })
