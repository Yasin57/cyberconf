import { Link } from 'react-router-dom'
import { formatDate } from '../utils/date'

export default function ConferenceCard({ conference }) {
  const { id, title, date, description, img, design } = conference
  return (
    <Link to={`/conferences/${id}`} className="card" style={{ borderTopColor: design?.mainColor }}>
      <img src={img} alt="" />
      <div className="card-body">
        <h2>{title}</h2>
        <time dateTime={date}>{formatDate(date)}</time>
        <p>{description}</p>
      </div>
    </Link>
  )
}
