import Badge from "./Badge"

function TagList({ items, label = "Tecnologías" }) {
  if (!items?.length) return null

  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item}><Badge>{item}</Badge></li>
      ))}
    </ul>
  )
}

export default TagList
