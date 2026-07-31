import { Sprout, Leaf, GraduationCap } from 'lucide-react'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'
import sensorPrototype from '../assets/sensor-prototype.png'

/** Who can hold the same tool, per the section copy. */
const HOLDERS = [
  { icon: Sprout, label: 'Tim restorasi' },
  { icon: Leaf, label: 'Tim proyek karbon' },
  { icon: GraduationCap, label: 'Kelompok kampus' },
]

export default function Users() {
  return (
    <section id="pengguna" className="relative bg-white px-5 py-24 sm:px-10 sm:py-32 md:px-14 scroll-mt-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <Reveal>
              <SectionLabel>Target pengguna</SectionLabel>
            </Reveal>

            <Reveal>
              <h2
                className="mt-10 text-3xl leading-[1.1] text-neutral-900 sm:text-4xl md:text-5xl"
                style={{ letterSpacing: '-0.035em' }}
              >
                Cukup murah untuk{' '}
                <span className="font-playfair italic text-[#e8702a]">ada di mana-mana</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 space-y-6 text-base leading-relaxed text-neutral-700">
                <p>
                  Karena murah dan mandiri, alat yang sama bisa berada di tangan tim restorasi, tim
                  proyek karbon, atau kelompok kampus, bukan cuma laboratorium berdana besar. Justru
                  itulah intinya.
                </p>
                <p>
                  Negara-negara yang menyimpan karbon biru paling banyak selama ini punya akses paling
                  terbatas untuk mengukurnya, dan alat ini menutup jarak itu.
                </p>
              </div>
            </Reveal>

            <div className="mt-10 flex flex-wrap gap-3">
              {HOLDERS.map(({ icon: Icon, label }, i) => (
                <Reveal
                  key={label}
                  delay={0.12 + i * 0.07}
                  className="flex items-center gap-2.5 rounded-full bg-[#f4f4f5] px-5 py-2.5 ring-1 ring-black/5"
                >
                  <Icon className="h-4 w-4 text-[#e8702a]" strokeWidth={1.75} />
                  <span className="text-sm font-medium text-neutral-900">{label}</span>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.12}>
            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-3xl bg-[#f4f4f5] ring-1 ring-black/5 sm:max-w-[340px]">
              <img
                src={sensorPrototype}
                width={941}
                height={1672}
                alt="Purwarupa probe sensor karbon dalam dua tampilan: selongsong tertutup dengan empat elektroda di ujung bawah, dan tampilan tembus pandang yang memperlihatkan badan sensor di dalamnya."
                className="w-full"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
