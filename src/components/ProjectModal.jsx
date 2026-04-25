import { AnimatePresence, motion as Motion } from 'framer-motion'

function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project ? (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <Motion.article
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">Case Study</p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 transition hover:border-indigo-400 hover:text-indigo-500 dark:border-slate-700 dark:text-slate-300 dark:hover:text-indigo-200"
              >
                Close
              </button>
            </div>

            <img
              src={project.image}
              alt={`${project.title} interface preview`}
              className="mt-6 h-64 w-full rounded-xl object-cover sm:h-80"
            />

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-indigo-300">Problem</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.problem}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-indigo-300">Solution</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.solution}</p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-indigo-300">Features</h4>
              <ul className="mt-3 grid gap-2 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-lg border border-slate-200 bg-slate-50/80 px-3 py-2 dark:border-slate-700/80 dark:bg-slate-950/50"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-indigo-300">Challenges</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.challenges}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-indigo-300">Key Learnings</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.learnings}</p>
              </div>
            </div>
          </Motion.article>
        </Motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default ProjectModal
