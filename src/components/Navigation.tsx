import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Masalah', href: '#masalah' },
  { label: 'Sensor', href: '#sensor' },
  { label: 'Bukti Lapangan', href: '#bukti' },
  { label: 'Pengguna', href: '#pengguna' },
  { label: 'Dampak', href: '#dampak' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // The nav floats over both light and dark sections, so once the page moves it
  // takes its own opaque backdrop instead of relying on the section beneath it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 transition-colors duration-300 sm:p-5 ${
        scrolled ? 'bg-white/85 backdrop-blur-lg border-b border-black/5' : ''
      }`}
    >
      {/* Logo + wordmark */}
      <a href="#hero" className="flex items-center gap-2">
        <svg width="26" height="26" viewBox="0 0 256 256" fill="#111111" aria-hidden="true">
          <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
        </svg>
        <span className="text-neutral-900 text-2xl font-playfair italic">TerraS</span>
      </a>

      {/* Center pill */}
      <div
        className={`hidden md:flex absolute left-1/2 -translate-x-1/2 rounded-full px-2 py-2 items-center gap-1 transition-colors ${
          scrolled ? 'bg-transparent' : 'bg-black/5 backdrop-blur-md border border-black/10'
        }`}
      >
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            className="px-4 py-1.5 rounded-full text-sm font-medium text-neutral-600 hover:bg-black/5 hover:text-neutral-900 transition-colors"
          >
            {label}
          </a>
        ))}
      </div>

      {/* Right: desktop CTA */}
      <a
        href="#pendanaan"
        className="hidden md:block bg-neutral-900 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-neutral-800 transition-colors"
      >
        Dukung Proyek
      </a>

      {/* Right: mobile hamburger */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        aria-expanded={open}
        className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-black/5 backdrop-blur-md border border-black/10 text-neutral-900 transition-colors hover:bg-black/10"
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Mobile panel */}
      {open && (
        <div className="md:hidden absolute top-full left-4 right-4 mt-2 flex flex-col gap-1 bg-white/95 backdrop-blur-md border border-black/10 shadow-lg shadow-black/5 rounded-2xl p-3">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="px-4 py-2 rounded-full text-sm font-medium text-neutral-600 hover:bg-black/5 hover:text-neutral-900 transition-colors text-left"
            >
              {label}
            </a>
          ))}
          <a
            href="#pendanaan"
            onClick={() => setOpen(false)}
            className="mt-1 bg-neutral-900 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-neutral-800 text-center transition-colors"
          >
            Dukung Proyek
          </a>
        </div>
      )}
    </nav>
  )
}
