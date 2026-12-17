import { Link, useParams } from 'react-router'
import Loader from '../shared/Loader/Loader'
import Message from '../shared/Message/Message'
import NotFound from '../NotFound/NotFound'
import { useFetch } from '../../hooks/useFetch'
import { getConference } from '../../services/conferenceService'
import { formatDate } from '../../utils/date'
import './Conference.css'

export default function ConferencePage() {
  const { id } = useParams()
  const { data: conference, loading, error } = useFetch(getConference, id)

  if (loading) return <Loader />
  if (error?.status === 404) return <NotFound />
  if (error) return <Message type="error">{error.message}</Message>

  const { title, date, duration, img, content, osMap, speakers, stakeholders, design } = conference
  const address = [osMap?.addressl1, osMap?.addressl2,
    [osMap?.postalCode, osMap?.city].filter(Boolean).join(' ')].filter(Boolean)
  const headerStyle = { backgroundColor: design?.mainColor, borderColor: design?.secondColor }
  const titleStyle = { color: design?.mainColor, borderColor: design?.secondColor }

  return (
    <article className="conference">
      <title>{title}</title>
      <Link to="/" className="back-link">
        <span aria-hidden="true">←</span>
        Retour à l'accueil
      </Link>
      <header style={headerStyle}>
        <h1>{title}</h1>
        <p>{formatDate(date)}{duration && ` (durée : ${duration} h)`}</p>
      </header>
      <img src={img} alt={title} />
      <p className="content">{content}</p>
      {address.length > 0 && (
        <section>
          <h2 style={titleStyle}>Adresse</h2>
          <address>{address.map((line, i) => <div key={i}>{line}</div>)}</address>
        </section>
      )}
      {speakers?.length > 0 && (
        <section>
          <h2 style={titleStyle}>Intervenants</h2>
          <ul>
            {speakers.map((s) => <li key={s._id}>{s.firstname} {s.lastname}</li>)}
          </ul>
        </section>
      )}
      {stakeholders?.length > 0 && (
        <section>
          <h2 style={titleStyle}>Parties prenantes</h2>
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
