import { profile } from "../../data/profile"
import { createGmailComposeUrl } from "../../lib/contact"
import ActionLink from "../ui/ActionLink"
import Section from "../ui/Section"

function Contact() {
  const subject = `Oportunidad laboral para ${profile.name}`
  const gmailLink = createGmailComposeUrl(profile.social.email, subject)
  const emailLink = `mailto:${profile.social.email}?subject=${encodeURIComponent(subject)}`

  return (
    <Section id="contact" title="Contactar" subtitle="Hablemos">
      <div className="max-w-2xl rounded-2xl border border-slate-700 bg-slate-900/70 p-5 sm:p-8">
        <p className="text-lg leading-relaxed text-slate-300">
          Si tienes una oportunidad de desarrollo o quieres conversar sobre un proyecto, puedes escribirme por correo o LinkedIn.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ActionLink href={gmailLink} external>Escribir por Gmail</ActionLink>
          <ActionLink href={profile.social.linkedin} variant="secondary" external>LinkedIn</ActionLink>
        </div>
        <a href={emailLink} className="mt-4 inline-block text-sm text-sky-300 underline hover:text-sky-200">
          Usar otra aplicación de correo
        </a>
        <p className="mt-2 break-words text-sm text-slate-400">{profile.social.email}</p>
      </div>
    </Section>
  )
}

export default Contact
