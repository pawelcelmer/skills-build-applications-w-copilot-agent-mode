import { useEffect, useState } from 'react'
import { normalizeCollectionResponse } from './api'

const WORKOUTS_ENDPOINT = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/workouts/`
  : 'http://localhost:8000/api/workouts/'

function Workouts() {
  const [workouts, setWorkouts] = useState([])
  const [meta, setMeta] = useState(null)
  const [endpoint, setEndpoint] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      try {
        setLoading(true)
        const response = await fetch(WORKOUTS_ENDPOINT)

        if (!response.ok) {
          throw new Error(`Request failed (${response.status}) for ${WORKOUTS_ENDPOINT}`)
        }

        const payload = await response.json()
        const result = normalizeCollectionResponse(payload, ['workouts'])

        if (!isMounted) {
          return
        }

        setWorkouts(result.items)
        setMeta(result.meta)
        setEndpoint(WORKOUTS_ENDPOINT)
        setError('')
      } catch (err) {
        if (!isMounted) {
          return
        }

        setError(err instanceof Error ? err.message : 'Unable to load workouts')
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
      <h2 className="h4 mb-3">Workouts</h2>
      {loading && <p className="text-muted mb-0">Loading workouts...</p>}
      {!loading && error && <div className="alert alert-danger mb-0">{error}</div>}
      {!loading && !error && (
        <>
          <p className="text-muted small mb-3">Source: {endpoint}</p>
          {meta && <p className="text-muted small mb-3">Page: {meta.page ?? '-'} | Total: {meta.total ?? meta.count ?? workouts.length}</p>}
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Difficulty</th>
                  <th>Duration (min)</th>
                  <th>Focus</th>
                  <th>Equipment</th>
                </tr>
              </thead>
              <tbody>
                {workouts.map((workout) => (
                  <tr key={workout._id ?? workout.name}>
                    <td>{workout.name ?? '-'}</td>
                    <td>{workout.difficulty ?? '-'}</td>
                    <td>{workout.durationMinutes ?? '-'}</td>
                    <td>{workout.focus ?? '-'}</td>
                    <td>{Array.isArray(workout.equipment) && workout.equipment.length > 0 ? workout.equipment.join(', ') : '-'}</td>
                  </tr>
                ))}
                {workouts.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center text-muted">No workouts found.</td>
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

export default Workouts