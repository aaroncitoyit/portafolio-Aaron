function SectionTitle({ title, subtitle }) {
  return (
    <header className="mb-8 max-w-3xl sm:mb-12">
      {subtitle && <p className="mb-2 text-sm font-semibold tracking-wide text-sky-400">{subtitle}</p>}
      <h2 tabIndex={-1} className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
    </header>
  )
}

export default SectionTitle
