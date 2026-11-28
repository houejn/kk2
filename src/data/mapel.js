/**
 * Daftar mata pelajaran (mapel).
 * Diisi berdasarkan file kisi-kisi yang sudah ada di data/kisi-kisi/.
 * Setiap mapel bisa punya beberapa bank soal.
 */

export const MAPEL = [
  {
    id: 'mtk',
    name: 'Matematika',
    kelas: '5',
    icon: '🔢',
    description: 'ASAS Matematika Kelas 5',
    kisiFiles: ['Kisi-kisi ASAS Mtk Kls 5 TP. 26-27.xlsx'],
  },
  {
    id: 'bindo',
    name: 'Bahasa Indonesia',
    kelas: '5',
    icon: '📖',
    description: 'ASAS Bahasa Indonesia Kelas 5',
    kisiFiles: ['Kisi-kisi Soal ASAS B.Indonesia Kelas 5.docx'],
  },
  {
    id: 'bing',
    name: 'Bahasa Inggris',
    kelas: '5',
    icon: '🔤',
    description: 'ASAS Bahasa Inggris Kelas 5',
    kisiFiles: ['Kisi-kisi Soal ASAS Bahasa Inggris Kls 5.docx'],
  },
  {
    id: 'barab',
    name: 'Bahasa Arab',
    kelas: '5',
    icon: 'ع',
    description: 'ASAS Bahasa Arab Kelas 5',
    kisiFiles: ['Kisi-kisi Soal ASAS Bahasa Arab Kelas 5.docx'],
  },
  {
    id: 'ipas',
    name: 'IPAS',
    kelas: '5',
    icon: '🔬',
    description: 'ASAT IPAS Kelas 5',
    kisiFiles: ['KISI-KISI ASAT IPAS KL.5.xlsx'],
  },
  {
    id: 'pancasila',
    name: 'Pendidikan Pancasila',
    kelas: '5',
    icon: '🇮🇩',
    description: 'ASAS Pendidikan Pancasila Kelas 5',
    kisiFiles: ['KISI-KISI ASAS 2026.2027 PANCASILA KELAS 5.pdf'],
  },
  {
    id: 'ski',
    name: 'Sejarah Kebudayaan Islam',
    kelas: '5',
    icon: '🕌',
    description: 'ASAS SKI Kelas 5',
    kisiFiles: ['KISI KISI ASAS 20262027 SKI KELAS 5.docx'],
  },
  {
    id: 'fikih',
    name: 'Fikih',
    kelas: '5',
    icon: '📿',
    description: 'ASAS Fikih Kelas 5',
    kisiFiles: ['Kisi-kisi Soal ASAS Fikih Kelas 5 20262027.docx'],
  },
  {
    id: 'qurdis',
    name: "Qur'an Hadist",
    kelas: '5',
    icon: '📕',
    description: "ASAS Qur'an Hadist Kelas 5",
    kisiFiles: [
      'Kisi-kisi Soal ASAS Qurdis Kelas 5 2026-2027.docx',
      "Rangkuman Qur'an Hadist Kelas 5.docx",
    ],
  },
  {
    id: 'pjok',
    name: 'PJOK',
    kelas: '5',
    icon: '⚽',
    description: 'PJOK Praktik Kelas 5',
    kisiFiles: ['KISI - KISI PJOK PRAKTIK KELAS 5.pdf'],
  },
  {
    id: 'aa',
    name: 'Akidah Akhlak',
    kelas: '1',
    icon: '✨',
    description: 'Akidah Akhlak Kelas 1',
    kisiFiles: [
      '5. KISI SOAL AA KELAS 1 II 25 26.xlsx',
      'Soal_ASAT_Akidah_Akhlak_Kelas1.html',
    ],
  },
]

export function getMapelById(id) {
  return MAPEL.find((m) => m.id === id) || null
}
