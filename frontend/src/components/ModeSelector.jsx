import { Timer, FileText, Zap } from 'lucide-react'

export default function ModeSelector({ startTest }) {
  const modes = [
    {
      id: 'Time',
      name: 'Time Mode',
      desc: 'Type as much as you can in 60 seconds.',
      icon: <Timer size={32} color="var(--primary)" />
    },
    {
      id: 'Word',
      name: 'Word Mode',
      desc: 'Complete 50 words as fast as possible.',
      icon: <FileText size={32} color="var(--text-main)" />
    },
    {
      id: 'Sudden Death',
      name: 'Sudden Death',
      desc: 'The test ends immediately on your first mistake.',
      icon: <Zap size={32} color="var(--text-incorrect)" />
    }
  ]

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
      gap: '24px' 
    }}>
      {modes.map((mode) => (
        <div key={mode.id} className="glass-card" style={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          border: '2px solid transparent',
          backgroundColor: '#2c2e31',
          borderRadius: '8px',
          padding: '32px 24px',
          cursor: 'pointer',
          transition: 'border-color 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
        onClick={() => startTest(mode.id)}
        >
          <div style={{ marginBottom: '20px' }}>{mode.icon}</div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '12px', color: 'var(--text-main)' }}>{mode.name}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{mode.desc}</p>
        </div>
      ))}
    </div>
  )
}
