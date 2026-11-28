import { useState } from 'react'
import { contact } from '../content/siteContent'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sent'>('idle')
  const [form, setForm] = useState({
    name: '',
    organisation: '',
    email: '',
    phone: '',
    scenario: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // No backend is wired. Store locally so the demo feels real.
    localStorage.setItem('charlie-inquiry', JSON.stringify(form))
    setStatus('sent')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-cream">
            {contact.formLabels.name} *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-cream placeholder-muted/60 outline-none transition-colors focus:border-accent"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="organisation" className="mb-2 block text-sm font-medium text-cream">
            {contact.formLabels.organisation}
          </label>
          <input
            id="organisation"
            name="organisation"
            type="text"
            value={form.organisation}
            onChange={handleChange}
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-cream placeholder-muted/60 outline-none transition-colors focus:border-accent"
            placeholder="Company or site name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-cream">
            {contact.formLabels.email} *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-cream placeholder-muted/60 outline-none transition-colors focus:border-accent"
            placeholder="email@example.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium text-cream">
            {contact.formLabels.phone}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-cream placeholder-muted/60 outline-none transition-colors focus:border-accent"
            placeholder="+254 ..."
          />
        </div>
      </div>

      <div>
        <label htmlFor="scenario" className="mb-2 block text-sm font-medium text-cream">
          {contact.formLabels.scenario}
        </label>
        <select
          id="scenario"
          name="scenario"
          value={form.scenario}
          onChange={handleChange}
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-cream outline-none transition-colors focus:border-accent"
        >
          {contact.scenariosSelect.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-cream">
          {contact.formLabels.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-cream placeholder-muted/60 outline-none transition-colors focus:border-accent"
          placeholder="Describe your site, concerns and preferred dates."
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sent'}
        className="rounded-full bg-accent px-8 py-3 text-base font-semibold text-charcoal transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === 'sent' ? 'Inquiry recorded' : contact.formLabels.submit}
      </button>

      {status === 'sent' && (
        <p className="text-sm text-accent">
          Thank you. We have recorded your inquiry and will follow up to confirm contact details and arrange a demonstration.
        </p>
      )}
    </form>
  )
}
