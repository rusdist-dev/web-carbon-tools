import { CONTACT } from './Funding'

const LINKS = [
  { label: 'Masalah', href: '#masalah' },
  { label: 'Sensor', href: '#sensor' },
  { label: 'Bukti lapangan', href: '#bukti' },
  { label: 'Pengguna', href: '#pengguna' },
  { label: 'Dampak', href: '#dampak' },
  { label: 'Pendanaan', href: '#pendanaan' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950 px-5 py-12 sm:px-10 md:px-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <a href="#hero" className="flex items-center gap-2">
          <svg width="22" height="22" viewBox="0 0 256 256" fill="#ffffff" aria-hidden="true">
            <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
          </svg>
          <span className="font-playfair text-xl italic text-white">TerraS</span>
        </a>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="text-sm text-white/55 transition-colors hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href={`mailto:${CONTACT.email}`}
          className="text-sm text-white/55 transition-colors hover:text-white"
        >
          {CONTACT.email}
        </a>
      </div>
    </footer>
  )
}
