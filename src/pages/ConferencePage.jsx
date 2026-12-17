import { useCallback } from 'react'
// useParams : lit les paramètres de l'URL (ici :id)
import { useParams } from 'react-router-dom'
import Loader from '../components/Loader'
import Message from '../components/Message'
import NotFoundPage from './NotFoundPage'
import { useFetch } from '../hooks/useFetch'
import { getConference } from '../services/conferenceService'
import { formatDate } from '../utils/date'

export default function ConferencePage() {
  const { id } = useParams()
  const fetcher = useCallback(() => getConference(id), [id])
  const { data: conference, loading, error } = useFetch(fetcher)

  if (loading) return <Loader />
  if (error?.status === 404) return <NotFoundPage />
  if (error) return <Message type="error">{error.message}</Message>

  const { title, date, duration, img, content, osMap, speakers, stakeholders, design } = conference
  const address = [osMap?.addressl1, osMap?.addressl2,
    [osMap?.postalCode, osMap?.city].filter(Boolean).join(' ')].filter(Boolean)
  // Variables CSS : les couleurs de la conférence sont réutilisées dans index.css
  const colors = { '--main': design?.mainColor, '--second': design?.secondColor }

  return (
    <article className="conference" style={colors}>
      <header>
        <h1>{title}</h1>
        <p>{formatDate(date)}{duration && ` (durée : ${duration} h)`}</p>
      </header>
      <img src={img} alt={title} />
      <p className="content">{content}</p>
      {address.length > 0 && (
        <section>
          <h2>Adresse</h2>
          <address>{address.map((line, i) => <div key={i}>{line}</div>)}</address>
        </section>
      )}
      {speakers?.length > 0 && (
        <section>
          <h2>Intervenants</h2>
          <ul>
            {speakers.map((s) => <li key={s._id}>{s.firstname} {s.lastname}</li>)}
          </ul>
        </section>
      )}
      {stakeholders?.length > 0 && (
        <section>
          <h2>Parties prenantes</h2>
          <ul>
            {stakeholders.map((s) => (
              <li key={s._id}>
                {s.img && <img className="avatar" src={s.img} alt="" />}
                {s.firstname} {s.lastname}{s.job && `, ${s.job}`}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
