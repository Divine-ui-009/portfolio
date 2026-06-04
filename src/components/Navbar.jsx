import { useState, useEffect } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { Sun, Moon, Menu, X, Terminal } from 'lucide-react'
import { navLinks } from '../data/portfolioData'
import profileImage from '../assets/profile-image.jpg'

function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle theme"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-800 shadow-sm transition-all duration-300 hover:scale-105 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:bg-slate-800"
    >
      {theme === 'dark' ? <Sun className="h-[18px] w-[18px] text-amber-400" /> : <Moon className="h-[18px] w-[18px] text-indigo-600" />}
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
          ? 'glass-navbar shadow-lg shadow-slate-900/5 dark:shadow-black/10 py-3'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3 text-lg font-bold tracking-tight text-slate-900 dark:text-white transition-opacity hover:opacity-90">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/10">
            {scrolled ? (
              <img
                src={profileImage}
                alt="IRASUBIZA Divine"
                className="h-full w-full rounded-xl object-cover"
              />
            ) : (
              <Terminal className="h-5 w-5" />
            )}
          </div>
          <span className="font-extrabold tracking-tight">
            IRASUBIZA Divine<span className="text-cyan-500">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative text-sm font-semibold text-slate-600 transition-colors duration-200 hover:text-cyan-500 dark:text-slate-300 dark:hover:text-cyan-400"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-[2px] w-0 rounded-full bg-cyan-500 transition-all duration-300 group-hover:w-full dark:bg-cyan-400" />
              </a>
            </li>
          ))}
        </ul>

        {/* Theme + Mobile Menu Trigger */}
        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-800 shadow-sm transition-all hover:scale-105 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:bg-slate-800 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <Motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-slate-200 bg-white/95 px-4 py-4 dark:border-slate-800 dark:bg-slate-950/95 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition-all hover:bg-slate-100 hover:text-cyan-500 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-cyan-400"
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
