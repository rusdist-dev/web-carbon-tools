/**
 * ============================================================================
 *  DATA CONTOH — BUKAN HASIL PENGUKURAN LAPANGAN
 * ============================================================================
 *
 * Angka di bawah ini DIBUAT-BUAT hanya untuk mengisi bentuk grafik supaya
 * tata letaknya bisa dilihat. Angka ini TIDAK berasal dari kampanye lapangan
 * Segara Anakan dan TIDAK boleh dipakai, dikutip, atau dipublikasikan.
 *
 * Cara mengganti dengan data asli:
 *   1. Isi `READINGS` dengan pasangan (sensor, referensi) dari dataset Anda.
 *   2. Ubah `IS_SAMPLE_DATA` menjadi `false`.
 *      → badge peringatan "Data contoh" di grafik otomatis hilang.
 *   3. Sesuaikan `CAMPAIGN` bila periode / jumlah titik berbeda.
 */

export const IS_SAMPLE_DATA = true

export type Reading = {
  /** Pembacaan probe di lokasi, % karbon organik (berat kering). */
  sensor: number
  /** Karbon sedimen hasil pengukuran acuan, % karbon organik (berat kering). */
  reference: number
  /** Label titik pengambilan. */
  station: string
}

export const CAMPAIGN = {
  location: 'Laguna Segara Anakan, Jawa Tengah',
  duration: 'Kampanye lapangan perdana, 2 minggu',
  unit: '% karbon organik (berat kering)',
}

export const READINGS: Reading[] = [
  { station: 'SA-01', sensor: 0.9, reference: 1.1 },
  { station: 'SA-02', sensor: 1.3, reference: 1.2 },
  { station: 'SA-03', sensor: 1.6, reference: 1.8 },
  { station: 'SA-04', sensor: 1.9, reference: 1.7 },
  { station: 'SA-05', sensor: 2.2, reference: 2.5 },
  { station: 'SA-06', sensor: 2.4, reference: 2.2 },
  { station: 'SA-07', sensor: 2.7, reference: 2.9 },
  { station: 'SA-08', sensor: 3.0, reference: 2.8 },
  { station: 'SA-09', sensor: 3.2, reference: 3.5 },
  { station: 'SA-10', sensor: 3.5, reference: 3.3 },
  { station: 'SA-11', sensor: 3.8, reference: 4.1 },
  { station: 'SA-12', sensor: 4.0, reference: 3.8 },
  { station: 'SA-13', sensor: 4.3, reference: 4.6 },
  { station: 'SA-14', sensor: 4.5, reference: 4.3 },
  { station: 'SA-15', sensor: 4.8, reference: 5.0 },
  { station: 'SA-16', sensor: 5.1, reference: 4.8 },
  { station: 'SA-17', sensor: 5.4, reference: 5.7 },
  { station: 'SA-18', sensor: 5.6, reference: 5.4 },
  { station: 'SA-19', sensor: 5.9, reference: 6.2 },
  { station: 'SA-20', sensor: 6.2, reference: 5.9 },
  { station: 'SA-21', sensor: 6.5, reference: 6.8 },
  { station: 'SA-22', sensor: 6.9, reference: 6.6 },
]
