import { motion as Motion } from 'framer-motion'
import { ExternalLink, BookOpen } from 'lucide-react'

const Github = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    width="14"
    height="14"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

import { projects } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-950/20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="My Portfolio"
          title="Featured Academic &amp; Personal Projects"
          description="A selection of software platforms and systems engineered during my time at Rwanda Coding Academy."
        />

        <div className="grid gap-8 md:grid-cols-2 mt-12">
          {projects.map((project, index) => (
            <Motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-3xl glass-panel shadow-xl shadow-slate-900/5 transition-all duration-300 flex flex-col"
            >
              {/* Image Banner */}
              <div className="relative h-56 overflow-hidden">
                <div className="absolute inset-0 bg-slate-950/20 transition-opacity group-hover:bg-slate-950/10 z-10" />
                <img
                  src={project.image}
                  alt={`${project.title} cover`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                {/* Title and Tagline */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs font-semibold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
                  {project.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-350">
                  {project.problem}
                </p>

                {/* Tech Badges */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-slate-100 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-500 dark:border-slate-800/60 dark:bg-slate-900/50 dark:text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-3 mt-auto">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/10 hover:opacity-95 cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Case Study
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-55 dark:border-slate-850 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Codebase
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-transparent bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-650 transition hover:bg-slate-200 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Demo
                  </a>
                </div>
              </div>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
