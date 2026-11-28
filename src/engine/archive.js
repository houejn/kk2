/**
 * Archive — simpan attempt yang sudah selesai di localStorage.
 * Bisa dipakai untuk lookup & ulang soal.
 */

const STORAGE_KEY = 'kk2_quiz_archive'

export function loadArchive() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

/**
 * @param {import('../data/schema.js').ArchiveEntry} entry
 */
export function saveToArchive(entry) {
  const list = loadArchive()
  list.unshift(entry)
  // batasi agar tidak membengkak (opsional)
  const trimmed = list.slice(0, 200)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed))
  return trimmed
}

export function getArchiveByBank(bankId) {
  return loadArchive().filter((e) => e.bankId === bankId)
}

export function getArchiveByMapel(mapelId) {
  return loadArchive().filter((e) => e.mapelId === mapelId)
}

export function getArchiveEntry(id) {
  return loadArchive().find((e) => e.id === id) || null
}

export function clearArchive() {
  localStorage.removeItem(STORAGE_KEY)
}
