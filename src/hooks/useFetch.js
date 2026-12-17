import { useCallback, useEffect, useState } from 'react'

// Hook personnalisé : gère les données, le chargement et l'erreur d'une requête GET.
// useCallback garde la même fonction d'un rendu à l'autre.
export function useFetch(fetcher) {
  const [state, setState] = useState({ data: null, error: null, loading: true })
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let cancelled = false
    fetcher()
      .then((data) => !cancelled && setState({ data, error: null, loading: false }))
      .catch((error) => !cancelled && setState({ data: null, error, loading: false }))
    return () => {
      cancelled = true
    }
  }, [fetcher, version])

  const reload = useCallback(() => setVersion((v) => v + 1), [])
  return { ...state, reload }
}
