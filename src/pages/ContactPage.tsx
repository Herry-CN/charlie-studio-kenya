import { Mail, MapPin, Phone } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { ContactForm } from '../components/ContactForm'
import { cta, contact, contactInfo, stats } from '../content/siteContent'

export function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-surface py-20 lg:py-28">
        <div className="absolute inset-0 gradient-radial" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            label="Contact"
            title={cta.title}
            description={contact.subheadline}
            align="center"
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <ol className="space-y-4 rounded-2xl border border-border bg-panel p-6 lg:p-8">
              {cta.steps.map((step, index) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-charcoal">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-lg text-cream">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <SectionHeader title="Send an inquiry" />
              <p className="mt-6 leading-relaxed text-muted">
                {contact.headline}. Select the scenario that matters most to you and we will prepare a scenario-based configuration and quotation.
              </p>
              <div className="mt-8 rounded-2xl border border-border bg-panel p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                  Why these numbers matter
                </h3>
                <dl className="mt-4 space-y-4">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-2xl font-bold text-accent">{stat.value}</dt>
                      <dd className="text-sm text-muted">{stat.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mt-8 rounded-2xl border border-border bg-panel p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                  Contact Charlie Studio
                </h3>
                <ul className="mt-4 space-y-4 text-sm">
                  <li>
                    <a
                      href={contactInfo.phoneHref}
                      className="inline-flex items-center gap-3 font-medium text-cream hover:text-accent"
                    >
                      <Phone size={18} className="text-accent" aria-hidden="true" />
                      {contactInfo.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={contactInfo.emailHref}
                      className="inline-flex items-center gap-3 font-medium text-cream hover:text-accent"
                    >
                      <Mail size={18} className="text-accent" aria-hidden="true" />
                      {contactInfo.email}
                    </a>
                  </li>
                  <li className="inline-flex items-start gap-3 font-medium text-cream">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    {contactInfo.address}
                  </li>
                </ul>
              </div>
              <p className="mt-6 text-sm text-muted">{contact.note}</p>
            </div>
            <div className="rounded-2xl border border-border bg-panel p-6 lg:col-span-3 lg:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
