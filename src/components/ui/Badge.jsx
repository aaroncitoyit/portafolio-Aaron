function Badge({ children }) {
  return (
    <span className="inline-flex rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 text-sm font-medium text-sky-200">
      {children}
    </span>
  )
}

export default Badge
