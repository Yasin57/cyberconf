import ConferenceCard from '../components/ConferenceCard'
import Loader from '../components/Loader'
import Message from '../components/Message'
import { useFetch } from '../hooks/useFetch'
import { getConferences } from '../services/conferenceService'

export default function HomePage() {
  const { data: conferences, loading, error } = useFetch(getConferences)

  if (loading) return <Loader />
  if (error) return <Message type="error">{error.message}</Message>

  return (
    <>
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
