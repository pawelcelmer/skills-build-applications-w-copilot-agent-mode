import { useEffect, useState } from 'react'
import { normalizeCollectionResponse } from './api'

const LEADERBOARD_ENDPOINT = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/leaderboard/`
  : 'http://localhost:8000/api/leaderboard/'

function Leaderboard() {
  const [entries, setEntries] = useState([])
  const [meta, setMeta] = useState(null)
  const [endpoint, setEndpoint] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      try {
        setLoading(true)
        const response = await fetch(LEADERBOARD_ENDPOINT)

        if (!response.ok) {
          throw new Error(`Request failed (${response.status}) for ${LEADERBOARD_ENDPOINT}`)
        }

        const payload = await response.json()
        const result = normalizeCollectionResponse(payload, ['leaderboard'])

        if (!isMounted) {
          return
        }

        setEntries(result.items)
        setMeta(result.meta)
        setEndpoint(LEADERBOARD_ENDPOINT)
        setError('')
      } catch (err) {
        if (!isMounted) {
          return
        }

        setError(err instanceof Error ? err.message : 'Unable to load leaderboard')
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    load()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <section>
      <h2 className="h4 mb-3">Leaderboard</h2>
      {loading && <p className="text-muted mb-0">Loading leaderboard...</p>}
      {!loading && error && <div className="alert alert-danger mb-0">{error}</div>}
      {!loading && !error && (
        <>
          <p className="text-muted small mb-3">Source: {endpoint}</p>
          {meta && <p className="text-muted small mb-3">Page: {meta.page ?? '-'} | Total: {meta.total ?? meta.count ?? entries.length}</p>}
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Name</th>
                  <th>Points</th>
                  <th>Streak</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, index) => (
                  <tr key={entry._id ?? `${entry.name}-${entry.rank ?? index}`}>
                    <td>{entry.rank ?? index + 1}</td>
                    <td>{entry.name ?? '-'}</td>
                    <td>{entry.points ?? '-'}</td>
                    <td>{entry.streak ?? '-'}</td>
                  </tr>
                ))}
                {entries.length === 0 && (
                  <tr>
                    <td colSpan={4} className="text-center text-muted">No leaderboard entries found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}

export default Leaderboard