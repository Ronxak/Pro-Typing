import { Trophy, RefreshCw, HomeIcon, AlertCircle, Share2 } from 'lucide-react'
import Graph from '../components/Graph'
import { getMostCommonMistakes } from '../utils/analytics'

export default function Result({ results, restart, goHome }) {
  if (!results) return null

  const mistypedPairsArray = getMostCommonMistakes(results.mistypedPairs)

  const handleShare = async () => {
    const shareText = `I just typed ${results.wpm} WPM with ${results.accuracy}% accuracy in ${results.mode} mode on Pro Typing Tester! Can you beat me? ⌨️🔥`;
    if (navigator.share) {
      try { await navigator.share({ title: 'Pro Typing Tester', text: shareText }); } 
      catch (err) { console.error('Share failed', err); }
    } else {
      navigator.clipboard.writeText(shareText);
      alert("Copied to clipboard!");
    }
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ textAlign: 'center', marginBottom: '10px' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>Test Complete!</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>WPM</div>
          <div className="mono" style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary)' }}>{results.wpm}</div>
        </div>
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Accuracy</div>
          <div className="mono" style={{ fontSize: '3rem', fontWeight: 'bold', color: '#4caf50' }}>{results.accuracy}%</div>
        </div>
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Mistakes</div>
          <div className="mono" style={{ fontSize: '3rem', fontWeight: 'bold', color: '#f44336' }}>{results.mistakes}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <div className="glass-card">
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Trophy size={20} color="var(--primary)" /> WPM Consistency
          </h3>
          <Graph wpmHistory={results.wpmHistory} />
        </div>

        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={20} color="#f44336" /> Trouble Characters
          </h3>
          <div style={{ flex: 1 }}>
            {mistypedPairsArray.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {mistypedPairsArray.map(([pair, count], idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'rgba(244, 67, 54, 0.1)', borderRadius: '8px', borderLeft: '3px solid #f44336' }}>
                    <span className="mono" style={{ fontSize: '1.1rem' }}>{pair}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{count}x</span>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#4caf50', textAlign: 'center' }}>
                Perfect typing! No mistakes.
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '16px' }}>
        <button className="btn btn-primary" onClick={restart} style={{ minWidth: '150px' }}>
          <RefreshCw size={18} /> Try Again
        </button>
        <button className="btn" onClick={handleShare} style={{ minWidth: '150px' }}>
          <Share2 size={18} /> Share
        </button>
        <button className="btn" onClick={goHome} style={{ minWidth: '150px' }}>
          <HomeIcon size={18} /> Home
        </button>
      </div>
    </div>
  )
}
