export default function Stats({ wpm, accuracy }) {
  return (
    <div style={{ display: 'flex', gap: '16px' }}>
      <div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>WPM</div>
        <div className="mono" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{wpm}</div>
      </div>
      <div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ACC</div>
        <div className="mono" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{accuracy}%</div>
      </div>
    </div>
  )
}
