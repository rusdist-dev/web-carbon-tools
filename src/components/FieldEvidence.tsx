import Reveal from './Reveal'
import SectionLabel from './SectionLabel'
import CarbonChart from './CarbonChart'
import TrlScale from './TrlScale'

export default function FieldEvidence() {
  return (
    <section id="bukti" className="relative bg-[#f4f4f5] px-5 py-24 sm:px-10 sm:py-32 md:px-14 scroll-mt-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel>Bukti lapangan</SectionLabel>
        </Reveal>

        <Reveal>
          <h2
            className="mt-10 max-w-4xl text-3xl leading-[1.1] text-neutral-900 sm:text-4xl md:text-5xl"
            style={{ letterSpacing: '-0.035em' }}
          >
            Sudah diuji coba di area mangrove{' '}
            <span className="font-playfair italic text-[#e8702a]">Segara Anakan</span>
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-neutral-700">
            Ini bukan sekadar ide di atas kertas. Kami sudah menjalankan kampanye lapangan perdana
            selama dua minggu di laguna Segara Anakan, Jawa Tengah, sebuah sistem mangrove dan estuari
            yang nyata, dengan memasangkan pembacaan di lokasi dan karbon sedimen hasil pengukuran di
            sepanjang gradien alami dari rendah ke tinggi.
          </p>
        </Reveal>

        {/* Chart + readiness level */}
        <div className="mt-14 grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:items-start">
          <Reveal delay={0.1}>
            <CarbonChart />
          </Reveal>
          <Reveal delay={0.18}>
            <TrlScale />
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <p
            className="mt-16 max-w-4xl text-xl leading-snug text-neutral-900 sm:text-2xl md:text-[28px]"
            style={{ letterSpacing: '-0.03em' }}
          >
            Ini adalah teknologi kelautan yang praktis, sudah melewati tahap riset murni, dengan data
            lapangan nyata di belakangnya dan jalur yang jelas untuk benar-benar dipakai banyak orang.
            Alat ini mendorong kesehatan laut dengan membuka satu hal yang sama-sama menjadi tumpuan
            restorasi pesisir yang kredibel.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
