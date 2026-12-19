import Container from "./Container"
import SectionTitle from "./SectionTitle"

function Section({ id, title, subtitle, children, className = "" }) {
  return (
    <section id={id} className={`py-14 sm:py-20 lg:py-24 ${className}`}>
      <Container>
        <SectionTitle title={title} subtitle={subtitle} />
        {children}
      </Container>
    </section>
  )
}

export default Section
