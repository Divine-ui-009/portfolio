function Footer() {
  return (
    <footer className="border-t border-slate-800 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-slate-400 sm:flex-row">
        <p>© {new Date().getFullYear()} IRASUBIZA Divine. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a className="transition hover:text-[#25c2bd]" href="https://github.com" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="transition hover:text-indigo-300" href="https://linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="transition hover:text-indigo-300" href="mailto:alex@example.com">
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
