import { useState, useEffect, useCallback, useRef } from 'react'
import { soundManager } from '../utils/audio'
import { calculateWPM, calculateAccuracy } from '../utils/calculateStats'

const WORDS_LIST = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "I", 
  "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
  "this", "but", "his", "by", "from", "they", "we", "say", "her", "she",
  "or", "an", "will", "my", "one", "all", "would", "there", "their", "what",
  "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
  "when", "make", "can", "like", "time", "no", "just", "him", "know", "take",
  "people", "into", "year", "your", "good", "some", "could", "them", "see", "other",
  "than", "then", "now", "look", "only", "come", "its", "over", "think", "also",
  "program", "code", "react", "application", "software", "typing", "system", "data"
]

export function useTypingEngine(mode, onComplete) {
  const [targetText, setTargetText] = useState("")
  const [typedText, setTypedText] = useState("")
  const [isActive, setIsActive] = useState(false)
  const [startTime, setStartTime] = useState(null)
  
  // Stats
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const [mistakes, setMistakes] = useState(0)
  const [mistypedPairs, setMistypedPairs] = useState({})
  const [wpmHistory, setWpmHistory] = useState([])
  
  // Timer/Progress
  const [timeRemaining, setTimeRemaining] = useState(60)
  const [progress, setProgress] = useState(0)

  // Refs for interval to avoid dependency resets
  const typedTextRef = useRef(typedText)
  const targetTextRef = useRef(targetText)
  const finishTestRef = useRef()

  useEffect(() => { typedTextRef.current = typedText }, [typedText])
  useEffect(() => { targetTextRef.current = targetText }, [targetText])

  // Initialization
  useEffect(() => {
    let wordCount = 50
    if (mode === 'Time') wordCount = 150
    if (mode === 'Sudden Death') wordCount = 100
    
    // Generate words
    const words = []
    for (let i=0; i<wordCount; i++) {
      words.push(WORDS_LIST[Math.floor(Math.random() * WORDS_LIST.length)])
    }
    setTargetText(words.join(" "))
    
    // Reset all
    setTypedText("")
    setIsActive(false)
    setStartTime(null)
    setWpm(0)
    setAccuracy(100)
    setMistakes(0)
    setMistypedPairs({})
    setWpmHistory([])
    setTimeRemaining(mode === 'Time' ? 60 : 0)
    setProgress(0)
    
    soundManager.init()
  }, [mode])

  const finishTest = useCallback(() => {
    if (!isActive) return;
    setIsActive(false)
    soundManager.playSuccess()
    
    const elapsed = Math.max(0.1, (Date.now() - startTime) / 1000)
    const correctChars = typedText.split('').filter((c, i) => c === targetText[i]).length
    
    const finalWpm = calculateWPM(correctChars, elapsed)
    const finalAcc = calculateAccuracy(correctChars, typedText.length)
    
    // Ensure chart has at least 2 points
    const finalHistory = wpmHistory.length > 1 ? wpmHistory : [finalWpm, finalWpm]

    onComplete({
      mode,
      wpm: finalWpm,
      accuracy: finalAcc,
      mistakes,
      mistypedPairs,
      wpmHistory: finalHistory,
      timeElapsed: elapsed
    })
  }, [startTime, typedText, targetText, mode, mistakes, mistypedPairs, wpmHistory, onComplete, isActive])

  useEffect(() => { finishTestRef.current = finishTest }, [finishTest])

  // Update loop
  useEffect(() => {
    if (!isActive || !startTime) return
    
    const interval = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000
      
      const currentTyped = typedTextRef.current
      const currentTarget = targetTextRef.current
      const correctChars = currentTyped.split('').filter((c, i) => c === currentTarget[i]).length
      
      const currentWpm = calculateWPM(correctChars, elapsed)
      
      setWpm(currentWpm)
      setWpmHistory(prev => [...prev, currentWpm])
      
      if (mode === 'Time') {
        const rem = Math.max(0, 60 - elapsed)
        setTimeRemaining(rem)
        setProgress((elapsed / 60) * 100)
        
        if (rem <= 0) {
          finishTestRef.current()
        }
      } else {
        // Count up for other modes
        setTimeRemaining(elapsed)
      }
    }, 1000)
    
    return () => clearInterval(interval)
  }, [isActive, startTime, mode])

  const handleKeyDown = useCallback((e) => {
    if (e.key === ' ' && e.target === document.body) {
      e.preventDefault()
    }
    
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key.length > 1 && e.key !== 'Backspace') return

    if (!isActive && typedText.length === 0 && e.key !== 'Backspace') {
      setIsActive(true)
      setStartTime(Date.now())
      soundManager.init()
    }

    if (e.key === 'Backspace') {
      if (typedText.length > 0) {
        setTypedText(prev => prev.slice(0, -1))
        soundManager.playClick()
        
        const newTyped = typedText.slice(0, -1)
        const cor = newTyped.split('').filter((c, i) => c === targetText[i]).length
        setAccuracy(calculateAccuracy(cor, newTyped.length))
        
        if (mode !== 'Time') {
          setProgress((newTyped.length / targetText.length) * 100)
        }
      }
      return
    }

    if (typedText.length >= targetText.length) return

    const char = e.key
    const expected = targetText[typedText.length]
    
    const newTypedText = typedText + char
    setTypedText(newTypedText)
    
    if (char === expected) {
      soundManager.playClick()
    } else {
      soundManager.playError()
      setMistakes(m => m + 1)
      const pair = `${expected} \u2192 ${char}`
      setMistypedPairs(prev => ({
        ...prev,
        [pair]: (prev[pair] || 0) + 1
      }))
      
      if (mode === 'Sudden Death') {
        finishTestRef.current()
        return
      }
    }

    const cor = newTypedText.split('').filter((c, i) => c === targetText[i]).length
    setAccuracy(calculateAccuracy(cor, newTypedText.length))

    if (mode === 'Word') {
      const typedWordsCount = newTypedText.trim().split(' ').length
      setProgress((typedWordsCount / 50) * 100) 
      if (char === ' ' && typedWordsCount >= 50) {
        finishTestRef.current()
        return
      }
    } else if (mode === 'Sudden Death') {
      setProgress((newTypedText.length / targetText.length) * 100)
    }

    if (newTypedText.length === targetText.length) {
      finishTestRef.current()
    }
  }, [isActive, typedText, targetText, mode])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return {
    targetText,
    typedText,
    wpm,
    accuracy,
    timeRemaining,
    progress,
    isActive
  }
}
