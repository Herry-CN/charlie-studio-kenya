import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { brand, contactInfo, nav } from '../content/siteContent'

const YEAR = 2026

export function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  const isActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path)

  return (
    <div className="min-h-screen flex flex-col bg-charcoal text-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-accent focus:text-charcoal focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-border bg-charcoal/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-3" aria-label={`${brand.name} home`}>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-accent text-sm font-bold text-charcoal">
              CS
            </span>
            <span className="text-lg font-semibold tracking-tight">{brand.name}</span>
          </Link>

          <nav className="hidden md:flex md:items-center md:gap-8">
            {nav.links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  isActive(link.path) ? 'text-accent' : 'text-cream/80'
                }`}
                aria-current={isActive(link.path) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-charcoal transition-opacity hover:opacity-90"
            >
              Book a demo
            </Link>
          </nav>

          <button
            type="button"
            className="md:hidden p-2 text-cream"
            onClick={() => setOpen((s) => !s)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {open && (
          <div
            id="mobile-nav"
            className="border-t border-border bg-surface px-6 py-4 md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {nav.links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-base font-medium ${
                    isActive(link.path) ? 'text-accent' : 'text-cream/80'
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className="rounded-full bg-accent px-4 py-2 text-center text-base font-semibold text-charcoal"
                onClick={() => setOpen(false)}
              >
                Book a demo
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-accent text-sm font-bold text-charcoal">
                  CS
                </span>
                <span className="text-lg font-semibold">{brand.name}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {brand.tagline}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Explore</h3>
              <ul className="mt-4 space-y-2">
                {nav.links.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-sm text-cream/80 hover:text-accent">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Contact</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={contactInfo.phoneHref}
                    className="inline-flex items-center gap-2 text-cream/80 hover:text-accent"
                  >
                    <Phone size={14} aria-hidden="true" />
                    {contactInfo.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={contactInfo.emailHref}
                    className="inline-flex items-center gap-2 text-cream/80 hover:text-accent"
                  >
                    <Mail size={14} aria-hidden="true" />
                    {contactInfo.email}
                  </a>
                </li>
                <li className="inline-flex items-start gap-2 text-cream/80">
                  <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {contactInfo.address}
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-border pt-6 text-xs text-muted">
            © {YEAR} {brand.name}. All rights reserved. Built for the Kenya market.
          </div>
        </div>
      </footer>
    </div>
  )
}
