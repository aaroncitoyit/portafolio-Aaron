function Card({ children, className = "" }) {
  return (
    <article className={`min-w-0 rounded-2xl border border-slate-700 bg-slate-900/70 ${className}`}>
      {children}
    </article>
  )
}

export default Card
