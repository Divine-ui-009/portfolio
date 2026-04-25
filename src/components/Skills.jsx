import { motion as Motion } from 'framer-motion'
import { skillCategories } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

function Skills() {
  return (
    <section id="skills" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="Crafting embedded systems, digital products, and immersive design."
          description="I blend software engineering with UI/UX, 3D modeling, and hardware experience for elegant solutions."
        />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {skillCategories.map((category, index) => (
            <Motion.article
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-slate-200 bg-white/85 p-6 shadow-xl shadow-slate-900/10 transition dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-slate-950/50"
            >
              <p className="mb-4 text-2xl">{category.icon}</p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{category.title}</h3>
              <ul className="mt-4 space-y-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="text-sm text-slate-600 dark:text-slate-300">
                    {skill}
                  </li>
                ))}
              </ul>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
