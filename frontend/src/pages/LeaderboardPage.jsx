import { Trophy, ArrowLeft, Trash2 } from 'lucide-react'
import Leaderboard from '../components/Leaderboard'
import { clearLeaderboard } from '../utils/storage'
import { useState } from 'react'

export default function LeaderboardPage({ goHome }) {
  const [resetKey, setResetKey] = useState(0)

  const handleReset = () => {
    if (window.confirm("Are you sure you want to clear the leaderboard? This cannot be undone.")) {
      clearLeaderboard()
      setResetKey(prev => prev + 1)
    }
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Trophy size={32} color="var(--primary)" /> Top 10 Leaderboard
        </h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn" onClick={handleReset} style={{ color: 'var(--text-incorrect)' }}>
            <Trash2 size={18} /> Reset
          </button>
          <button className="btn" onClick={goHome}>
            <ArrowLeft size={18} /> Back
          </button>
        </div>
      </div>
      <Leaderboard key={resetKey} />
    </div>
  )
}
