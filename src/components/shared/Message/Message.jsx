import './Message.css'

export default function Message({ type, children }) {
  if (!children) return null
  return <p className={`message ${type}`} role="alert">{children}</p>
}
