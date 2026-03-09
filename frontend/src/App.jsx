import { useState } from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import Test from './pages/Test'
import Result from './pages/Result'
import LeaderboardPage from './pages/LeaderboardPage'
import { saveScore } from './utils/storage'

function App() {
  const [currentScreen, setCurrentScreen] = useState('home')
  const [testMode, setTestMode] = useState(null)
  const [results, setResults] = useState(null)
  const [testKey, setTestKey] = useState(Date.now())

  const startTest = (mode) => {
    setTestMode(mode)
    setTestKey(Date.now())
    setCurrentScreen('test')
  }

  const handleTestComplete = (report) => {
    if (report.wpm === undefined || report.wpm === null || isNaN(report.wpm)) return;
    setResults(report)
    saveScore(report)
    setCurrentScreen('results')
  }

  return (
    <>
      <Header setScreen={setCurrentScreen} currentScreen={currentScreen} />
      <main className="app-container">
        {currentScreen === 'home' && <Home startTest={startTest} />}
        {currentScreen === 'test' && (
          <Test 
            key={testKey}
            mode={testMode} 
            onComplete={handleTestComplete} 
            onRestart={() => setTestKey(Date.now())}
            goHome={() => setCurrentScreen('home')} 
          />
        )}
        {currentScreen === 'results' && (
          <Result 
            results={results} 
            restart={() => {
              setTestKey(Date.now())
              setCurrentScreen('test')
            }} 
            goHome={() => setCurrentScreen('home')} 
          />
        )}
        {currentScreen === 'leaderboard' && (
          <LeaderboardPage goHome={() => setCurrentScreen('home')} />
        )}
      </main>
    </>
  )
}

export default App
