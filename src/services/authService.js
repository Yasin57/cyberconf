import { request } from './api'

export const signup = (id, password) => request('/signup', { method: 'POST', body: { id, password } })
export const login = (id, password) => request('/login', { method: 'POST', body: { id, password } })
export const checkAdmin = () => request('/isadmin')
