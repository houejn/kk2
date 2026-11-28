# KK2 Quiz

Web app quiz multi-mapel (mirip Quizlet) untuk bank soal berbasis kisi-kisi.

**Stack:** React + Vite · siap deploy manual ke Vercel.

## Fitur saat ini

- Homepage: daftar mapel + bank soal
- Engine soal generik (pilihan ganda, multi-select, benar/salah, isian singkat, matching, esai)
- Mode horizontal (next/prev) dengan progress bar & indikator "Soal x dari y"
- Skor otomatis + review benar/salah + pembahasan
- Archive attempt di `localStorage` (bisa lihat & ulangi)
- Struktur siap diisi bank soal hasil generate AI (JSON)

## Struktur folder penting

```
data/kisi-kisi/     ← file kisi-kisi asli (sudah ada)
src/data/
  mapel.js          ← daftar mapel
  schema.js         ← kontrak data soal & bank
  banks/            ← bank soal (JSON) + index registry
src/engine/
  QuizEngine.js     ← logic soal, skor, session
  archive.js        ← simpan/load attempt
src/components/     ← Home, QuizPlayer, QuestionView, Archive
```

## Cara jalanin

```bash
cd kk2
npm install
npm run dev
```

Build untuk Vercel:

```bash
npm run build
# output di dist/ → deploy ke Vercel (framework preset: Vite)
```

## Menambah bank soal (praktis)

1. Generate soal + kunci dari AI berdasarkan kisi di `data/kisi-kisi/`.
2. Simpan sebagai JSON mengikuti format di `src/data/banks/sample-bank.json`.
3. Import & daftarkan di `src/data/banks/index.js`.

Engine tidak perlu diubah — cukup data.

## Saran anti-duplikasi & soal menyeluruh

- Simpan metadata `tags` + `indicator` per soal; sebelum generate batch baru, cek tag yang sudah ada di archive/bank.
- Satu bank = satu fokus/kompetensi dari kisi-kisi (jangan campur semua materi di satu bank 50 soal).
- Gunakan `sourceKisi` di meta bank supaya bisa dilacak ke file kisi mana.
- Setelah attempt selesai, archive bisa dipakai sebagai "sudah pernah" → pedoman buat variasi tipe soal lain.

## Next steps yang disarankan

1. Generate bank nyata dari 1–2 kisi (mis. Matematika & Bahasa Indonesia).
2. Toggle mode vertical/horizontal di UI.
3. (Opsional) react-router + halaman per mapel.
4. Deploy Vercel + custom domain.

