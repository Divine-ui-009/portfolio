import { useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { Mail, Phone, Send, MapPin, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import SectionHeading from './SectionHeading'

const Github = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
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

const Linkedin = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle, sending, success, error

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formState.name || !formState.email || !formState.message) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
      return
    }

    setStatus('sending')
    // Simulate submission delay
    setTimeout(() => {
      setStatus('success')
      setFormState({ name: '', email: '', message: '' })
    }, 1800)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let’s Collaborate On Your Next Project"
          description="Looking to recruit a student developer, hire a freelancer, or build a prototype? Reach out directly using the form below."
        />

        <div className="grid gap-8 lg:grid-cols-12 items-start mt-12">
          {/* Left Column: Direct info cards */}
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="rounded-3xl glass-panel p-6 shadow-xl shadow-slate-900/5">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Connect Directly</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                Have a job description or project specification ready? You can reach me via email or through any of my professional channels.
              </p>

              <div className="space-y-4">
                {/* Email Link */}
                <a
                  href="mailto:irasubizadivine009@gmail.com"
                  className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white/50 p-4 transition duration-300 hover:bg-slate-100 hover:border-cyan-500/20 dark:border-slate-800/50 dark:bg-slate-900/50 dark:hover:bg-slate-800"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Email Me</p>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">irasubizadivine009@gmail.com</p>
                  </div>
                </a>

                {/* Phone Link */}
                <a
                  href="tel:+250795112895"
                  className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white/50 p-4 transition duration-300 hover:bg-slate-100 hover:border-cyan-500/20 dark:border-slate-800/50 dark:bg-slate-900/50 dark:hover:bg-slate-800"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Call/WhatsApp</p>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">+250 795 112 895</p>
                  </div>
                </a>

                {/* Location */}
                <div
                  className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white/50 p-4 dark:border-slate-800/50 dark:bg-slate-900/50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Location</p>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Kigali, Rwanda (RCA Scholar)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://github.com/Divine-ui-009"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl glass-panel p-4 shadow-xl shadow-slate-900/5 transition hover:bg-slate-100 dark:hover:bg-slate-900"
              >
                <Github className="h-5 w-5 text-slate-800 dark:text-slate-100" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-350">GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/irasubiza-divine-0a5988338/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl glass-panel p-4 shadow-xl shadow-slate-900/5 transition hover:bg-slate-100 dark:hover:bg-slate-900"
              >
                <Linkedin className="h-5 w-5 text-indigo-500" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-350">LinkedIn</span>
              </a>
            </div>
          </Motion.div>

          {/* Right Column: Interaction Form */}
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 rounded-3xl glass-panel p-6 sm:p-8 shadow-xl shadow-slate-900/5"
          >
            {status === 'success' ? (
              <Motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-6 animate-float">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">Message Dispatched!</h4>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-sm">
                  Thank you for reaching out. Your message has been received successfully. I will get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-8 rounded-xl bg-slate-100 px-6 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  Send Another Message
                </button>
              </Motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3.5 text-sm text-slate-800 placeholder-slate-400 outline-none ring-cyan-500/35 transition focus:border-cyan-500 focus:bg-white focus:ring-2 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-100 dark:placeholder-slate-600 dark:focus:border-cyan-500 dark:focus:bg-slate-950"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="e.g. john@company.com"
                      className="w-full rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3.5 text-sm text-slate-800 placeholder-slate-400 outline-none ring-cyan-500/35 transition focus:border-cyan-500 focus:bg-white focus:ring-2 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-100 dark:placeholder-slate-600 dark:focus:border-cyan-500 dark:focus:bg-slate-950"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Project Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={6}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Describe your role requirements, team details, or freelance specifications..."
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50/50 px-4 py-3.5 text-sm text-slate-800 placeholder-slate-400 outline-none ring-cyan-500/35 transition focus:border-cyan-500 focus:bg-white focus:ring-2 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-100 dark:placeholder-slate-600 dark:focus:border-cyan-500 dark:focus:bg-slate-950 resize-none"
                  />
                </div>

                {status === 'error' && (
                  <Motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 rounded-2xl border border-rose-500/10 bg-rose-500/5 px-4 py-3 text-xs text-rose-600 dark:text-rose-400"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>Please fill in all the input fields before sending.</span>
                  </Motion.div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="glow-btn inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:opacity-95 disabled:opacity-75 cursor-pointer"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Dispatched Node Processing...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Direct Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </Motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
