import { Keyboard, Trophy, Home } from 'lucide-react'

export default function Header({ setScreen, currentScreen }) {
  return (
    <header style={{
      background: 'transparent',
      paddingTop: '20px'
    }}>
      <div style={{
        maxWidth: 1000,
        margin: '0 auto',
        padding: '16px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div 
          style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', color: 'var(--text-main)' }}
          onClick={() => setScreen('home')}
        >
          <Keyboard color="var(--primary)" size={32} />
          <h1 style={{ fontSize: '2rem', letterSpacing: '-1px' }}>protyping</h1>
        </div>

        <nav style={{ display: 'flex', gap: 12 }}>
          <button 
            className={`btn ${currentScreen === 'home' ? 'btn-primary' : ''}`}
            onClick={() => setScreen('home')}
          >
            <Home size={18} />
            <span>Home</span>
          </button>
          <button 
            className={`btn ${currentScreen === 'leaderboard' ? 'btn-primary' : ''}`}
            onClick={() => setScreen('leaderboard')}
          >
            <Trophy size={18} />
            <span>Leaderboard</span>
          </button>
        </nav>
      </div>
    </header>
  )
}
