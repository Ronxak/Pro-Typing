export default function Timer({ mode, timeRemaining, progress }) {
  // Format the visual timer
  const displayTime = mode === 'Time' 
    ? `${Math.ceil(timeRemaining)}s` 
    : `${Math.floor(timeRemaining)}s`;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
      <div className="glass-card" style={{ padding: '12px 24px' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{mode} Mode</div>
        <div className="mono" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          {displayTime}
        </div>
      </div>
    </div>
  )
}
