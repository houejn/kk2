import { loadArchive } from '../engine/archive.js'
import { getBankById } from '../data/banks/index.js'

export default function ArchivePage({ onBack, onReplay }) {
  const archive = loadArchive()

  return (
    <div className="archive-page">
      <header className="quiz-header">
        <button type="button" className="back" onClick={onBack}>
          ← Menu
        </button>
        <h2>Archive Attempt</h2>
      </header>

      {archive.length === 0 ? (
        <p className="empty">Belum ada soal yang diselesaikan.</p>
      ) : (
        <ul className="archive-list">
          {archive.map((entry) => {
            const bank = getBankById(entry.bankId)
            return (
              <li key={entry.id} className="archive-item">
                <div>
                  <strong>{entry.bankTitle}</strong>
                  <p className="meta">
                    {new Date(entry.completedAt).toLocaleString('id-ID')} · Skor{' '}
                    {entry.totalScore}/{entry.maxScore}
                  </p>
                </div>
                <div className="actions">
                  {bank && (
                    <button type="button" onClick={() => onReplay(entry.bankId)}>
                      Ulangi
                    </button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
