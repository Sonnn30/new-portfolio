import { useEffect, useRef, useState } from 'react'

// Urutan array = urutan yang dilewati dot
const MILESTONES = [
  {
    period: '2023 - 2027',
    title: 'Bachelor of Computer Science Degree',
    place: 'Bina Nusantara University',
    description:
      'Mastering core computer science concepts including Algorithms & Data Structures, OOP, and Machine Learning. Successfully maintaining a 3.60 GPA while gaining practical expertise in full-stack development and artificial intelligence.',
    position: 'lg:left-[20px] lg:top-0',
    card: 'border-violet-400 bg-[#f0e0ff]',
    accent: 'text-violet-600',
    glow: 'shadow-[0_0_24px_rgba(139,92,246,0.55)]',
  },
  {
    period: '2025',
    title: 'HIMTI Organization',
    place: 'HIMTI - Web Development Activist & Frontend Developer',
    description:
      'Contributed as an Activist in Web Development Commission 3 to propose website feature enhancements. Developed the official HISHOT 2025 event website using ReactJS and Tailwind CSS within a 7-person team, successfully accommodating over 150 participants.',
    position: 'lg:left-[393px] lg:top-[400px]',
    card: 'border-blue-400 bg-[#c0e2ff]',
    accent: 'text-blue-600',
    glow: 'shadow-[0_0_24px_rgba(59,130,246,0.55)]',
  },
  {
    period: '2026',
    title: 'Back End Developer Intern',
    place: 'PT Inspiro',
    description:
      'Developed RESTful APIs using ASP.NET Core 8 strictly applying Clean Architecture principles. Automated CI/CD pipelines using Jenkins and collaborated with cross-functional teams (Frontend, QA, DevOps) to deliver reliable application releases.',
    position: 'lg:left-[767px] lg:top-0',
    card: 'border-green-500 bg-[#c6f0d2]',
    accent: 'text-green-700',
    glow: 'shadow-[0_0_24px_rgba(34,197,94,0.55)]',
  },
  {
    period: '2026 - 2027',
    title: 'Master of Computer Science Degree',
    place: 'Bina Nusantara University',
    description:
      'Enrolled in the Fast-Track Master’s program to accelerate degree completion. Directly transitioning into graduate-level coursework during Semester 7 in lieu of taking a traditional undergraduate thesis, advancing specialized knowledge in Artificial Intelligence.',
    position: 'lg:left-[1140px] lg:top-[400px]',
    card: 'border-orange-400 bg-[#ffe6c8]',
    accent: 'text-orange-600',
    glow: 'shadow-[0_0_24px_rgba(249,115,22,0.55)]',
  },
]

// Panjang scroll selama layar "ditahan". Makin besar, makin lambat dot-nya.
const SCROLL_LENGTH = '350vh'
const DESKTOP = '(min-width: 1024px)'
// Lebar desain desktop (px). Seluruh layout diskalakan dari ukuran ini.
const DESIGN_WIDTH = 1548
// Batas pembesaran di layar yang sangat lebar
const MAX_SCALE = 1.4

// Jalur: titik awal -> tengah tiap kartu -> titik akhir
function buildRoute(stage, cards) {
  const isDesktop = window.matchMedia(DESKTOP).matches
  const boxes = cards.map((el) => ({
    x: el.offsetLeft + el.offsetWidth / 2,
    y: el.offsetTop + el.offsetHeight / 2,
    halfW: el.offsetWidth / 2,
    halfH: el.offsetHeight / 2,
  }))
  const height = stage.offsetHeight

  const start = isDesktop ? { x: 12, y: 400 } : { x: boxes[0].x, y: 0 }
  const end = isDesktop ? { x: 1440, y: 200 } : { x: boxes[0].x, y: height - 16 }
  const points = [start, ...boxes, end]

  let total = 0
  const lengths = [0]
  const litAt = []

  for (let i = 1; i < points.length; i++) {
    const from = points[i - 1]
    const to = points[i]
    const dx = Math.abs(to.x - from.x)
    const dy = Math.abs(to.y - from.y)
    const segment = Math.hypot(dx, dy)
    total += segment
    lengths.push(total)

    // kartu menyala saat dot menyentuh tepinya
    const box = boxes[i - 1]
    if (box) {
      const inside = Math.min(1, box.halfW / (dx || 1), box.halfH / (dy || 1))
      litAt.push(total - segment * inside)
    }
  }

  return { points, lengths, litAt, total }
}

function pointAt({ points, lengths }, distance) {
  for (let i = 1; i < points.length; i++) {
    if (distance <= lengths[i]) {
      const t = (distance - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1)
      return {
        x: points[i - 1].x + (points[i].x - points[i - 1].x) * t,
        y: points[i - 1].y + (points[i].y - points[i - 1].y) * t,
      }
    }
  }
  return points[points.length - 1]
}

export default function Journey() {
  const sectionRef = useRef(null)
  const screenRef = useRef(null)
  const contentRef = useRef(null)
  const stageRef = useRef(null)
  const cardRefs = useRef([])
  const [route, setRoute] = useState(null)
  const [progress, setProgress] = useState(0)
  const [size, setSize] = useState({ width: 0, screen: 0, content: 0, desktop: true })

  // Ukur ulang setiap ukuran layar berubah
  useEffect(() => {
    const stage = stageRef.current
    const measure = () => {
      setRoute(buildRoute(stage, cardRefs.current))
      setSize({
        width: screenRef.current.clientWidth,
        screen: screenRef.current.clientHeight,
        content: contentRef.current.offsetHeight,
        desktop: window.matchMedia(DESKTOP).matches,
      })
    }
    const observer = new ResizeObserver(measure)
    ;[screenRef.current, contentRef.current, stage, ...cardRefs.current].forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Progress scroll: 0 (dot di awal) sampai 1 (dot di akhir)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const rect = sectionRef.current.getBoundingClientRect()
      const pinned = rect.height - screenRef.current.offsetHeight
      // 85% untuk animasi, 15% sisanya jeda agar semua kartu sempat terlihat menyala
      const value = -rect.top / (pinned * 0.85)
      setProgress(Math.min(1, Math.max(0, value)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const distance = route ? progress * route.total : 0
  const dot = route ? pointAt(route, distance) : null
  const line = route ? route.points.map((p) => `${p.x},${p.y}`).join(' ') : ''
  const end = route?.points[route.points.length - 1]

  // Desktop: besarkan/kecilkan agar pas dengan layar. HP/tablet: ukuran tetap, tampilan bergeser mengikuti dot.
  let transform = 'none'
  if (size.desktop) {
    const scale =
      Math.min(MAX_SCALE, size.width / DESIGN_WIDTH, (size.screen - 64) / size.content) || 1
    transform = `scale(${scale})`
  } else if (dot && stageRef.current) {
    const overflow = Math.max(0, size.content + 96 - size.screen)
    const follow = stageRef.current.offsetTop + dot.y + 48 - size.screen / 2
    transform = `translateY(${-Math.min(overflow, Math.max(0, follow))}px)`
  }

  return (
    <section ref={sectionRef} id="journey" className="relative w-full" style={{ height: SCROLL_LENGTH }}>
      {/* bagian ini diam di layar selama section di-scroll */}
      <div ref={screenRef} className="sticky top-0 flex h-svh w-full items-start justify-center overflow-hidden lg:items-center">
        <div
          ref={contentRef}
          className="w-full shrink-0 px-6 max-lg:mt-12 lg:w-[var(--design-width)]"
          style={{ transform, '--design-width': `${DESIGN_WIDTH}px` }}>
          <h2 className="mb-12 text-center text-4xl font-bold text-blue-500 lg:mb-30 lg:text-5xl">Journey &amp; Milestones</h2>

          <div
            ref={stageRef}
            className="relative mx-auto flex max-w-[1500px] flex-col items-center gap-10 py-12 lg:block lg:h-[780px] lg:py-0"
          >
            {route && (
              <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
                {/* jalur redup */}
                <polyline points={line} fill="none" className="stroke-blue-500/20" strokeWidth="4" strokeLinejoin="round" />
                {/* jalur yang sudah dilewati */}
                <polyline
                  points={line}
                  fill="none"
                  className="stroke-blue-500 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  strokeDasharray={`${distance} ${route.total}`}
                />
                {/* titik awal */}
                <circle cx={route.points[0].x} cy={route.points[0].y} r="6" className="fill-blue-100 stroke-blue-500" strokeWidth="2" />
                {/* titik akhir */}
                <circle cx={end.x} cy={end.y} r="20" className="fill-blue-100 stroke-blue-500/50" strokeWidth="2" />
                <circle cx={end.x} cy={end.y} r="12" className={progress === 1 ? 'fill-blue-500' : 'fill-blue-500/25'} />
                {/* dot yang bergerak */}
                <circle cx={dot.x} cy={dot.y} r="8" className="fill-blue-500 stroke-white drop-shadow-[0_0_10px_rgba(59,130,246,1)]" strokeWidth="3" />
              </svg>
            )}

            {MILESTONES.map((item, i) => {
              const lit = route !== null && progress > 0 && distance >= route.litAt[i]
              return (
                <article
                  key={item.title}
                  ref={(el) => {
                    cardRefs.current[i] = el
                  }}
                  className={`relative w-full max-w-sm rounded-lg border p-5 transition-all duration-500 motion-reduce:transition-none lg:absolute lg:min-h-[350px] lg:w-[360px] lg:p-6 ${item.position} ${item.card} ${
                    lit ? `${item.glow} scale-105` : 'grayscale-[80%]'
                  }`}
                >
                  <div className={`transition-opacity duration-500 ${lit ? 'opacity-100' : 'opacity-40'}`}>
                    <p className={`mb-2 text-xs font-semibold lg:text-base ${item.accent}`}>{item.period}</p>
                    <h3 className="mb-2 text-base font-bold leading-tight text-slate-900 lg:text-[22px]">{item.title}</h3>
                    <p className="mb-3 text-xs text-slate-700 lg:text-sm">{item.place}</p>
                    <p className="text-xs leading-relaxed text-slate-700 lg:text-base lg:leading-normal">{item.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}