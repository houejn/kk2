import { useState, useMemo } from 'react'
import {
  createSession,
  setAnswer,
  nextQuestion,
  prevQuestion,
  goToQuestion,
  finishSession,
  progressLabel,
  answeredCount,
  checkAnswer,
} from '../engine/QuizEngine.js'
import { saveToArchive } from '../engine/archive.js'
import QuestionView from './QuestionView.jsx'

/**
 * @param {{ bank: import('../data/schema.js').QuestionBank, onExit: () => void, mode?: 'horizontal'|'vertical' }} props
 */
export default function QuizPlayer({ bank, onExit, mode = 'horizontal' }) {
  const [session, setSession] = useState(() => createSession(bank))
  const [result, setResult] = useState(null)
  const [showReview, setShowReview] = useState(false)

  const currentQ = session.questions[session.currentIndex]
  const progress = progressLabel(session)
  const answered = answeredCount(session)

  const handleChange = (value) => {
    setSession((s) => setAnswer(s, currentQ.id, value))
  }

  const handleFinish = () => {
    const { session: finished, result: res, archiveEntry } = finishSession(session)
    setSession(finished)
    setResult(res)
    saveToArchive(archiveEntry)
  }

  if (result && showReview) {
    return (
      <div className="quiz-player review">
        <header className="quiz-header">
          <h2>Review Jawaban</h2>
          <p>
            Skor: {result.totalScore} / {result.maxScore} ({result.percentage}%)
          </p>
          <button type="button" onClick={onExit}>
            Kembali ke menu
          </button>
        </header>
        <div className="review-list">
          {session.questions.map((q, i) => {
            const detail = result.detailed[i]
            return (
              <div key={q.id}>
                <p className="q-num">
                  Soal {i + 1}{' '}
                  {detail.isCorrect ? (
                    <span className="badge ok">Benar</span>
                  ) : (
                    <span className="badge no">Salah</span>
                  )}
                </p>
                <QuestionView
                  question={q}
                  value={detail.value}
                  onChange={() => {}}
                  showResult
                  isCorrect={detail.isCorrect}
                />
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  if (result) {
    return (
      <div className="quiz-player score-screen">
        <h2>Selesai!</h2>
        <p className="score-big">
          {result.totalScore} / {result.maxScore}
        </p>
        <p>{result.percentage}%</p>
        <div className="score-actions">
          <button type="button" onClick={() => setShowReview(true)}>
            Lihat semua soal & jawaban
          </button>
          <button type="button" className="secondary" onClick={onExit}>
            Kembali ke menu
          </button>
        </div>
      </div>
    )
  }

  // Vertical mode: tampilkan semua soal sekaligus
  if (mode === 'vertical') {
    return (
      <div className="quiz-player vertical">
        <header className="quiz-header">
          <button type="button" className="back" onClick={onExit}>
            ← Menu
          </button>
          <h2>{bank.meta.title}</h2>
          <p>
            {answered} / {session.questions.length} dijawab
          </p>
        </header>
        <div className="vertical-list">
          {session.questions.map((q, i) => (
            <div key={q.id} className="v-item">
              <p className="q-num">Soal {i + 1}</p>
              <QuestionView
                question={q}
                value={session.answers[q.id]}
                onChange={(v) => setSession((s) => setAnswer(s, q.id, v))}
              />
            </div>
          ))}
        </div>
        <footer className="quiz-footer">
          <button type="button" className="primary" onClick={handleFinish}>
            Selesai & hitung skor
          </button>
        </footer>
      </div>
    )
  }

  // Horizontal (default): satu soal + next/prev
  return (
    <div className="quiz-player horizontal">
      <header className="quiz-header">
        <button type="button" className="back" onClick={onExit}>
          ← Menu
        </button>
        <div>
          <h2>{bank.meta.title}</h2>
          <p className="progress">{progress}</p>
        </div>
        <p className="answered">
          {answered}/{session.questions.length}
        </p>
      </header>

      <div className="progress-bar">
        <div
          className="fill"
          style={{
            width: `${((session.currentIndex + 1) / session.questions.length) * 100}%`,
          }}
        />
      </div>

      <QuestionView
        question={currentQ}
        value={session.answers[currentQ.id]}
        onChange={handleChange}
      />

      <footer className="quiz-footer">
        <button
          type="button"
          disabled={session.currentIndex === 0}
          onClick={() => setSession((s) => prevQuestion(s))}
        >
          Sebelumnya
        </button>

        {session.currentIndex < session.questions.length - 1 ? (
          <button type="button" className="primary" onClick={() => setSession((s) => nextQuestion(s))}>
            Berikutnya
          </button>
        ) : (
          <button type="button" className="primary" onClick={handleFinish}>
            Selesai & skor
          </button>
        )}
      </footer>

      <div className="dot-nav">
        {session.questions.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`dot ${i === session.currentIndex ? 'active' : ''} ${
              session.answers[session.questions[i].id] !== undefined ? 'answered' : ''
            }`}
            onClick={() => setSession((s) => goToQuestion(s, i))}
            aria-label={`Soal ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
