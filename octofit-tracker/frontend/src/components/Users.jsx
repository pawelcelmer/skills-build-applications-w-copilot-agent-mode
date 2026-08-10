import { useEffect, useState } from 'react'
import { normalizeCollectionResponse } from './api'

const USERS_ENDPOINT = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/users/`
  : 'http://localhost:8000/api/users/'

function Users() {
  const [users, setUsers] = useState([])
  const [meta, setMeta] = useState(null)
  const [endpoint, setEndpoint] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      try {
        setLoading(true)
        const response = await fetch(USERS_ENDPOINT)

        if (!response.ok) {
          throw new Error(`Request failed (${response.status}) for ${USERS_ENDPOINT}`)
        }

        const payload = await response.json()
        const result = normalizeCollectionResponse(payload, ['users'])

        if (!isMounted) {
          return
        }

        setUsers(result.items)
        setMeta(result.meta)
        setEndpoint(USERS_ENDPOINT)
        setError('')
      } catch (err) {
        if (!isMounted) {
          return
        }

        setError(err instanceof Error ? err.message : 'Unable to load users')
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
      <h2 className="h4 mb-3">Users</h2>
      {loading && <p className="text-muted mb-0">Loading users...</p>}
      {!loading && error && <div className="alert alert-danger mb-0">{error}</div>}
      {!loading && !error && (
        <>
          <p className="text-muted small mb-3">Source: {endpoint}</p>
          {meta && <p className="text-muted small mb-3">Page: {meta.page ?? '-'} | Total: {meta.total ?? meta.count ?? users.length}</p>}
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Fitness Level</th>
                  <th>City</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id ?? user.email ?? `${user.name}-${user.city}`}>
                    <td>{user.name ?? '-'}</td>
                    <td>{user.email ?? '-'}</td>
                    <td>{user.age ?? '-'}</td>
                    <td>{user.fitnessLevel ?? '-'}</td>
                    <td>{user.city ?? '-'}</td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center text-muted">No users found.</td>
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

export default Users