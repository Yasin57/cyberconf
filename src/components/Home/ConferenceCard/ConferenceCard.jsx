import { Link } from 'react-router'
import { formatDate } from '../../../utils/date'
import './ConferenceCard.css'

export default function ConferenceCard({ conference }) {
  const { id, title, date, description, img, design } = conference

  return (
    <Link to={`/conferences/${id}`} className="card" style={{ borderTopColor: design?.mainColor }}>
      <img src={img} alt="" />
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
