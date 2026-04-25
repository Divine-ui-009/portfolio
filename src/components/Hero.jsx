import { motion as Motion } from 'framer-motion'
import profileImage from '../assets/profile-image.jpg'

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-8 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />
      </div>

      <Motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="mx-auto flex max-w-5xl flex-col items-center text-center"
      >
        <div className="relative flex h-80 w-80 items-center justify-center rounded-full bg-[#111111]/90 ring-1 ring-[#2c2c2c]/90 shadow-2xl shadow-black/40">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#25c2bd]/20 via-[#d4af37]/10 to-[#000]/65" />
          <div className="absolute inset-3 rounded-full border border-[#25c2bd]/30 shadow-[0_0_40px_rgba(37,194,189,0.18)] profile-wave profile-wave--soft" />
          <div className="absolute inset-6 rounded-full border border-[#d4af37]/25 shadow-[0_0_30px_rgba(212,175,55,0.14)] profile-wave profile-wave--secondary" />
          <div className="absolute inset-10 rounded-full border border-[#25c2bd]/20 opacity-80 profile-wave profile-wave--tertiary" />
          <div className="absolute inset-14 rounded-full border border-[#d4af37]/20 opacity-70 profile-wave profile-wave--quaternary" />
          <img
            src={profileImage}
            alt="IRASUBIZA Divine"
            className="relative h-48 w-48 rounded-full border-4 border-[#111111]/95 object-cover shadow-[0_25px_80px_rgba(0,0,0,0.45)]"
          />
        </div>

        <p className="mt-8 text-sm uppercase tracking-[0.35em] text-[#25c2bd]">Hello — I’m IRASUBIZA Divine</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Software Programming & Embedded Systems Student
        </h1>
        <p className="bio-text mt-6 max-w-3xl text-center text-base leading-8 text-slate-300 sm:text-lg">
          I am a software programming and embedded systems student at Rwanda Coding Academy. I build creative projects that solve real problems in society, with a strong passion for UI/UX design, 3D product modeling, and architecture modeling.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Motion.a
            whileHover={{ y: -2, boxShadow: '0 10px 35px rgba(37, 194, 189, 0.22)' }}
            whileTap={{ scale: 0.98 }}
            href="#projects"
            className="rounded-full bg-gradient-to-r from-[#25c2bd] to-[#d4af37] px-7 py-3 text-sm font-semibold text-black shadow-lg shadow-[#25c2bd]/20 transition"
          >
            View Projects
          </Motion.a>
          <Motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="#contact"
            className="rounded-full border border-[#4b5563] bg-[#111111]/90 px-7 py-3 text-sm font-semibold text-slate-200 transition hover:border-[#25c2bd]"
          >
            Contact Me
          </Motion.a>
        </div>
      </Motion.div>
    </section>
  )
}

export default Hero
