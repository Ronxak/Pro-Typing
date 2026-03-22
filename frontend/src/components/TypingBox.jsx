import { useRef } from 'react'
import TextDisplay from './TextDisplay'

export default function TypingBox({ isActive, targetText, typedText }) {
  const textContainerRef = useRef(null)

  return (
    <div 
      ref={textContainerRef}
      className="glass-card mono typing-container" 
      style={{ 
        marginTop: '32px', 
        flex: 1, 
        maxHeight: '400px', 
        overflowY: 'hidden',
        display: 'flex',
        alignItems: 'flex-start'
      }}
    >

      <TextDisplay targetText={targetText} typedText={typedText} containerRef={textContainerRef} />
    </div>
  )
}
