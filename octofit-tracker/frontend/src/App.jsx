import './App.css'
import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import Activities from './components/Activities'
import Leaderboard from './components/Leaderboard'
import Teams from './components/Teams'
import Users from './components/Users'
import Workouts from './components/Workouts'
import { apiBaseUrl, isCodespaceConfigured } from './components/api'

function App() {
  return (
    <div className="container py-4 text-start app-shell">
      <header className="mb-4">
        <h1 className="h2 fw-bold mb-2">OctoFit Tracker</h1>
        <p className="text-muted mb-3">
          Presentation tier for the OctoFit multi-tier app.
        </p>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <NavLink to="/users" className="btn btn-outline-primary">Users</NavLink>
          <NavLink to="/teams" className="btn btn-outline-primary">Teams</NavLink>
          <NavLink to="/activities" className="btn btn-outline-primary">Activities</NavLink>
          <NavLink to="/leaderboard" className="btn btn-outline-primary">Leaderboard</NavLink>
          <NavLink to="/workouts" className="btn btn-outline-primary">Workouts</NavLink>
        </div>
        <div className="alert alert-secondary py-2 px-3 mb-0" role="status">
          API base: <span className="fw-semibold">{apiBaseUrl}</span>
        </div>
        {!isCodespaceConfigured && (
          <div className="alert alert-warning mt-2 mb-0 py-2 px-3" role="alert">
            VITE_CODESPACE_NAME is not set. Falling back to localhost API URLs.
          </div>
        )}
      </header>

      <main>
        <div className="card shadow-sm">
          <div className="card-body">
            <Routes>
              <Route path="/" element={<Navigate to="/users" replace />} />
              <Route path="/users" element={<Users />} />
              <Route path="/teams" element={<Teams />} />
              <Route path="/activities" element={<Activities />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/workouts" element={<Workouts />} />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
