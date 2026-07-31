import { CheckCircle2 } from 'lucide-react'

const CURRENT_TRL = 5

const STAGES = [
  { range: 'TRL 1–3', label: 'Riset dasar dan pembuktian konsep' },
  { range: 'TRL 4–6', label: 'Purwarupa diuji di lingkungan yang relevan' },
  { range: 'TRL 7–9', label: 'Sistem terbukti dan siap dipakai luas' },
]

export default function TrlScale() {
  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-black/10 sm:p-7">
      <div className="flex items-center gap-2">
        <CheckCircle2 className="h-4 w-4 text-[#0ca30c]" strokeWidth={2} />
        <h3 className="text-base font-semibold text-neutral-900">Tingkat kesiapan teknologi</h3>
      </div>

      <div className="mt-6 flex items-baseline gap-3">
        <span className="text-5xl leading-none text-neutral-900" style={{ letterSpacing: '-0.04em' }}>
          TRL {CURRENT_TRL}
        </span>
        <span className="text-sm text-neutral-500">dari 9</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-neutral-700">
        Purwarupa sudah tervalidasi di lingkungan yang relevan — sudah melewati tahap riset murni,
        dengan data lapangan nyata di belakangnya.
      </p>

      {/* Nine-step scale, filled through the current level */}
      <div className="mt-7">
        <div className="flex gap-1.5" role="img" aria-label={`Tingkat kesiapan teknologi ${CURRENT_TRL} dari 9`}>
          {Array.from({ length: 9 }, (_, i) => {
            const step = i + 1
            const reached = step <= CURRENT_TRL
            return (
              <div key={step} className="flex-1">
                <div
                  className={`h-2 rounded-full ${
                    step === CURRENT_TRL ? 'bg-[#e8702a]' : reached ? 'bg-[#e8702a]/35' : 'bg-black/10'
                  }`}
                />
                <div
                  className={`mt-2 text-center text-[11px] ${
                    step === CURRENT_TRL ? 'font-semibold text-neutral-900' : 'text-neutral-400'
                  }`}
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {step}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <dl className="mt-6 space-y-3 border-t border-black/5 pt-5">
        {STAGES.map(({ range, label }) => (
          <div key={range} className="flex gap-3 text-sm">
            <dt
              className={`w-20 shrink-0 font-medium ${
                range === 'TRL 4–6' ? 'text-neutral-900' : 'text-neutral-400'
              }`}
            >
              {range}
            </dt>
            <dd className={range === 'TRL 4–6' ? 'text-neutral-700' : 'text-neutral-400'}>{label}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
