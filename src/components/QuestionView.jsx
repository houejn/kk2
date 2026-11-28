/**
 * Render satu soal sesuai tipenya.
 * Mode: vertical (semua di-scroll) atau horizontal (satu per satu + next).
 */

export default function QuestionView({
  question,
  value,
  onChange,
  showResult = false,
  isCorrect,
}) {
  if (!question) return null

  const { type, stem, choices, pairs } = question

  return (
    <div className={`question-card ${showResult ? (isCorrect ? 'correct' : 'wrong') : ''}`}>
      <p className="stem">{stem}</p>

      {type === 'multiple_choice' && (
        <div className="choices">
          {choices?.map((c) => (
            <label key={c.id} className="choice">
              <input
                type="radio"
                name={question.id}
                value={c.id}
                checked={value === c.id}
                onChange={() => onChange(c.id)}
                disabled={showResult}
              />
              <span>{c.text}</span>
            </label>
          ))}
        </div>
      )}

      {type === 'multiple_select' && (
        <div className="choices">
          {choices?.map((c) => {
            const selected = Array.isArray(value) && value.includes(c.id)
            return (
              <label key={c.id} className="choice">
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => {
                    const current = Array.isArray(value) ? value : []
                    if (selected) onChange(current.filter((id) => id !== c.id))
                    else onChange([...current, c.id])
                  }}
                  disabled={showResult}
                />
                <span>{c.text}</span>
              </label>
            )
          })}
        </div>
      )}

      {type === 'true_false' && (
        <div className="choices horizontal">
          <label className="choice">
            <input
              type="radio"
              name={question.id}
              checked={value === true}
              onChange={() => onChange(true)}
              disabled={showResult}
            />
            <span>Benar</span>
          </label>
          <label className="choice">
            <input
              type="radio"
              name={question.id}
              checked={value === false}
              onChange={() => onChange(false)}
              disabled={showResult}
            />
            <span>Salah</span>
          </label>
        </div>
      )}

      {(type === 'short' || type === 'essay') && (
        <textarea
          className="essay-input"
          rows={type === 'essay' ? 5 : 2}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          disabled={showResult}
          placeholder={type === 'essay' ? 'Tulis jawaban esai…' : 'Isi jawaban singkat…'}
        />
      )}

      {type === 'matching' && pairs && (
        <div className="matching">
          {pairs.map((p) => (
            <div key={p.left} className="match-row">
              <span className="match-left">{p.left}</span>
              <select
                value={(value && value[p.left]) || ''}
                onChange={(e) =>
                  onChange({ ...(value || {}), [p.left]: e.target.value })
                }
                disabled={showResult}
              >
                <option value="">— pilih —</option>
                {pairs.map((opt) => (
                  <option key={opt.right} value={opt.right}>
                    {opt.right}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {showResult && question.explanation && (
        <div className="explanation">
          <strong>Pembahasan:</strong> {question.explanation}
          {question.indicator && (
            <p className="indicator">Indikator: {question.indicator}</p>
          )}
        </div>
      )}
    </div>
  )
}
