import React, { useState } from 'react'

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState('home')

  // TAMBAHAN: buka/tutup hamburger menu
  const [menuOpen, setMenuOpen] = useState(false)

  // TAMBAHAN: scroll ke section sesuai urutan menu
  const handleNavigate = (e) => {
    const index = [...e.currentTarget.children].findIndex((item) => item.contains(e.target))
    if (index === -1) return

    setMenuOpen(false)

    const id = [null, 'profile', 'portfolio', 'contact'][index]
    const target = id ? document.getElementById(id) : null
    if (id && !target) return

    // matikan efek freeze sementara: section dibuat setinggi satu layar
    const pinned = document.querySelectorAll('#tech-stack, #journey')
    pinned.forEach((section) => (section.style.maxHeight = 'calc(100svh + 1px)'))

    // kembalikan tinggi semula setelah scroll berhenti, tanpa menggeser tampilan
    let timer
    const restore = () => {
      window.removeEventListener('scroll', waitForStop)
      const before = target?.getBoundingClientRect().top
      pinned.forEach((section) => (section.style.maxHeight = ''))
      if (target) {
        window.scrollBy({ top: target.getBoundingClientRect().top - before, behavior: 'instant' })
      }
    }
    const waitForStop = () => {
      clearTimeout(timer)
      timer = setTimeout(restore, 150)
    }
    window.addEventListener('scroll', waitForStop, { passive: true })
    waitForStop()

    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="flex justify-between py-4 px-25 relative max-md:items-center max-lg:px-8 max-sm:px-5">
      
      <div>
        <h3 className="font-medium font-oswald text-[#1E89FB] text-[28px]">
          Wilson
        </h3>
      </div>

      {/* TAMBAHAN: tombol hamburger (hanya di layar kecil) */}
      <button
        type="button"
        className="md:hidden relative z-[60] p-2 text-[#1E89FB] hover:cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
        aria-expanded={menuOpen}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} />
        </svg>
      </button>

      <div
        className="flex gap-4 max-md:hidden max-md:data-[open=true]:flex max-md:absolute max-md:top-0 max-md:inset-x-0 max-md:z-50 max-md:flex-col max-md:gap-2 max-md:bg-white max-md:p-4 max-md:pt-20 max-md:shadow-lg"
        data-open={menuOpen}
        onClick={handleNavigate}
      >

        {/* HOME */}
        <div
          className={`flex gap-3 justify-center items-center px-5 py-1 rounded-xl hover:cursor-pointer ${
            activeMenu === 'home' ? 'bg-[#BDE1FD]' : ''
          }`}
          onClick={() => setActiveMenu('home')}
        >
          <img
            src={activeMenu === 'home' ? '/home.svg' : '/homeBlack.svg'}
            alt="home"
            width={20}
            height={20}
          />

          <p
            className={`font-semibold ${
              activeMenu === 'home' ? 'text-[#1E89FB]' : ''
            }`}
          >
            Home
          </p>
        </div>

        {/* PROFILE */}
        <div
          className={`flex gap-3 justify-center items-center px-5 py-1 rounded-xl hover:cursor-pointer ${
            activeMenu === 'profile' ? 'bg-[#BDE1FD]' : ''
          }`}
          onClick={() => setActiveMenu('profile')}
        >
          <img
            src={
              activeMenu === 'profile'
                ? '/profile.svg'
                : '/profileBlack.svg'
            }
            alt="profile"
            width={20}
            height={20}
          />

          <p
            className={`font-semibold ${
              activeMenu === 'profile' ? 'text-[#1E89FB]' : ''
            }`}
          >
            Profile
          </p>
        </div>

        {/* PORTFOLIO */}
        <div
          className={`flex gap-3 justify-center items-center px-5 py-1 rounded-xl hover:cursor-pointer ${
            activeMenu === 'portfolio' ? 'bg-[#BDE1FD]' : ''
          }`}
          onClick={() => setActiveMenu('portfolio')}
        >
          <img
            src={
              activeMenu === 'portfolio'
                ? '/Portofolio.svg'
                : '/PortofolioBlack.svg'
            }
            alt="portfolio"
            width={20}
            height={20}
          />

          <p
            className={`font-semibold ${
              activeMenu === 'portfolio' ? 'text-[#1E89FB]' : ''
            }`}
          >
            Portfolio
          </p>
        </div>

        {/* CONTACT */}
        <div
          className={`flex gap-3 justify-center items-center px-5 py-1 rounded-xl hover:cursor-pointer ${
            activeMenu === 'contact' ? 'bg-[#BDE1FD]' : ''
          }`}
          onClick={() => setActiveMenu('contact')}
        >
          <img
            src={
              activeMenu === 'contact'
                ? '/Contact.svg'
                : '/ContactBlack.svg'
            }
            alt="contact"
            width={20}
            height={20}
          />

          <p
            className={`font-semibold ${
              activeMenu === 'contact' ? 'text-[#1E89FB]' : ''
            }`}
          >
            Contact
          </p>
        </div>

      </div>
    </div>
  )
}