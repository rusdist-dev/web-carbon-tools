import { useEffect, useRef, useState } from 'react'
import { AlertTriangle, Table2 } from 'lucide-react'
import { CAMPAIGN, IS_SAMPLE_DATA, READINGS, type Reading } from '../data/fieldData'

/* Chart tokens — light surface only, matching the page. */
const SURFACE = '#ffffff'
const SERIES = '#2a78d6'
const GRID = '#e1e0d9'
const AXIS = '#c3c2b7'
const MUTED = '#898781'

const MARGIN = { top: 18, right: 28, bottom: 52, left: 58 }
const DOT_R = 5

/** Domain is shared by both axes so the 1:1 line stays meaningful. */
function niceMax(values: number[]) {
  const max = Math.max(...values)
  return Math.ceil(max / 2) * 2
}

function ticksFor(max: number) {
  const step = max <= 4 ? 1 : 2
  const out: number[] = []
  for (let v = 0; v <= max; v += step) out.push(v)
  return out
}

export default function CarbonChart() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [hovered, setHovered] = useState<{ point: Reading; cx: number; cy: number } | null>(null)
  const [showTable, setShowTable] = useState(false)

  // Render the SVG at real pixel size so axis text never scales down.
  useEffect(() => {
    const node = wrapRef.current
    if (!node) return
    const observer = new ResizeObserver((entries) => {
      setWidth(entries[0].contentRect.width)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const height = Math.round(Math.min(Math.max(width * 0.68, 300), 460))
  const plotW = Math.max(width - MARGIN.left - MARGIN.right, 0)
  const plotH = Math.max(height - MARGIN.top - MARGIN.bottom, 0)

  const max = niceMax([...READINGS.map((r) => r.sensor), ...READINGS.map((r) => r.reference)])
  const ticks = ticksFor(max)
  const x = (v: number) => MARGIN.left + (v / max) * plotW
  const y = (v: number) => MARGIN.top + plotH - (v / max) * plotH

  return (
    <figure className="m-0">
      <div className="rounded-2xl bg-white p-5 ring-1 ring-black/10 sm:p-7">
        {/* Title block */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-neutral-900">
              Pembacaan probe vs karbon sedimen acuan
            </h3>
            <p className="mt-1 text-sm text-neutral-500">
              {READINGS.length} titik di sepanjang gradien rendah ke tinggi · {CAMPAIGN.unit}
            </p>
          </div>
          <button
            onClick={() => setShowTable((v) => !v)}
            className="flex shrink-0 items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-xs font-medium text-neutral-700 transition-colors hover:bg-black/5"
          >
            <Table2 className="h-3.5 w-3.5" />
            {showTable ? 'Lihat grafik' : 'Lihat tabel'}
          </button>
        </div>

        {IS_SAMPLE_DATA && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#fdf3e7] px-4 py-3 ring-1 ring-[#e8702a]/25">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#b3541a]" strokeWidth={2} />
            <p className="text-xs leading-relaxed text-[#7a3a12]">
              <strong className="font-semibold">Data contoh, bukan hasil pengukuran.</strong> Angka
              pada grafik ini dibuat hanya untuk menampilkan bentuk visualnya. Ganti isi{' '}
              <code className="rounded bg-black/5 px-1 py-0.5 font-mono text-[11px]">
                src/data/fieldData.ts
              </code>{' '}
              dengan dataset Segara Anakan yang sebenarnya.
            </p>
          </div>
        )}

        {/* Plot */}
        <div ref={wrapRef} className={`relative mt-6 ${showTable ? 'hidden' : ''}`}>
          {width > 0 && (
            <svg width={width} height={height} role="img" aria-label="Diagram sebar pembacaan probe terhadap karbon sedimen acuan">
              {/* Gridlines */}
              {ticks.map((t) => (
                <g key={`g${t}`}>
                  <line x1={MARGIN.left} y1={y(t)} x2={MARGIN.left + plotW} y2={y(t)} stroke={GRID} strokeWidth={1} />
                  <line x1={x(t)} y1={MARGIN.top} x2={x(t)} y2={MARGIN.top + plotH} stroke={GRID} strokeWidth={1} />
                </g>
              ))}

              {/* Axes */}
              <line x1={MARGIN.left} y1={MARGIN.top + plotH} x2={MARGIN.left + plotW} y2={MARGIN.top + plotH} stroke={AXIS} strokeWidth={1} />
              <line x1={MARGIN.left} y1={MARGIN.top} x2={MARGIN.left} y2={MARGIN.top + plotH} stroke={AXIS} strokeWidth={1} />

              {/* Ticks */}
              {ticks.map((t) => (
                <text key={`ty${t}`} x={MARGIN.left - 10} y={y(t)} textAnchor="end" dominantBaseline="middle" fontSize={12} fill={MUTED} style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {t}
                </text>
              ))}
              {ticks.map((t) => (
                <text key={`tx${t}`} x={x(t)} y={MARGIN.top + plotH + 20} textAnchor="middle" fontSize={12} fill={MUTED} style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {t}
                </text>
              ))}

              {/* 1:1 reference line */}
              <line x1={x(0)} y1={y(0)} x2={x(max)} y2={y(max)} stroke={AXIS} strokeWidth={1} />
              <text x={x(max) - 6} y={y(max) + 16} textAnchor="end" fontSize={11} fill={MUTED}>
                garis 1:1
              </text>

              {/* Axis titles */}
              <text x={MARGIN.left + plotW / 2} y={height - 6} textAnchor="middle" fontSize={12} fill={MUTED}>
                Pembacaan probe di lokasi (%C)
              </text>
              <text transform={`translate(14 ${MARGIN.top + plotH / 2}) rotate(-90)`} textAnchor="middle" fontSize={12} fill={MUTED}>
                Karbon sedimen acuan (%C)
              </text>

              {/* Points — surface ring keeps overlaps legible */}
              {READINGS.map((r) => (
                <circle
                  key={r.station}
                  cx={x(r.sensor)}
                  cy={y(r.reference)}
                  r={DOT_R}
                  fill={SERIES}
                  stroke={SURFACE}
                  strokeWidth={2}
                />
              ))}

              {/* Oversized transparent hit targets */}
              {READINGS.map((r) => (
                <circle
                  key={`hit-${r.station}`}
                  cx={x(r.sensor)}
                  cy={y(r.reference)}
                  r={14}
                  fill="transparent"
                  onMouseEnter={() => setHovered({ point: r, cx: x(r.sensor), cy: y(r.reference) })}
                  onMouseLeave={() => setHovered(null)}
                  style={{ cursor: 'pointer' }}
                />
              ))}
            </svg>
          )}

          {/* Tooltip */}
          {hovered && (
            <div
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg bg-neutral-900 px-3 py-2 text-xs text-white shadow-lg"
              style={{ left: hovered.cx, top: hovered.cy - 12 }}
            >
              <div className="font-semibold">{hovered.point.station}</div>
              <div className="mt-1 flex items-center gap-1.5 text-white/80">
                <span className="inline-block h-2 w-2 rounded-full" style={{ background: SERIES }} />
                Probe {hovered.point.sensor.toFixed(1)} · Acuan {hovered.point.reference.toFixed(1)} %C
              </div>
            </div>
          )}
        </div>

        {/* Table view */}
        {showTable && (
          <div className="mt-6 max-h-[420px] overflow-auto rounded-xl ring-1 ring-black/10">
            <table className="w-full border-collapse text-sm">
              <thead className="sticky top-0 bg-[#f4f4f5] text-left">
                <tr>
                  <th className="px-4 py-2.5 font-semibold text-neutral-700">Titik</th>
                  <th className="px-4 py-2.5 font-semibold text-neutral-700">Probe (%C)</th>
                  <th className="px-4 py-2.5 font-semibold text-neutral-700">Acuan (%C)</th>
                </tr>
              </thead>
              <tbody style={{ fontVariantNumeric: 'tabular-nums' }}>
                {READINGS.map((r) => (
                  <tr key={r.station} className="border-t border-black/5">
                    <td className="px-4 py-2 text-neutral-900">{r.station}</td>
                    <td className="px-4 py-2 text-neutral-700">{r.sensor.toFixed(1)}</td>
                    <td className="px-4 py-2 text-neutral-700">{r.reference.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <figcaption className="mt-4 text-sm text-neutral-500">
        {CAMPAIGN.duration} · {CAMPAIGN.location}. Titik yang jatuh di dekat garis 1:1 berarti
        pembacaan probe sejalan dengan karbon sedimen acuan.
      </figcaption>
    </figure>
  )
}
