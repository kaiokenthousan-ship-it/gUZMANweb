import SectionHeading from '../components/SectionHeading.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { profile } from '../data/profile.js'

const socials = [
  { id: 1, label: 'GitHub', href: profile.links.github },
  { id: 2, label: 'LinkedIn', href: profile.links.linkedin },
].filter(({ href }) => href)

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Contact" title="Let's work together" subtitle="Have a question or an opportunity? Reach out through my public profiles." />
      {profile.links.email ? (
        <ContactForm />
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
          <p className="text-slate-600 dark:text-slate-300">I keep my email private. The best way to reach me is through GitHub.</p>
        </div>
      )}
      <ul className="mt-6 flex flex-wrap gap-4 text-sm">
        {socials.map(({ id, label, href }) => (
          <li key={id}>
            <a className="font-medium text-brand-600 underline dark:text-brand-400" href={href} target="_blank" rel="noreferrer">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
