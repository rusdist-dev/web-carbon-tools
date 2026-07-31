import { Clock, DollarSign, MapPin } from 'lucide-react'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

/** The three costs of the coring-and-lab workflow, all drawn from the section copy. */
const COSTS = [
  {
    icon: Clock,
    value: 'Berminggu-minggu',
    label: 'menunggu satu hasil pembakaran dari laboratorium',
  },
  {
    icon: DollarSign,
    value: 'Puluhan dolar',
    label: 'biaya analisis untuk setiap satu titik sampel',
  },
  {
    icon: MapPin,
    value: 'Lima titik',
    label: 'jumlah bor yang realistis untuk satu lokasi',
  },
]

export default function Problem() {
  return (
    <section id="masalah" className="relative bg-neutral-950 px-5 py-24 sm:px-10 sm:py-32 md:px-14 scroll-mt-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel dark>Masalah</SectionLabel>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-white"
              style={{ letterSpacing: '-0.035em' }}
            >
              Metodenya akurat. Tapi{' '}
              <span className="font-playfair italic text-[#f0975d]">terlalu mahal</span> dan{' '}
              <span className="font-playfair italic text-[#f0975d]">terlalu lambat</span> untuk
              mencakup wilayah luas.
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="space-y-6 text-base leading-relaxed text-white/70">
            <p>
              Sebagian besar karbon yang tersimpan di mangrove, padang lamun, dan lumpur estuari
              masih dihitung dengan cara lama. Seseorang menancapkan bor sedimen, mengantongi sampel,
              mengirimnya ke lab, lalu menunggu berminggu-minggu untuk satu hasil pembakaran yang
              biayanya puluhan dolar per titik.
            </p>
            <p>
              Keterbatasan itulah yang diam-diam menghambat banyak kerja restorasi dan proyek karbon
              biru yang bergantung pada data pengukuran yang kuat.
            </p>
          </Reveal>
        </div>

        {/* The cost of the old way */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-3">
          {COSTS.map(({ icon: Icon, value, label }, i) => (
            <Reveal key={value} delay={0.1 + i * 0.08} className="bg-neutral-950 p-7">
              <Icon className="h-5 w-5 text-[#e8702a]" strokeWidth={1.75} />
              <p
                className="mt-5 text-2xl text-white sm:text-[28px]"
                style={{ letterSpacing: '-0.03em' }}
              >
                {value}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{label}</p>
            </Reveal>
          ))}
        </div>

        {/* Closing statement */}
        <Reveal delay={0.1}>
          <p
            className="mt-16 max-w-3xl text-xl leading-snug text-white sm:text-2xl md:text-[28px]"
            style={{ letterSpacing: '-0.03em' }}
          >
            Indonesia punya mangrove terluas di dunia, dan justru karena itu inilah tempat yang tepat
            untuk membereskan masalah ini.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
