import { useEffect, useRef, useState } from 'react'
import { MousePointer2 } from 'lucide-react'
import bgImage1 from '../assets/sensor-pov-miring.png'
import bgImage2 from '../assets/detail-sensor.png'

const BG_IMAGE_1 = bgImage1

const BG_IMAGE_2 = bgImage2

const SPOTLIGHT_R = 260

type RevealLayerProps = {
  image: string
  cursorX: number
  cursorY: number
}

function RevealLayer({ image, cursorX, cursorY }: RevealLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const revealRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })

  // Size the offscreen canvas to the viewport on mount + resize.
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      setSize({ w: window.innerWidth, h: window.innerHeight })
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  // Paint the soft radial spotlight and use it as the mask for the reveal image.
  useEffect(() => {
    const canvas = canvasRef.current
    const reveal = revealRef.current
    if (!canvas || !reveal || size.w === 0 || size.h === 0) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const gradient = ctx.createRadialGradient(cursorX, cursorY, 0, cursorX, cursorY, SPOTLIGHT_R)
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
    gradient.addColorStop(0.4, 'rgba(255, 255, 255, 1)')
    gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.75)')
    gradient.addColorStop(0.75, 'rgba(255, 255, 255, 0.4)')
    gradient.addColorStop(0.88, 'rgba(255, 255, 255, 0.12)')
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')

    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(cursorX, cursorY, SPOTLIGHT_R, 0, Math.PI * 2)
    ctx.fill()

    const mask = `url(${canvas.toDataURL()})`
    reveal.style.maskImage = mask
    reveal.style.setProperty('-webkit-mask-image', mask)
    reveal.style.maskSize = '100% 100%'
    reveal.style.setProperty('-webkit-mask-size', '100% 100%')
  }, [cursorX, cursorY, size, image])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ display: 'none' }}
      />
      <div
        ref={revealRef}
        className="absolute inset-0 bg-center bg-cover bg-no-repeat z-30 pointer-events-none"
        style={{ backgroundImage: `url(${image})` }}
      />
    </>
  )
}

export default function Hero() {
  const mouse = useRef({ x: -999, y: -999 })
  const smooth = useRef({ x: -999, y: -999 })
  const rafRef = useRef<number | null>(null)
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 })

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', onMouseMove)

    const tick = () => {
      smooth.current.x += (mouse.current.x - smooth.current.x) * 0.1
      smooth.current.y += (mouse.current.y - smooth.current.y) * 0.1
      setCursorPos({ x: smooth.current.x, y: smooth.current.y })
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden h-screen bg-[#f4f4f5]"
      style={{ height: '100dvh' }}
    >
      {/* Base image */}
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10 hero-zoom"
        style={{ backgroundImage: `url(${BG_IMAGE_1})` }}
      />

      {/* Cursor-following spotlight reveal */}
      <RevealLayer image={BG_IMAGE_2} cursorX={cursorPos.x} cursorY={cursorPos.y} />

      {/* Heading */}
      <div className="absolute top-[14%] left-0 right-0 z-50 flex flex-col items-center text-center px-5 pointer-events-none">
        <h1 className="text-neutral-900 leading-[1.02]">
          <span
            className="block font-playfair italic font-normal text-4xl sm:text-5xl md:text-6xl hero-anim hero-reveal"
            style={{ letterSpacing: '-0.03em', animationDelay: '0.25s' }}
          >
            A Portable Carbon Sensor
          </span>
          {/* <span
            className="block font-normal text-4xl sm:text-5xl md:text-6xl mt-1 hero-anim hero-reveal"
            style={{ letterSpacing: '-0.04em', animationDelay: '0.42s' }}
          >
            for Rapid Belowground Blue Carbon Assessment
          </span> */}
        </h1>
      </div>

      {/* Bottom-left: hint for the spotlight interaction */}
      <div
        className="hidden sm:flex absolute bottom-14 left-10 md:left-14 max-w-[240px] z-50 items-start gap-2.5 hero-anim hero-fade"
        style={{ animationDelay: '0.7s' }}
      >
        <MousePointer2 className="w-4 h-4 mt-0.5 shrink-0 text-[#e8702a]" />
        <p className="text-sm text-neutral-700 leading-relaxed">
          Gerakkan kursor ke atas probe untuk melihat komponen di dalamnya.
        </p>
      </div>

      {/* Bottom-right: subheading + CTA */}
      <div
        className="absolute bottom-10 sm:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 max-w-full sm:max-w-[330px] z-50 flex flex-col items-start gap-4 sm:gap-5 hero-anim hero-fade"
        style={{ animationDelay: '0.85s' }}
      >
        <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
          Sebuah probe sensor yang berfungsi menghitung stok karbon belowground secara in-situ,
          sehingga mengukur karbon biru tidak lagi harus melakukan pengambilan sampel dan melakukan
          analisis laboratorium.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#pendanaan"
            className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30"
          >
            Dukung proyek ini
          </a>
          <a
            href="#bukti"
            className="text-sm font-medium text-neutral-900 px-5 py-3 rounded-full border border-black/15 hover:bg-black/5 transition-colors"
          >
            Lihat bukti lapangan
          </a>
        </div>
      </div>
    </section>
  )
}
