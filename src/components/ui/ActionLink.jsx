import { Link } from "react-router-dom"

const variants = {
  primary: "bg-sky-300 text-slate-950 hover:bg-sky-200",
  secondary: "border border-slate-600 bg-slate-900 text-slate-100 hover:border-sky-400 hover:text-sky-200",
}

function ActionLink({ href, to, children, variant = "primary", download, external = false }) {
  if (!href && !to) return null

  const className = `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-center text-base font-semibold transition-colors ${variants[variant]}`

  if (to) return <Link to={to} className={className}>{children}</Link>

  return (
    <a
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
    >
      {children}
      {external && <span className="sr-only"> (abre en otra pestaña)</span>}
    </a>
  )
}

export default ActionLink

