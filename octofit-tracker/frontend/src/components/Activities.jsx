import { useEffect, useState } from 'react'
import { normalizeCollectionResponse } from './api'

const ACTIVITIES_ENDPOINT = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/activities/`
  : 'http://localhost:8000/api/activities/'

const formatDate = (value) => {
  if (!value) {
    return '-'
  }

  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) {
    return String(value)
  }

  return parsed.toLocaleDateString()
}

function Activities() {
  const [activities, setActivities] = useState([])
  const [meta, setMeta] = useState(null)
  const [endpoint, setEndpoint] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      try {
        setLoading(true)
        const response = await fetch(ACTIVITIES_ENDPOINT)

        if (!response.ok) {
          throw new Error(`Request failed (${response.status}) for ${ACTIVITIES_ENDPOINT}`)
        }

        const payload = await response.json()
        const result = normalizeCollectionResponse(payload, ['activities'])

        if (!isMounted) {
          return
        }

        setActivities(result.items)
        setMeta(result.meta)
        setEndpoint(ACTIVITIES_ENDPOINT)
        setError('')
      } catch (err) {
        if (!isMounted) {
          return
        }

        setError(err instanceof Error ? err.message : 'Unable to load activities')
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
      <h2 className="h4 mb-3">Activities</h2>
      {loading && <p className="text-muted mb-0">Loading activities...</p>}
      {!loading && error && <div className="alert alert-danger mb-0">{error}</div>}
      {!loading && !error && (
        <>
          <p className="text-muted small mb-3">Source: {endpoint}</p>
          {meta && <p className="text-muted small mb-3">Page: {meta.page ?? '-'} | Total: {meta.total ?? meta.count ?? activities.length}</p>}
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Type</th>
                  <th>Duration (min)</th>
                  <th>Distance (km)</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((activity) => (
                  <tr key={activity._id ?? `${activity.userName}-${activity.date}`}>
                    <td>{activity.userName ?? '-'}</td>
                    <td>{activity.type ?? '-'}</td>
                    <td>{activity.durationMinutes ?? '-'}</td>
                    <td>{activity.distanceKm ?? '-'}</td>
                    <td>{formatDate(activity.date)}</td>
                  </tr>
                ))}
                {activities.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center text-muted">No activities found.</td>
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

export default Activities