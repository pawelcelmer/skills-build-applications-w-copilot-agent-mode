import { useEffect, useState } from 'react'
import { normalizeCollectionResponse } from './api'

const TEAMS_ENDPOINT = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/teams/`
  : 'http://localhost:8000/api/teams/'

function Teams() {
  const [teams, setTeams] = useState([])
  const [meta, setMeta] = useState(null)
  const [endpoint, setEndpoint] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      try {
        setLoading(true)
        const response = await fetch(TEAMS_ENDPOINT)

        if (!response.ok) {
          throw new Error(`Request failed (${response.status}) for ${TEAMS_ENDPOINT}`)
        }

        const payload = await response.json()
        const result = normalizeCollectionResponse(payload, ['teams'])

        if (!isMounted) {
          return
        }

        setTeams(result.items)
        setMeta(result.meta)
        setEndpoint(TEAMS_ENDPOINT)
        setError('')
      } catch (err) {
        if (!isMounted) {
          return
        }

        setError(err instanceof Error ? err.message : 'Unable to load teams')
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
      <h2 className="h4 mb-3">Teams</h2>
      {loading && <p className="text-muted mb-0">Loading teams...</p>}
      {!loading && error && <div className="alert alert-danger mb-0">{error}</div>}
      {!loading && !error && (
        <>
          <p className="text-muted small mb-3">Source: {endpoint}</p>
          {meta && <p className="text-muted small mb-3">Page: {meta.page ?? '-'} | Total: {meta.total ?? meta.count ?? teams.length}</p>}
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Sport</th>
                  <th>Members</th>
                  <th>Goal</th>
                </tr>
              </thead>
              <tbody>
                {teams.map((team) => (
                  <tr key={team._id ?? team.name}>
                    <td>{team.name ?? '-'}</td>
                    <td>{team.sport ?? '-'}</td>
                    <td>{Array.isArray(team.members) && team.members.length > 0 ? team.members.join(', ') : '-'}</td>
                    <td>{team.goal ?? '-'}</td>
                  </tr>
                ))}
                {teams.length === 0 && (
                  <tr>
                    <td colSpan={4} className="text-center text-muted">No teams found.</td>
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

export default Teams