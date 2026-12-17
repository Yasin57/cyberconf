import { useEffect, useState } from 'react'

// fetcher : fonction d'un service ; param : son argument éventuel (ex. l'id)
export function useFetch(fetcher, param) {
  const [state, setState] = useState({ data: null, error: null, loading: true })
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let cancelled = false
    fetcher(param)
      .then((data) => !cancelled && setState({ data, error: null, loading: false }))
      .catch((error) => !cancelled && setState({ data: null, error, loading: false }))
    return () => {
      cancelled = true
    }
  }, [fetcher, param, version])

  const reload = () => setVersion((previous) => previous + 1)
  return { ...state, reload }
}
