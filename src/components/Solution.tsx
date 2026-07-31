import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'
import detailSensorText from '../assets/detail-sensor-text.png'

/** Old workflow vs. the probe, on the three axes the copy calls out. */
const COMPARISON = [
  { axis: 'Waktu per titik', before: 'Berminggu-minggu', after: 'Hitungan detik' },
  { axis: 'Biaya per sampel', before: 'Puluhan dolar', after: 'Jauh lebih kecil' },
  { axis: 'Kerapatan data per lokasi', before: 'Lima titik bor', after: 'Ratusan pembacaan' },
]

export default function Solution() {
  return (
    <section id="sensor" className="relative bg-white px-5 py-24 sm:px-10 sm:py-32 md:px-14 scroll-mt-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel>Yang dilakukan sensor</SectionLabel>
        </Reveal>

        <Reveal>
          <h2
            className="mt-10 max-w-4xl text-3xl leading-[1.1] text-neutral-900 sm:text-4xl md:text-5xl"
            style={{ letterSpacing: '-0.035em' }}
          >
            Hasil dalam <span className="font-playfair italic text-[#e8702a]">hitungan detik</span>,
            bukan berhari-hari bahkan berminggu-minggu.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 text-base leading-relaxed text-neutral-700 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={0.08}>
            <p>
              Sensor ini adalah probe ringkas yang mengukur karbon organik sedimen di lapangan,
              langsung di tempat. Pembacaan karbon dalam hitungan detik alih-alih antre di lab, dengan
              biaya per sampel yang jauh lebih kecil, dan bisa diambil di mana pun orang bisa berdiri.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p>
              Begitu setiap pengukuran jadi murah dan seketika, Anda berhenti menghemat-hemat data.
              Satu lokasi yang dulu hanya dapat lima titik bor kini bisa mendapat ratusan pembacaan,
              dan itulah beda antara menebak-nebak sebaran karbon di sebuah lokasi dan benar-benar
              memetakannya.
            </p>
          </Reveal>
        </div>

        {/* Exploded view */}
        <Reveal delay={0.1}>
          <figure className="mt-16">
            <a
              href={detailSensorText}
              target="_blank"
              rel="noreferrer"
              className="group block overflow-hidden rounded-3xl bg-[#f4f4f5] ring-1 ring-black/5"
            >
              <img
                src={detailSensorText}
                width={1672}
                height={941}
                alt="Diagram terurai probe multifungsi tanah dengan sebelas komponen berlabel: elektroda 4 titik, jendela optik, sensor multispektral AS7265X, modul sensor tanah NPK dan suhu-kelembaban, casing depan, mikrokontroler ESP32, casing tengah, seal O-ring, casing belakang, modul komunikasi RS485, dan konektor kabel kedap air."
                className="w-full transition-transform duration-500 group-hover:scale-[1.01]"
                loading="lazy"
              />
            </a>
            <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-2 text-sm text-neutral-500">
              <span>
                Kandungan karbon dibaca oleh sensor multispektral AS7265X, dengan ESP32 sebagai
                pengolah data dan RS485 untuk keluaran ke logger.
              </span>
              <a
                href={detailSensorText}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900"
              >
                Buka ukuran penuh
              </a>
            </figcaption>
          </figure>
        </Reveal>

        {/* Before / after */}
        <div className="mt-16 overflow-hidden rounded-2xl ring-1 ring-black/10">
          <div className="grid grid-cols-[1fr_auto_1fr] gap-x-4 bg-[#f4f4f5] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500 sm:grid-cols-[1.2fr_1fr_auto_1fr] sm:px-8">
            <span className="hidden sm:block">Aspek</span>
            <span>Cara lama</span>
            <span aria-hidden="true" />
            <span className="text-neutral-900">Sensor ini</span>
          </div>
          {COMPARISON.map(({ axis, before, after }, i) => (
            <Reveal
              key={axis}
              delay={i * 0.08}
              className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-4 border-t border-black/5 bg-white px-6 py-5 sm:grid-cols-[1.2fr_1fr_auto_1fr] sm:px-8"
            >
              <span className="col-span-3 mb-2 text-sm font-medium text-neutral-900 sm:col-span-1 sm:mb-0">
                {axis}
              </span>
              <span className="text-sm text-neutral-400 line-through decoration-neutral-300">
                {before}
              </span>
              <ArrowRight className="h-4 w-4 text-[#e8702a]" strokeWidth={2} aria-hidden="true" />
              <span className="text-sm font-medium text-neutral-900">{after}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
