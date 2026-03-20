import { useEffect } from 'react'

export default function TextDisplay({ targetText, typedText, containerRef }) {
  
  // Renders the individual characters with Monkeytype-style highlighting
  const renderText = () => {
    return targetText.split('').map((char, index) => {
      let className = 'char untyped'
      if (index < typedText.length) {
        className = typedText[index] === char ? 'char correct' : 'char incorrect'
      }
      
      const isCurrent = index === typedText.length
      
      return (
        <span 
          key={index} 
          className={className} 
          id={isCurrent ? 'current-char' : ''}
        >
          {char}
          {isCurrent && <span className="caret"></span>}
        </span>
      )
    })
  }

  // Handle caret position natively without relying just on span child because of line wraps
  useEffect(() => {
    const currentCharSpan = document.getElementById('current-char')
    if (currentCharSpan && containerRef.current) {
      // Auto-scroll logic if text overflows
      const containerTop = containerRef.current.scrollTop
      const containerHeight = containerRef.current.clientHeight
      const charTop = currentCharSpan.offsetTop
      
      if (charTop > containerTop + containerHeight - 80) {
        containerRef.current.scrollTo({
          top: charTop - containerHeight / 2,
          behavior: 'smooth'
        })
      }
    }
  }, [typedText, containerRef])

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {renderText()}
    </div>
  )
}
