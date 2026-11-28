/**
 * Registry bank soal.
 * Nanti tinggal import file bank hasil generate AI dan daftarkan di sini.
 *
 * Contoh:
 * import bankMtk01 from './mtk/bank-01.json'
 * export const BANKS = [bankMtk01, ...]
 */

import sampleBank from './sample-bank.json'

/** @type {import('../schema.js').QuestionBank[]} */
export const BANKS = [sampleBank]

export function getBanksByMapel(mapelId) {
  return BANKS.filter((b) => b.meta.mapelId === mapelId)
}

export function getBankById(bankId) {
  return BANKS.find((b) => b.meta.id === bankId) || null
}

export function getAllBanks() {
  return BANKS
}
