import './App.css'
import { useMemo, useState } from 'react'
import { sampleData } from './mocks/sampleData'

function App() {
  const [from, setFrom] = useState<string>('')
  const [to, setTo] = useState<string>('')
  const [pendingFrom, setPendingFrom] = useState<string>('')
  const [pendingTo, setPendingTo] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)

  const filtered = useMemo(() => {
    const fromTime = from ? new Date(from).setHours(0, 0, 0, 0) : null
    const toTime = to ? new Date(to).setHours(23, 59, 59, 999) : null

    return sampleData.filter((it) => {
      const t = new Date(it.date).getTime()
      if (fromTime !== null && t < fromTime) return false
      if (toTime !== null && t > toTime) return false
      return true
    })
  }, [from, to])

  const invalidRange = pendingFrom && pendingTo && new Date(pendingFrom) > new Date(pendingTo)

  const handleApply = () => {
    if (invalidRange) return
    setLoading(true)
    setTimeout(() => {
      setFrom(pendingFrom)
      setTo(pendingTo)
      setLoading(false)
    }, 700)
  }

  const handleClear = () => {
    setPendingFrom('')
    setPendingTo('')
    setFrom('')
    setTo('')
  }

  return (
    <div className="app">
      <div className="header">
        <div>
          <h1 className="title">AFCS SCRAPER</h1>
        </div>
      </div>

      <div className="controls">
        <label className="field">
          From
          <input
            className="date-input"
            type="date"
            value={pendingFrom}
            onChange={(e) => setPendingFrom(e.target.value)}
          />
        </label>

        <label className="field">
          To
          <input
            className="date-input"
            type="date"
            value={pendingTo}
            onChange={(e) => setPendingTo(e.target.value)}
          />
        </label>

        <div className="actions">
          <button
            className="primary-btn"
            onClick={handleApply}
            disabled={loading || !!invalidRange}
          >
            {loading ? 'Applying…' : 'Apply filters'}
          </button>

          <button
            className="secondary-btn"
            onClick={handleClear}
            disabled={loading}
          >
            Clear
          </button>
        </div>
      </div>

      {invalidRange && <div className="warning">From date must be before To date</div>}

      <div className="results">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="results-count">Results ({filtered.length})</div>
          {loading && <div className="spinner" aria-hidden />}
        </div>

        {loading ? (
          <div className="list skeleton-list">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="item-card skeleton-card">
                <div className="skeleton-line skeleton-date" />
                <div className="skeleton-line skeleton-title" />
                <div className="skeleton-line skeleton-excerpt" />
                <div className="skeleton-line skeleton-excerpt short" />
                <div className="skeleton-line skeleton-source" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ color: '#6b7280', marginTop: 12 }}>No items match the selected range.</div>
        ) : (
          <div className="list" style={{ marginTop: 12 }}>
            {filtered.map((it) => (
              <div key={it.id} className="item-card">
                <div className="item-date">{it.date}</div>
                <div className="item-title">{it.title}</div>
                <div className="item-excerpt">{it.excerpt}</div>
                <div className="item-source">
                  Source:{' '}
                  <a href={it.sourcePdf} target="_blank" rel="noopener noreferrer">
                    {it.sourcePdf}
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
