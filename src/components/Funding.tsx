import { Mail, MapPin, ArrowUpRight, Wrench, Map, FileCheck2 } from 'lucide-react'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

/** GANTI: kontak resmi proyek. */
export const CONTACT = {
  email: 'i.rusdi@rekam.or.id',
  place: 'Stasiun Riset Segara Anakan, Cilacap, Jawa Tengah',
}

const MAILTO = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
  'Pendanaan — Portable Carbon Sensor untuk Blue Carbon',
)}`

/** What the next round of funding pays for. */
const USES = [
  {
    icon: Wrench,
    title: 'Produksi unit tambahan',
    body: 'Memperbanyak probe agar bisa diuji secara paralel oleh lebih dari satu tim di lapangan.',
  },
  {
    icon: Map,
    title: 'Perluasan kampanye lapangan',
    body: 'Menambah lokasi di luar Segara Anakan untuk menguji alat pada tipe sedimen yang berbeda.',
  },
  {
    icon: FileCheck2,
    title: 'Validasi dan protokol terbuka',
    body: 'Menyelesaikan validasi lintas lokasi dan menerbitkan protokol agar bisa dipakai pihak lain.',
  },
]

export default function Funding() {
  return (
    <section
      id="pendanaan"
      className="relative bg-neutral-950 px-5 py-24 sm:px-10 sm:py-32 md:px-14 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel dark>Pendanaan</SectionLabel>
        </Reveal>

        <div className="mt-10 grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <h2
                className="text-3xl leading-[1.1] text-white sm:text-4xl md:text-5xl"
                style={{ letterSpacing: '-0.035em' }}
              >
                Bantu alat ini sampai ke{' '}
                <span className="font-playfair italic text-[#f0975d]">tangan yang tepat</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-white/70">
                Purwarupa sudah bekerja dan sudah punya data lapangan. Yang dibutuhkan sekarang adalah
                dukungan untuk menaikkannya dari purwarupa tervalidasi menjadi alat yang benar-benar
                bisa dipakai banyak orang. Kami terbuka untuk donatur, hibah riset, mitra institusi,
                maupun pendanaan proyek.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href={MAILTO}
                  className="flex items-center gap-2 rounded-full bg-[#e8702a] px-7 py-3.5 text-sm font-medium text-white transition-all hover:scale-[1.03] hover:bg-[#d2611f] hover:shadow-lg hover:shadow-[#e8702a]/30 active:scale-95"
                >
                  <Mail className="h-4 w-4" />
                  Hubungi untuk pendanaan
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-1.5 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  {CONTACT.email}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 flex items-start gap-2.5 text-sm text-white/50">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
                <span>{CONTACT.place}</span>
              </div>
            </Reveal>
          </div>

          {/* What funding pays for */}
          <div className="space-y-px overflow-hidden rounded-2xl bg-white/10">
            {USES.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={0.1 + i * 0.08} className="bg-neutral-950 p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e8702a]/15">
                    <Icon className="h-4 w-4 text-[#f0975d]" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
