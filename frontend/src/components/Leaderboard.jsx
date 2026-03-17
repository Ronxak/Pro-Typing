import { useState, useEffect } from 'react'
import { Calendar } from 'lucide-react'
import { getLeaderboard } from '../utils/storage'

export default function Leaderboard() {
  const [scores, setScores] = useState([])

  useEffect(() => {
    setScores(getLeaderboard())
  }, [])

  const formatDate = (isoString) => {
    const d = new Date(isoString)
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  if (scores.length === 0) {
    return (
      <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
        No scores recorded yet. Play a game to see your rank!
      </div>
    )
  }

  return (
    <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ background: 'var(--surface-border)', color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase' }}>
            <th style={{ padding: '16px 24px', fontWeight: 600 }}>Rank</th>
            <th style={{ padding: '16px 24px', fontWeight: 600 }}>WPM</th>
            <th style={{ padding: '16px 24px', fontWeight: 600 }}>Accuracy</th>
            <th style={{ padding: '16px 24px', fontWeight: 600 }}>Mode</th>
            <th style={{ padding: '16px 24px', fontWeight: 600 }}>Date</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((score, i) => (
            <tr key={i} style={{ borderBottom: i === scores.length - 1 ? 'none' : '1px solid var(--surface-border)' }}>
              <td style={{ padding: '16px 24px', fontWeight: 'bold', color: i < 3 ? 'var(--primary)' : 'inherit' }}>
                #{i + 1}
              </td>
              <td className="mono" style={{ padding: '16px 24px', fontSize: '1.2rem', fontWeight: 'bold' }}>
                {score.wpm}
              </td>
              <td className="mono" style={{ padding: '16px 24px', color: score.accuracy === 100 ? '#4caf50' : 'inherit' }}>
                {score.accuracy}%
              </td>
              <td style={{ padding: '16px 24px' }}>
                <span style={{ 
                  background: 'rgba(255,255,255,0.05)', 
                  padding: '4px 8px', 
                  borderRadius: '4px',
                  fontSize: '0.85rem' 
                }}>
                  {score.mode}
                </span>
              </td>
              <td style={{ padding: '16px 24px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={14} />
                {formatDate(score.date)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
