import { motion as Motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

function About() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="Creative engineering for products that matter."
          description="I design systems and interfaces that feel polished, purposeful, and easy to use."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-slate-200 bg-white/85 p-8 dark:border-slate-800 dark:bg-slate-900/60"
          >
            <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-[#25c2bd]/20 via-[#d4af37]/15 to-black text-5xl shadow-lg shadow-[#25c2bd]/10">
              👨‍💻
            </div>
            <h3 className="text-xl font-semibold text-white">IRASUBIZA Divine</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Software programming and embedded systems student at Rwanda Coding Academy, creating elegant digital products with a polished, modern edge.
            </p>
          </Motion.div>

          <Motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="rounded-2xl border border-slate-200 bg-white/85 p-8 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 sm:text-base"
          >
            <p>
              I build creative projects that solve real problems in society, combining software programming, embedded systems, and strong product design.
            </p>
            <p className="mt-4">
              Among all the things I do, I enjoy UI/UX design, 3D product modeling, and architecture modeling the most. Those disciplines help me shape experiences that feel intuitive, refined, and memorable.
            </p>
          </Motion.article>
        </div>
      </div>
    </section>
  )
}

export default About
