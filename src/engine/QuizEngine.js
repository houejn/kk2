/**
 * Quiz Engine — pure logic, tanpa UI.
 * Menerima bank soal, mengelola state jawaban, skor, dan archive.
 */

import { validateBank } from '../data/schema.js'

/**
 * @param {import('../data/schema.js').QuestionBank} bank
 */
export function createSession(bank) {
  if (!validateBank(bank)) {
    throw new Error('Bank soal tidak valid')
  }

  const questions = bank.questions
  const maxScore = questions.reduce((sum, q) => sum + (q.points ?? 1), 0)

  return {
    bankId: bank.meta.id,
    mapelId: bank.meta.mapelId,
    bankTitle: bank.meta.title,
    questions,
    currentIndex: 0,
    answers: /** @type {Record<string, any>} */ ({}),
    startedAt: new Date().toISOString(),
    maxScore,
    finished: false,
  }
}

/**
 * Simpan jawaban user untuk satu soal
 * @param {ReturnType<typeof createSession>} session
 * @param {string} questionId
 * @param {any} value
 */
export function setAnswer(session, questionId, value) {
  return {
    ...session,
    answers: { ...session.answers, [questionId]: value },
  }
}

export function nextQuestion(session) {
  if (session.currentIndex >= session.questions.length - 1) return session
  return { ...session, currentIndex: session.currentIndex + 1 }
}

export function prevQuestion(session) {
  if (session.currentIndex <= 0) return session
  return { ...session, currentIndex: session.currentIndex - 1 }
}

export function goToQuestion(session, index) {
  if (index < 0 || index >= session.questions.length) return session
  return { ...session, currentIndex: index }
}

/**
 * Cek satu jawaban
 * @param {import('../data/schema.js').Question} question
 * @param {any} userValue
 * @returns {{ isCorrect: boolean, score: number }}
 */
export function checkAnswer(question, userValue) {
  const points = question.points ?? 1
  if (userValue === undefined || userValue === null || userValue === '') {
    return { isCorrect: false, score: 0 }
  }

  switch (question.type) {
    case 'multiple_choice':
    case 'true_false':
    case 'short': {
      const normalizedUser =
        typeof userValue === 'string' ? userValue.trim().toLowerCase() : userValue
      const normalizedKey =
        typeof question.answer === 'string'
          ? question.answer.trim().toLowerCase()
          : question.answer
      const isCorrect = normalizedUser === normalizedKey
      return { isCorrect, score: isCorrect ? points : 0 }
    }
    case 'multiple_select': {
      const userSet = new Set(Array.isArray(userValue) ? userValue : [])
      const keySet = new Set(Array.isArray(question.answer) ? question.answer : [])
      const isCorrect =
        userSet.size === keySet.size && [...userSet].every((id) => keySet.has(id))
      return { isCorrect, score: isCorrect ? points : 0 }
    }
    case 'matching': {
      const userMap = userValue && typeof userValue === 'object' ? userValue : {}
      const keyMap = question.answer && typeof question.answer === 'object' ? question.answer : {}
      const keys = Object.keys(keyMap)
      const allMatch = keys.every((k) => userMap[k] === keyMap[k])
      return { isCorrect: allMatch, score: allMatch ? points : 0 }
    }
    case 'essay': {
      // Essay dinilai manual / semi-otomatis nanti; untuk sekarang 0
      return { isCorrect: false, score: 0 }
    }
    default:
      return { isCorrect: false, score: 0 }
  }
}

/**
 * Hitung skor keseluruhan & buat entry archive
 * @param {ReturnType<typeof createSession>} session
 */
export function finishSession(session) {
  const detailed = session.questions.map((q) => {
    const value = session.answers[q.id]
    const { isCorrect, score } = checkAnswer(q, value)
    return {
      questionId: q.id,
      value,
      isCorrect,
      score,
    }
  })

  const totalScore = detailed.reduce((s, d) => s + d.score, 0)

  const archiveEntry = {
    id: `attempt-${Date.now()}`,
    bankId: session.bankId,
    mapelId: session.mapelId,
    bankTitle: session.bankTitle,
    completedAt: new Date().toISOString(),
    totalScore,
    maxScore: session.maxScore,
    answers: detailed,
    questionIds: session.questions.map((q) => q.id),
  }

  return {
    session: { ...session, finished: true },
    result: {
      totalScore,
      maxScore: session.maxScore,
      percentage: session.maxScore > 0 ? Math.round((totalScore / session.maxScore) * 100) : 0,
      detailed,
    },
    archiveEntry,
  }
}

/** Progress string "Soal 2 dari 30" */
export function progressLabel(session) {
  return `Soal ${session.currentIndex + 1} dari ${session.questions.length}`
}

export function answeredCount(session) {
  return Object.keys(session.answers).filter(
    (id) => session.answers[id] !== undefined && session.answers[id] !== ''
  ).length
}
