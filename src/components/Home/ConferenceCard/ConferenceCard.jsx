import { Link } from 'react-router'
import { formatDate } from '../../../utils/date'
import './ConferenceCard.css'

export default function ConferenceCard({ conference }) {
  const { id, title, date, description, img, design } = conference
  const isIaConference = title === 'IA et cybersécurité : attaquer, défendre, réguler'

  return (
    <Link to={`/conferences/${id}`} className="card" style={{ borderTopColor: design?.mainColor }}>
      <div className="card-image">
        <img src={img} alt="" className={isIaConference ? 'image-ia' : undefined} />
      </div>
      <div className="card-body">
        <h2>{title}</h2>
        <time dateTime={date}>{formatDate(date)}</time>
        <p>{description}</p>
        <span className="card-link">
          Voir la fiche
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  )
}
