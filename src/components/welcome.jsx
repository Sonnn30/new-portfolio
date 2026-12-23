import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const DURATION = 4500 // lama welcome tampil (ms)
const EASE = [0.22, 1, 0.36, 1]

// bulatan buram di background
const BLOBS = [
  { style: 'left-[-12%] bottom-[-25%] w-[48vmax] h-[48vmax]', color: '#9fdcfb', x: [0, 60, -20, 0], y: [0, -50, -10, 0], time: 9 },
  { style: 'right-[-14%] top-[-28%] w-[50vmax] h-[50vmax]', color: '#b9ccfd', x: [0, -70, -20, 0], y: [0, 40, 70, 0], time: 11 },
  { style: 'left-[10%] top-[10%] w-[19vmax] h-[19vmax]', color: '#8cc6fc', x: [0, 45, -30, 0], y: [0, 35, -20, 0], time: 7 },
  { style: 'right-[6%] bottom-[8%] w-[18vmax] h-[18vmax]', color: '#b0bcfd', x: [0, -40, 30, 0], y: [0, -40, 15, 0], time: 8 },
]

// sparkle bentuk bintang
const STARS = [
  { x: 29, y: 29, size: 18 },
  { x: 70, y: 28, size: 16 },
  { x: 74, y: 36.5, size: 32 },
  { x: 76, y: 41, size: 13 },
  { x: 20, y: 68, size: 14 },
  { x: 16, y: 73.5, size: 27 },
  { x: 19, y: 75, size: 11 },
  { x: 70.5, y: 75.5, size: 15 },
]

// titik-titik kecil
const DOTS = [
  { x: 30, y: 25, size: 7 },
  { x: 76, y: 34, size: 5 },
  { x: 82, y: 46, size: 6 },
  { x: 82.5, y: 48, size: 8 },
  { x: 17, y: 68.5, size: 7 },
  { x: 73, y: 78.5, size: 6 },
]

const ICONS = [
  <path key="code" d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />,
  <path key="user" d="M12 11a4 4 0 100-8 4 4 0 000 8zM5 21v-2a4 4 0 014-4h6a4 4 0 014 4v2" />,
  <path key="branch" d="M6 8v8M6 8a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM6 21a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM18 10a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM18 10c0 4-6 3-12 6" />,
]

// animasi muncul dari bawah, bergantian sesuai delay
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
})

export default function Welcome() {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), DURATION)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#f0f8ff] px-4 text-center font-['Outfit',sans-serif] cursor-pointer"
          onClick={() => setShow(false)}
          exit={{ opacity: 0, scale: 1.08, transition: { duration: 0.6, ease: 'easeInOut' } }}
        >
          {/* font + kunci scroll selama welcome tampil */}
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap');
            html, body { overflow: hidden; }
          `}</style>

          {/* pola titik halus */}
          <div className="absolute inset-0 bg-[radial-gradient(#b9d9f5_1px,transparent_1px)] bg-[size:22px_22px] opacity-50" />

          {BLOBS.map((blob, i) => (
            <motion.div
              key={i}
              className={`pointer-events-none absolute rounded-full ${blob.style}`}
              style={{ background: `radial-gradient(circle, ${blob.color} 0%, ${blob.color}99 30%, transparent 70%)` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, x: blob.x, y: blob.y, scale: [1, 1.18, 0.92, 1] }}
              transition={{
                opacity: { duration: 1 },
                default: { duration: blob.time, repeat: Infinity, ease: 'easeInOut' },
              }}
            />
          ))}

          {STARS.map((star, i) => (
            <motion.svg
              key={i}
              viewBox="0 0 24 24"
              className="pointer-events-none absolute fill-[#9ccbf8]"
              style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.size, height: star.size }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.6, 1.3, 0.6], rotate: [0, 90, 180] }}
              transition={{ duration: 1.8 + (i % 3) * 0.5, delay: i * 0.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" />
            </motion.svg>
          ))}

          {DOTS.map((dot, i) => (
            <motion.span
              key={i}
              className="pointer-events-none absolute rounded-full bg-[#a9d2f8]"
              style={{ left: `${dot.x}%`, top: `${dot.y}%`, width: dot.size, height: dot.size }}
              animate={{ y: [0, -14, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2 + (i % 3) * 0.6, delay: i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}

          {/* tiga ikon */}
          <div className="relative flex gap-3.5">
            {ICONS.map((icon, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, rotate: -30 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.15 + i * 0.12 }}
              >
                <motion.div
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#b5d3f3] bg-white/50 shadow-sm sm:h-14 sm:w-14"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2.4, delay: 1 + i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" stroke="#7fb8f0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {icon}
                  </svg>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.p {...fadeUp(0.5)} className="relative mt-10 rounded-full bg-[#c9e4fd] [@media(max-height:500px)]:mt-4 [@media(max-height:500px)]:text-sm [@media(max-height:500px)]:py-1 px-5 py-1.5 text-sm font-medium text-[#10294a] sm:mt-14 sm:text-lg">
            AI &amp; SOFTWARE ENGINEERING
          </motion.p>

          <h1 className="relative mt-5 leading-[1.08] [@media(max-height:500px)]:mt-2">
            <motion.span {...fadeUp(0.7)} className="block text-[clamp(2.5rem,min(6.6vw,11vh),5.5rem)] font-semibold text-[#334155]">
              Welcome to
            </motion.span>
            <motion.span {...fadeUp(0.9)} className="block">
              {/* gradasi warna yang terus bergerak */}
              <motion.span
                className="block bg-gradient-to-r from-[#2257f0] via-[#62b8fa] to-[#2257f0] bg-[length:200%_100%] bg-clip-text pb-2 text-[clamp(2.5rem,min(7.2vw,12vh),6rem)] font-bold text-transparent"
                animate={{ backgroundPosition: ['0% 50%', '-200% 50%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              >
                My Portfolio Website
              </motion.span>
            </motion.span>
          </h1>

          <motion.p {...fadeUp(1.15)} className="relative mt-3 text-base text-[#6b7280] sm:text-2xl [@media(max-height:500px)]:mt-1 [@media(max-height:500px)]:text-base">
            Wilson Prajnawira <span className="hidden sm:inline">•</span>
            <span className="block sm:inline"> Turning Data into Intelligent Solutions</span>
          </motion.p>

          {/* alamat website + garis loading */}
          <motion.div {...fadeUp(1.4)} className="relative mt-10 overflow-hidden rounded-full border border-[#c3dcf7] bg-white/80 px-6 py-3.5 shadow-lg shadow-blue-200/60 sm:mt-14 sm:px-8 sm:py-4 [@media(max-height:500px)]:mt-4 [@media(max-height:500px)]:py-2">
            <div className="flex items-center gap-3 text-[#374151]">
              <motion.svg
                viewBox="0 0 24 24"
                className="h-6 w-6 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              >
                <path d="M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
              </motion.svg>
              <span className="text-base sm:text-xl">wilsonprajnawira.my.id</span>
            </div>
            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#4b9df5] to-[#9bd0fb]"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: DURATION / 1000, ease: 'linear' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}