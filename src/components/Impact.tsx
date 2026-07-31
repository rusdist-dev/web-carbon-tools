import { Building2, Handshake, Microscope, Briefcase, Check } from 'lucide-react'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

const SHORT_TERM = [
  'Data karbon lapangan yang jauh lebih padat dan murah, dimulai dari Segara Anakan.',
  'Waktu pengukuran turun dari berminggu-minggu menjadi hitungan detik per titik.',
  'Metode dan protokol yang tervalidasi serta bisa dibagikan ke pihak lain.',
  'Bukti awal yang bisa langsung dipakai untuk menopang proyek restorasi dan klaim karbon.',
]

const LONG_TERM = [
  'Sistem MRV karbon biru yang terjangkau dan bisa diperluas ke skala nasional.',
  'Peta karbon pesisir beresolusi tinggi yang selama ini mustahil dibuat dengan metode lab.',
  'Akses pengukuran yang lebih adil bagi negara tropis yang menyimpan karbon biru terbanyak.',
  'Fondasi data untuk pasar karbon biru yang kredibel dan pendanaan restorasi yang bisa dipertanggungjawabkan.',
]

const AUDIENCES = [
  {
    icon: Building2,
    title: 'Pemerintah',
    body: 'Inventarisasi karbon nasional, pelaporan iklim dan target NDC, serta pemantauan kondisi lahan basah pesisir secara rutin.',
  },
  {
    icon: Handshake,
    title: 'NGO dan lembaga konservasi',
    body: 'Mengukur keberhasilan restorasi di lapangan, menjalankan MRV proyek, dan memverifikasi hasil tanpa biaya lab yang membebani.',
  },
  {
    icon: Microscope,
    title: 'Akademisi',
    body: 'Meneliti dinamika karbon pesisir, menyediakan data padat untuk pemodelan, dan memakainya sebagai alat pembelajaran maupun riset lapangan.',
  },
  {
    icon: Briefcase,
    title: 'Sektor swasta',
    body: 'Pengembang proyek kredit karbon biru, uji tuntas sebelum investasi, dan pemantauan aset karbon secara berkelanjutan.',
  },
]

function ImpactList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-black/10 sm:p-8">
      <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-neutral-500">{title}</h4>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-neutral-700">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e8702a]" strokeWidth={2.5} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Impact() {
  return (
    <section id="dampak" className="relative bg-[#f4f4f5] px-5 py-24 sm:px-10 sm:py-32 md:px-14 scroll-mt-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel>Dampak dan pemanfaatan</SectionLabel>
        </Reveal>

        <Reveal>
          <h2
            className="mt-10 max-w-3xl text-3xl leading-[1.1] text-neutral-900 sm:text-4xl md:text-5xl"
            style={{ letterSpacing: '-0.035em' }}
          >
            Untuk apa ini dibangun, dan{' '}
            <span className="font-playfair italic text-[#e8702a]">siapa yang memakainya?</span>
          </h2>
        </Reveal>

        {/* Primary goal */}
        <Reveal delay={0.08}>
          <div className="mt-14 rounded-3xl bg-neutral-950 p-8 sm:p-12">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/50">
              Tujuan utama
            </h3>
            <p
              className="mt-6 max-w-4xl text-xl leading-snug text-white sm:text-2xl md:text-[28px]"
              style={{ letterSpacing: '-0.03em' }}
            >
              Membuat pengukuran karbon biru menjadi cukup murah, cepat, dan tersebar sehingga siapa
              pun yang menjaga pesisir bisa benar-benar menghitung karbon yang mereka lindungi.
            </p>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/70">
              Kalau angka karbon berhenti menjadi barang mahal, restorasi dan perlindungan mangrove
              serta lamun bisa direncanakan, dibuktikan, dan didanai secara kredibel, mulai dari
              Indonesia hingga negara tropis lain yang menyimpan karbon biru terbesar di dunia.
            </p>
          </div>
        </Reveal>

        {/* Short and long term */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <ImpactList title="Dampak jangka pendek" items={SHORT_TERM} />
          </Reveal>
          <Reveal delay={0.16}>
            <ImpactList title="Dampak jangka panjang" items={LONG_TERM} />
          </Reveal>
        </div>

        {/* Per-audience use */}
        <Reveal delay={0.06}>
          <h3
            className="mt-20 text-2xl text-neutral-900 sm:text-3xl"
            style={{ letterSpacing: '-0.03em' }}
          >
            Kegunaan untuk berbagai pihak
          </h3>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {AUDIENCES.map(({ icon: Icon, title, body }, i) => (
            <Reveal
              key={title}
              delay={0.08 + i * 0.07}
              className="rounded-2xl bg-white p-6 ring-1 ring-black/10 sm:p-8"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8702a]/10">
                <Icon className="h-5 w-5 text-[#c25a1d]" strokeWidth={1.75} />
              </div>
              <h4 className="mt-5 text-lg font-medium text-neutral-900">{title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">{body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
