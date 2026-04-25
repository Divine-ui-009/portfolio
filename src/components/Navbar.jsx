import { useState, useEffect } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { navLinks } from '../data/portfolioData'
import profileImage from '../assets/profile-image.jpg'

function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle theme"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#25c2bd]/40 bg-[#111111]/85 text-[#f8fafc] transition hover:border-[#25c2bd] hover:text-[#25c2bd]"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-700/70 bg-[#050505]/85 shadow-sm backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3 text-lg font-bold tracking-tight text-white">
          {scrolled ? (
            <img
              src={profileImage}
              alt="IRASUBIZA Divine"
              className="h-10 w-10 rounded-full object-cover ring-1 ring-[#25c2bd]/70"
            />
          ) : null}
          IRASUBIZA Divine<span className="text-[#25c2bd]">.</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative text-sm font-medium text-slate-300 transition hover:text-[#25c2bd]"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#25c2bd] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#25c2bd]/40 text-white transition hover:border-[#25c2bd] hover:text-[#25c2bd] md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            ☰
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <Motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-1 border-t border-[#182027]/80 bg-[#050505]/95 px-4 py-4 md:hidden"
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-[#111111]/80 hover:text-[#25c2bd]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </Motion.ul>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
