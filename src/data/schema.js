/**
 * Schema untuk bank soal & archive.
 * Engine hanya butuh array soal + kunci; UI yang render sesuai tipe.
 *
 * Tipe soal yang didukung (bisa ditambah):
 * - multiple_choice  : pilihan ganda (1 jawaban benar)
 * - multiple_select  : pilihan ganda (bisa lebih dari 1)
 * - matching         : pencocokan
 * - essay / short    : esai / isian singkat
 * - true_false       : benar/salah
 */

/** @typedef {'multiple_choice'|'multiple_select'|'matching'|'essay'|'short'|'true_false'} QuestionType */

/**
 * @typedef {Object} Choice
 * @property {string} id
 * @property {string} text
 */

/**
 * @typedef {Object} MatchingPair
 * @property {string} left
 * @property {string} right
 */

/**
 * @typedef {Object} Question
 * @property {string} id                 - unik dalam bank (misal "q01")
 * @property {QuestionType} type
 * @property {string} stem               - teks soal
 * @property {string} [image]            - optional path/url gambar
 * @property {Choice[]} [choices]        - untuk multiple_choice / multiple_select
 * @property {MatchingPair[]} [pairs]    - untuk matching
 * @property {string|string[]|boolean} answer  - kunci: string / array id / boolean
 * @property {string} [explanation]      - pembahasan (tampil setelah selesai)
 * @property {string} [indicator]        - indikator/kisi (opsional, untuk skor)
 * @property {number} [points]           - bobot (default 1)
 * @property {string[]} [tags]           - tag materi / tingkat kesulitan
 */

/**
 * @typedef {Object} BankMeta
 * @property {string} id
 * @property {string} title
 * @property {string} mapelId
 * @property {string} [kelas]
 * @property {string} [description]
 * @property {number} questionCount
 * @property {string} [sourceKisi]       - nama file kisi-kisi terkait
 * @property {string} [createdAt]
 */

/**
 * @typedef {Object} QuestionBank
 * @property {BankMeta} meta
 * @property {Question[]} questions
 */

/**
 * @typedef {Object} UserAnswer
 * @property {string} questionId
 * @property {any} value                 - jawaban user
 * @property {boolean} [isCorrect]
 * @property {number} [score]
 */

/**
 * @typedef {Object} ArchiveEntry
 * @property {string} id                 - uuid attempt
 * @property {string} bankId
 * @property {string} mapelId
 * @property {string} bankTitle
 * @property {string} completedAt
 * @property {number} totalScore
 * @property {number} maxScore
 * @property {UserAnswer[]} answers
 * @property {string[]} questionIds      - urutan soal yang dikerjakan
 */

/**
 * Contoh validasi ringan (bisa diperketat nanti)
 */
export function validateQuestion(q) {
  if (!q?.id || !q?.type || !q?.stem) return false
  if (['multiple_choice', 'multiple_select'].includes(q.type) && (!q.choices || !q.answer)) return false
  if (q.type === 'matching' && (!q.pairs || !q.answer)) return false
  return true
}

export function validateBank(bank) {
  if (!bank?.meta?.id || !Array.isArray(bank.questions)) return false
  return bank.questions.every(validateQuestion)
}
