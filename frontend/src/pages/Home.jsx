import ModeSelector from '../components/ModeSelector'

export default function Home({ startTest }) {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '20px' }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>Elevate Your Typing</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>
          Professional analytics, real-time feedback, and dynamic sound cues.
        </p>
      </div>
      <ModeSelector startTest={startTest} />
    </div>
  )
}
