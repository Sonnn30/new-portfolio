import { useEffect, useRef, useState } from 'react'

// Urutan array = urutan yang dilewati dot
const STACKS = [
  {
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'Javascript', 'React JS', 'Tailwind CSS'],
    position: 'md:left-[27%] md:top-0 md:w-[35%]',
    card: 'border-blue-400 bg-[#c8e6ff]',
    chip: 'border-blue-400',
    glow: 'shadow-[0_0_24px_rgba(59,130,246,0.55)]',
  },
  {
    title: 'Backend',
    skills: ['Python', 'C#', 'Fast API', 'ASP .NET', 'MySQL', 'PostgreSQL'],
    position: 'md:left-[65%] md:top-[30%] md:w-[35%]',
    card: 'border-green-500 bg-[#c6f0d2]',
    chip: 'border-green-500',
    glow: 'shadow-[0_0_24px_rgba(34,197,94,0.55)]',
  },
  {
    title: 'AI Development',
    skills: ['Python', 'LangGraph', 'LangChain', 'LangSmith', 'Tensorflow', 'Pytorch', 'CrewAI'],
    position: 'md:left-[59%] md:top-[79%] md:w-[36%]',
    card: 'border-orange-400 bg-[#ffe0c2]',
    chip: 'border-orange-400',
    glow: 'shadow-[0_0_24px_rgba(249,115,22,0.55)]',
  },
  {
    title: 'Design',
    skills: ['Figma', 'UI/UX', 'Web Design', 'Prototyping'],
    position: 'md:left-0 md:top-[71%] md:w-[27%]',
    card: 'border-violet-400 bg-[#e6d4fb]',
    chip: 'border-violet-400',
    glow: 'shadow-[0_0_24px_rgba(139,92,246,0.55)]',
  },
]

// Hitung jalur: titik awal -> tengah tiap kartu
function buildRoute(stage, cards) {
  const isDesktop = window.matchMedia('(min-width: 768px)').matches
  const boxes = cards.map((el) => ({
    x: el.offsetLeft + el.offsetWidth / 2,
    y: el.offsetTop + el.offsetHeight / 2,
    halfW: el.offsetWidth / 2,
    halfH: el.offsetHeight / 2,
  }))

  // Desktop: mulai dari tengah area. Mobile: mulai dari atas.
  const start = {
    x: boxes[0].x,
    y: isDesktop ? stage.offsetHeight * 0.61 : 0,
  }
  const points = [start, ...boxes]

  let total = 0
  const lengths = [0]
  const litAt = []

  boxes.forEach((box, i) => {
    const from = points[i]
    const dx = Math.abs(box.x - from.x)
    const dy = Math.abs(box.y - from.y)
    const segment = Math.hypot(dx, dy)
    // bagian segmen yang sudah berada di dalam kartu
    const inside = Math.min(1, box.halfW / (dx || 1), box.halfH / (dy || 1))
    total += segment
    lengths.push(total)
    // kartu menyala saat dot menyentuh tepinya
    litAt.push(total - segment * inside)
  })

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

// Panjang scroll selama layar "ditahan". Makin besar, makin lambat dot-nya.
const SCROLL_LENGTH = '300vh'

export default function TechStack() {
  const sectionRef = useRef(null)
  const screenRef = useRef(null)
  const contentRef = useRef(null)
  const stageRef = useRef(null)
  const cardRefs = useRef([])
  const [route, setRoute] = useState(null)
  const [progress, setProgress] = useState(0)
  const [scale, setScale] = useState(1)

  // Kecilkan isi kalau lebih tinggi dari layar, supaya tidak terpotong
  useEffect(() => {
    const screen = screenRef.current
    const content = contentRef.current
    const fit = () => setScale(Math.min(1, (screen.clientHeight - 96) / content.offsetHeight))
    const observer = new ResizeObserver(fit)
    observer.observe(screen)
    observer.observe(content)
    return () => observer.disconnect()
  }, [])

  // Ukur ulang posisi kartu setiap ukuran layar berubah
  useEffect(() => {
    const stage = stageRef.current
    const measure = () => setRoute(buildRoute(stage, cardRefs.current))
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    cardRefs.current.forEach((card) => observer.observe(card))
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

  return (
    <section ref={sectionRef} id="tech-stack" className="relative w-full" style={{ height: SCROLL_LENGTH }}>
      {/* bagian ini diam di layar selama section di-scroll */}
      <div ref={screenRef} className="sticky top-0 flex h-svh w-full items-center justify-center overflow-hidden">
        <div ref={contentRef} className="w-full shrink-0 px-6" style={{ transform: `scale(${scale})` }}>
          <h2 className="mb-8 text-center text-4xl font-bold text-blue-500 md:mb-16">Tech Stack</h2>

          <div
            ref={stageRef}
            className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 pt-10 md:block md:h-[560px] md:pt-0"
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
                {/* dot yang bergerak */}
                <circle cx={dot.x} cy={dot.y} r="8" className="fill-blue-500 stroke-white drop-shadow-[0_0_10px_rgba(59,130,246,1)]" strokeWidth="3" />
              </svg>
            )}

            {STACKS.map((stack, i) => {
              const lit = route !== null && progress > 0 && distance >= route.litAt[i]
              return (
                <div
                  key={stack.title}
                  ref={(el) => {
                    cardRefs.current[i] = el
                  }}
                  className={`relative w-full max-w-xs rounded-lg border p-4 transition-all duration-500 motion-reduce:transition-none md:absolute md:max-w-none ${stack.position} ${stack.card} ${
                    lit ? `${stack.glow} scale-105` : 'grayscale-[80%]'
                  }`}
                >
                  {/* isi yang diredupkan, latar tetap solid agar garis tidak tembus */}
                  <div className={`transition-opacity duration-500 ${lit ? 'opacity-100' : 'opacity-40'}`}>
                    <h3 className="mb-3 text-lg font-semibold text-slate-800">{stack.title}</h3>
                    <ul className="flex flex-wrap gap-2">
                      {stack.skills.map((skill) => (
                        <li key={skill} className={`rounded border bg-white/40 px-2 py-0.5 text-xs text-slate-800 ${stack.chip}`}>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}