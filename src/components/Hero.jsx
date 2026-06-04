import { motion as Motion } from 'framer-motion'
import { ArrowRight, Download, Mail, Cpu, Award, Code2 } from 'lucide-react'
import profileImage from '../assets/profile-image.jpg'

function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] overflow-hidden px-4 py-16 sm:px-6 lg:px-8 flex items-center">
      {/* Decorative Blur Orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-[35rem] w-[35rem] rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-500/5 animate-pulse-glow" />
        <div className="absolute right-1/4 bottom-1/4 h-[35rem] w-[35rem] rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/5 animate-pulse-glow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="mx-auto max-w-6xl w-full grid gap-12 lg:grid-cols-12 items-center">
        {/* Left Side: Copywriting */}
        <Motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col justify-center text-left"
        >
          {/* Eyebrow Label */}
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 w-fit mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Available for Internships & Freelance
          </div>

          {/* Main Title */}
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white leading-[1.1]">
            Building Intelligent <br />
            <span className="gradient-text bg-gradient-to-r from-cyan-600 via-indigo-600 to-indigo-500 dark:from-cyan-400 dark:via-indigo-400 dark:to-purple-400">
              Full-Stack Apps
            </span> <br />
            &amp; Embedded Hardware
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
            Hi, I’m <strong className="text-slate-800 dark:text-slate-100 font-semibold">IRASUBIZA Divine</strong>, a software engineering student at the <strong>Rwanda Coding Academy</strong>. I design microcontrollers, build reliable backends, and craft refined interfaces that feel modern, scalable, and secure.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="glow-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:opacity-95"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </Motion.a>

            <Motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="/CV_IRASUBIZA_Divine.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Download className="h-4 w-4" />
              Download CV
            </Motion.a>

            <Motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-transparent bg-slate-100 px-6 py-3.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-200/80 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Mail className="h-4 w-4" />
              Contact
            </Motion.a>
          </div>
        </Motion.div>

        {/* Right Side: Interactive Image Canvas */}
        <Motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="lg:col-span-5 flex justify-center relative py-8"
        >
          {/* Main Avatar Wrapper */}
          <div className="relative flex h-72 w-72 sm:h-80 sm:w-80 items-center justify-center rounded-full bg-white/40 ring-1 ring-slate-200 shadow-2xl dark:bg-slate-950/40 dark:ring-slate-800">
            {/* Wave Rings */}
            <div className="absolute inset-0 rounded-full border border-cyan-500/20 shadow-[0_0_40px_rgba(6,182,212,0.1)] profile-wave profile-wave--soft" />
            <div className="absolute inset-4 rounded-full border border-indigo-500/15 shadow-[0_0_30px_rgba(99,102,241,0.08)] profile-wave profile-wave--secondary" />
            <div className="absolute inset-10 rounded-full border border-cyan-500/10 opacity-80 profile-wave profile-wave--tertiary" />
            <div className="absolute inset-16 rounded-full border border-indigo-500/10 opacity-70 profile-wave profile-wave--quaternary" />
            
            {/* Main Image */}
            <img
              src={profileImage}
              alt="IRASUBIZA Divine"
              className="relative h-48 w-48 sm:h-56 sm:w-56 rounded-full border-4 border-white object-cover shadow-[0_15px_40px_rgba(0,0,0,0.15)] dark:border-slate-900 dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
            />
          </div>

          {/* Floating Badges */}
          {/* Badge 1: Embedded Systems */}
          <Motion.div
            initial={{ y: 15 }}
            animate={{ y: -15 }}
            transition={{ repeat: Infinity, repeatType: 'reverse', duration: 3.5, ease: 'easeInOut' }}
            className="absolute -top-2 left-6 sm:left-12 flex items-center gap-2 rounded-2xl glass-panel shadow-lg shadow-slate-900/5 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100"
          >
            <Cpu className="h-4 w-4 text-cyan-500" />
            <span>Embedded C/C++</span>
          </Motion.div>

          {/* Badge 2: Software Dev */}
          <Motion.div
            initial={{ y: -10 }}
            animate={{ y: 10 }}
            transition={{ repeat: Infinity, repeatType: 'reverse', duration: 4, ease: 'easeInOut' }}
            className="absolute bottom-6 -left-4 sm:left-0 flex items-center gap-2 rounded-2xl glass-panel shadow-lg shadow-slate-900/5 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100"
          >
            <Code2 className="h-4 w-4 text-indigo-500" />
            <span>Spring Boot &amp; React</span>
          </Motion.div>

          {/* Badge 3: RCA Scholar */}
          <Motion.div
            initial={{ y: 12 }}
            animate={{ y: -12 }}
            transition={{ repeat: Infinity, repeatType: 'reverse', duration: 3.8, ease: 'easeInOut' }}
            className="absolute top-1/2 -right-4 sm:right-0 flex items-center gap-2 rounded-2xl glass-panel shadow-lg shadow-slate-900/5 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100"
          >
            <Award className="h-4 w-4 text-amber-500" />
            <span>RCA Scholar</span>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  )
}

export default Hero
