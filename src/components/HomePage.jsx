import { MAPEL } from '../data/mapel.js'
import { getBanksByMapel, getAllBanks } from '../data/banks/index.js'
import { loadArchive } from '../engine/archive.js'

export default function HomePage({ onSelectBank, onViewArchive }) {
  const archive = loadArchive()
  const banks = getAllBanks()

  return (
    <div className="home">
      <header className="home-header">
        <h1>KK2 Quiz</h1>
        <p className="subtitle">Pilih mata pelajaran & bank soal</p>
      </header>

      {archive.length > 0 && (
        <section className="archive-summary">
          <button type="button" className="link-btn" onClick={onViewArchive}>
            📂 Archive ({archive.length} attempt selesai) — lihat & ulang
          </button>
        </section>
      )}

      <section className="mapel-grid">
        {MAPEL.map((m) => {
          const mapelBanks = getBanksByMapel(m.id)
          const doneCount = archive.filter((a) => a.mapelId === m.id).length

          return (
            <article key={m.id} className="mapel-card">
              <div className="mapel-icon">{m.icon}</div>
              <h2>{m.name}</h2>
              <p className="kelas">Kelas {m.kelas}</p>
              <p className="desc">{m.description}</p>

              {mapelBanks.length === 0 ? (
                <p className="empty-bank">Belum ada bank soal — siap diisi AI</p>
              ) : (
                <ul className="bank-list">
                  {mapelBanks.map((b) => (
                    <li key={b.meta.id}>
                      <button
                        type="button"
                        className="bank-btn"
                        onClick={() => onSelectBank(b.meta.id)}
                      >
                        {b.meta.title}
                        <span className="q-count">{b.meta.questionCount} soal</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {doneCount > 0 && (
                <p className="done-hint">{doneCount} kali dikerjakan</p>
              )}
            </article>
          )
        })}
      </section>

      <footer className="home-footer">
        <p>
          Total bank siap: <strong>{banks.length}</strong> · Kisi-kisi tersimpan di{' '}
          <code>data/kisi-kisi/</code>
        </p>
      </footer>
    </div>
  )
}
