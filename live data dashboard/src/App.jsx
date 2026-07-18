import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(new Date())
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [])

  useEffect(() => {
    let isMounted = true

    const loadUsers = async () => {
      setIsLoading(true)
      setError('')

      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!response.ok) {
          throw new Error('Unable to fetch users')
        }

        const data = await response.json()
        if (isMounted) {
          setUsers(data)
        }
      } catch {
        if (isMounted) {
          setError('Unable to load users right now.')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadUsers()

    return () => {
      isMounted = false
    }
  }, [refreshKey])

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div className="headline">
          <p className="eyebrow">Live dashboard</p>
          <h1>React hooks in motion</h1>
          <p className="intro">
            This panel combines state, effects and asynchronous data fetching into one view.
          </p>
        </div>

        <section className="clock-card" aria-label="Live clock">
          <span className="clock-label">Current time</span>
          <strong>
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </strong>
          <span>{time.toLocaleDateString()}</span>
        </section>
      </header>

      <section className="panel" aria-label="Users list">
        <div className="panel-header">
          <div>
            <h2>Users</h2>
            <p>Fresh data from JSONPlaceholder</p>
          </div>
          <button type="button" onClick={() => setRefreshKey((key) => key + 1)}>
            Refresh
          </button>
        </div>

        {isLoading ? (
          <p className="status">Loading users...</p>
        ) : error ? (
          <p className="status error">{error}</p>
        ) : (
          <ul className="user-list">
            {users.map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
