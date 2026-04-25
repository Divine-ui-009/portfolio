import { motion as Motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

function Contact() {
  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something exceptional."
          description="I am a Rwanda Coding Academy student who builds creative, problem-solving products with polished UI and embedded systems expertise."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-slate-200 bg-white/90 p-6 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="grid gap-4">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Name
                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none ring-indigo-400 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100"
                />
              </label>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Email
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none ring-indigo-400 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100"
                />
              </label>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Message
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none ring-indigo-400 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100"
                />
              </label>
            </div>
            <Motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="mt-5 rounded-xl bg-gradient-to-r from-[#25c2bd] to-[#d4af37] px-5 py-2.5 text-sm font-semibold text-black shadow-lg shadow-[#25c2bd]/30"
            >
              Send Message
            </Motion.button>
          </Motion.form>

          <Motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-2xl border border-slate-200 bg-white/90 p-6 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Direct Links</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Prefer a direct conversation? You can reach me through email or social profiles below.
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a className="text-[#25c2bd] transition hover:text-[#d4af37]" href="mailto:irasubizadivine009@gmail.com">
                  irasubizadivine009@gmail.com
                </a>
              </li>
              <li>
                <a className="text-[#25c2bd] transition hover:text-[#d4af37]" href="tel:+250795112895">
                  +250 795 112 895
                </a>
              </li>
              <li>
                <a
                  className="text-[#25c2bd] transition hover:text-[#d4af37]"
                  href="https://github.com/Divine-ui-009"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/Divine-ui-009
                </a>
              </li>
              <li>
                <a
                  className="text-[#25c2bd] transition hover:text-[#d4af37]"
                  href="https://www.linkedin.com/in/irasubiza-divine-0a5988338/"
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/irasubiza-divine-0a5988338
                </a>
              </li>
            </ul>
          </Motion.aside>
        </div>
      </div>
    </section>
  )
}

export default Contact
