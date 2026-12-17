import ConferenceCard from './ConferenceCard/ConferenceCard'
import Loader from '../shared/Loader/Loader'
import Message from '../shared/Message/Message'
import { useFetch } from '../../hooks/useFetch'
import { getConferences } from '../../services/conferenceService'
import './Home.css'

export default function HomePage() {
  const { data: conferences, loading, error } = useFetch(getConferences)

  if (loading) return <Loader />
  if (error) return <Message type="error">{error.message}</Message>

  return (
    <>
      <title>Les conférences · CyberConf</title>
      <h1>Les conférences</h1>
      {conferences.length === 0 && <p>Aucune conférence pour le moment.</p>}
      <div className="grid">
        {conferences.map((conference) => (
          <ConferenceCard key={conference.id} conference={conference} />
        ))}
      </div>
    </>
  )
}
