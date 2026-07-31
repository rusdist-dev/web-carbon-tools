# web-carbon-tools

Landing page untuk **TerraS** — probe sensor karbon portabel untuk penilaian cepat
stok karbon biru *belowground*, secara in-situ tanpa pengambilan sampel dan
analisis laboratorium.

Dibangun dengan React 18 + TypeScript + Vite + Tailwind CSS.

## Menjalankan

```bash
npm install
npm run dev      # server pengembangan
npm run build    # type-check + build produksi ke dist/
npm run preview  # pratinjau hasil build
```

## Struktur

| Bagian | Komponen |
|---|---|
| Navigasi tetap | `src/components/Navigation.tsx` |
| 1 · Hero + spotlight reveal | `src/components/Hero.tsx` |
| 2 · Masalah | `src/components/Problem.tsx` |
| 3 · Yang dilakukan sensor | `src/components/Solution.tsx` |
| 4 · Bukti lapangan | `src/components/FieldEvidence.tsx` → `CarbonChart.tsx`, `TrlScale.tsx` |
| 5 · Target pengguna | `src/components/Users.tsx` |
| 6 · Dampak dan pemanfaatan | `src/components/Impact.tsx` |
| 7 · Pendanaan | `src/components/Funding.tsx` |
| Footer | `src/components/Footer.tsx` |

Pendukung: `Reveal.tsx` (animasi fade-up saat scroll berbasis IntersectionObserver)
dan `SectionLabel.tsx` (label eyebrow tiap section).

Hero memakai mekanik *cursor spotlight*: sebuah gradien radial digambar ke canvas
tersembunyi lalu dipakai sebagai `mask-image` pada gambar kedua, sehingga bagian
dalam probe tersingkap mengikuti kursor.

## ⚠️ Data grafik masih data contoh

Angka pada grafik di Section 4 (`src/data/fieldData.ts`) **dibuat-buat**, hanya
untuk mengisi bentuk visual. Angka itu bukan hasil kampanye lapangan Segara Anakan
dan tidak boleh dikutip.

Untuk memasukkan data asli:

1. Isi `READINGS` dengan pasangan `(sensor, reference)` dari dataset lapangan.
2. Ubah `IS_SAMPLE_DATA` menjadi `false` — badge peringatan di grafik akan hilang.
3. Sesuaikan `CAMPAIGN` bila periode atau lokasi berbeda.

## Yang masih perlu disesuaikan

- **Kontak**: konstanta `CONTACT` di `src/components/Funding.tsx`.
- **Aset gambar**: keempat PNG di `src/assets/` berjumlah ~3,7 MB. Konversi ke
  WebP disarankan sebelum dipakai produksi.
