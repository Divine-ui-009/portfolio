import { motion as Motion } from 'framer-motion'
import { Layout, Cpu, Radio, Database } from 'lucide-react'
import { skillCategories } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const iconMap = {
  Layout: Layout,
  Cpu: Cpu,
  Radio: Radio,
  Database: Database,
}

function Skills() {
  return (
    <section id="skills" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="My Toolbox"
          title="Technical Proficiencies &amp; Specializations"
          description="A comprehensive mapping of my engineering capabilities, from hardware circuits to responsive web architectures."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-12">
          {skillCategories.map((category, index) => {
            const IconComponent = iconMap[category.icon] || Cpu

            return (
              <Motion.article
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-3xl glass-panel p-6 shadow-xl shadow-slate-900/5 transition duration-300 flex flex-col h-full"
              >
                {/* Icon Wrapper */}
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 mb-5">
                  <IconComponent className="h-6 w-6" />
                </div>

                {/* Header */}
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {category.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                  {category.description}
                </p>

                {/* Badges List */}
                <div className="mt-auto flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-slate-100 bg-slate-100/50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-800/60 dark:bg-slate-900/40 dark:text-slate-350 dark:hover:bg-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
