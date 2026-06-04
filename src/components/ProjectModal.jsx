import { AnimatePresence, motion as Motion } from 'framer-motion'
import { X, CheckCircle2, ShieldCheck, AlertCircle, Bookmark } from 'lucide-react'

function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project ? (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <Motion.article
            initial={{ opacity: 0, y: 35, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.3, cubicBezier: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl dark:border-slate-800/80 dark:bg-slate-900 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-6 pb-5 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  <Bookmark className="h-3 w-3" />
                  RCA Case Study
                </span>
                <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {project.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-650 transition hover:scale-105 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Banner Image */}
            <div className="relative mt-6 h-56 w-full overflow-hidden rounded-2xl sm:h-72">
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Problem & Solution Grid */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-rose-500/10 bg-rose-500/5 p-5 dark:border-rose-500/10 dark:bg-rose-500/5">
                <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  <AlertCircle className="h-4 w-4" />
                  The Problem
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.problem}
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-500/10 bg-emerald-500/5 p-5 dark:border-emerald-500/10 dark:bg-emerald-500/5">
                <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-4 w-4" />
                  The Solution
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div className="mt-8">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Key Features &amp; Implementations
              </h4>
              <ul className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-350 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 rounded-2xl border border-slate-100 bg-slate-50/50 p-4 dark:border-slate-800/50 dark:bg-slate-900/50"
                  >
                    <CheckCircle2 className="h-5 w-5 text-cyan-500 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges & Learnings */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Technical Challenges
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.challenges}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Engineering Learnings
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.learnings}
                </p>
              </div>
            </div>
          </Motion.article>
        </Motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default ProjectModal
