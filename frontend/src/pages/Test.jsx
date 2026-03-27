import { useTypingEngine } from '../hooks/useTypingEngine'
import { RefreshCw, ArrowLeft } from 'lucide-react'
import Stats from '../components/Stats'
import Timer from '../components/Timer'
import TypingBox from '../components/TypingBox'

export default function Test({ mode, onComplete, onRestart, goHome }) {
  const {
    targetText,
    typedText,
    wpm,
    accuracy,
    timeRemaining,
    progress,
    isActive
  } = useTypingEngine(mode, onComplete)

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header section with Stats and Timer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Timer mode={mode} timeRemaining={timeRemaining} progress={progress} />
          <Stats wpm={wpm} accuracy={accuracy} />
        </div>

        <button className="btn" onClick={goHome} title="Back to Home">
          <ArrowLeft size={18} />
        </button>
      </div>

      {/* Main typing area */}
      <TypingBox isActive={isActive} targetText={targetText} typedText={typedText} />

      {/* Controls */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}>
        <button className="btn" onClick={onRestart} style={{ width: '100%', maxWidth: '200px' }}>
          <RefreshCw size={18} />
          <span>Restart Test</span>
        </button>
      </div>
    </div>
  )
}
