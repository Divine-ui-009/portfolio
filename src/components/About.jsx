import { motion as Motion } from 'framer-motion'
import { BookOpen, Terminal, Code, GraduationCap } from 'lucide-react'
import SectionHeading from './SectionHeading'

const stats = [
  { label: 'Academic Base', value: 'RCA Boarding', sub: 'Rwanda Coding Academy' },
  { label: 'Key Languages', value: 'Java & C/C++', sub: 'OOP & Systems' },
  { label: 'Project Count', value: '15+ Systems', sub: 'Personal & Academic' },
  { label: 'Areas of Focus', value: 'Full Stack', sub: 'Web & Embedded' },
]

function About() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-950/20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="My Journey"
          title="Bridging Hardware Design &amp; Full-Stack Software Engineering"
          description="I create robust digital platforms and low-level firmware. Focused on readability, performance, and clean design patterns."
        />

        <div className="grid gap-8 lg:grid-cols-12 items-start mt-12">
          {/* Left Column: Quick Stats Card */}
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-3xl glass-panel p-8 shadow-xl shadow-slate-900/5"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 dark:text-white">IRASUBIZA Divine</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">CS &amp; Embedded Systems Specialist</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-100 bg-white/50 p-4 dark:border-slate-800/50 dark:bg-slate-900/50"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-450 mt-0.5">
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>
          </Motion.div>

          {/* Right Column: Bio details */}
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <article className="rounded-3xl glass-panel p-8 shadow-xl shadow-slate-900/5 space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed">
              <div className="flex items-center gap-3">
                <Terminal className="h-5 w-5 text-cyan-500" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Education &amp; Background</h3>
              </div>
              <p>
                I am currently pursuing a specialized diploma in <strong>Software Programming and Embedded Systems</strong> at the <strong>Rwanda Coding Academy</strong>. This elite program trains scholars directly in systems programming, embedded firmware architectures, and modern full-stack web applications.
              </p>
              <p>
                My passion is sitting at the intersection of physical hardware design and virtual software systems. I enjoy configuring low-level microcontrollers in <strong>C/C++</strong> just as much as orchestrating scalable backend microservices using <strong>Spring Boot (Java)</strong> or <strong>Node.js</strong>.
              </p>
            </article>

            <article className="rounded-3xl glass-panel p-8 shadow-xl shadow-slate-900/5 space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed">
              <div className="flex items-center gap-3">
                <Code className="h-5 w-5 text-indigo-500" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Core Philosophy</h3>
              </div>
              <p>
                I believe that software should be both functionally robust and visually refined. My background in <strong>3D product modeling</strong> and <strong>UI/UX prototyping</strong> enables me to visualize complete product lifetimes, ensuring backend logic maps directly to intuitive front-facing user interactions.
              </p>
              <p>
                Whether building responsive dashboard applications or debugging microcontrollers, I prioritize security protocols, structured document databases, clean code conventions, and high performance.
              </p>
            </article>
          </Motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
