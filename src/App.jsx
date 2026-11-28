import { useState } from 'react'
import HomePage from './components/HomePage.jsx'
import QuizPlayer from './components/QuizPlayer.jsx'
import ArchivePage from './components/ArchivePage.jsx'
import { getBankById } from './data/banks/index.js'
import './App.css'

export default function App() {
  const [view, setView] = useState('home') // 'home' | 'quiz' | 'archive'
  const [activeBankId, setActiveBankId] = useState(null)
  const [quizMode, setQuizMode] = useState('horizontal') // 'horizontal' | 'vertical'

  const handleSelectBank = (bankId) => {
    setActiveBankId(bankId)
    setView('quiz')
  }

  const bank = activeBankId ? getBankById(activeBankId) : null

  return (
    <div className="app">
      {view === 'home' && (
        <HomePage
          onSelectBank={handleSelectBank}
          onViewArchive={() => setView('archive')}
        />
      )}

      {view === 'quiz' && bank && (
        <QuizPlayer
          bank={bank}
          mode={quizMode}
          onExit={() => {
            setView('home')
            setActiveBankId(null)
          }}
        />
      )}

      {view === 'archive' && (
        <ArchivePage
          onBack={() => setView('home')}
          onReplay={(bankId) => {
            setActiveBankId(bankId)
            setView('quiz')
          }}
        />
      )}
    </div>
  )
}
