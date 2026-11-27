import { ArrowUp } from 'lucide-react'
import { CONTACT_EMAIL, LOGO_SRC, NAV_LINKS, SOCIALS, YEAR } from '../site.js'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-edge py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="inline-block">
              <img
                src={LOGO_SRC}
                alt="WEBATELIER Logo"
                width={709}
                height={709}
                loading="lazy"
                decoding="async"
                className="aspect-square size-16 rounded-full object-contain md:size-20"
              />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-stone">
              A web design and development studio crafting digital experiences for brands that refuse to blend in.
            </p>
          </div>

          <nav className="md:col-span-2" aria-label="Footer">
            <p className="eyebrow mb-5">Studio</p>
            <ul className="space-y-3">
              {NAV_LINKS.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-sm text-stone transition-colors hover:text-cream">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Social</p>
            <ul className="space-y-3">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm text-stone transition-colors hover:text-cream">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">New Business</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-cream transition-colors hover:text-stone">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 border-t border-line pt-8 text-xs text-stone sm:flex-row sm:items-center sm:justify-between md:mt-20">
          <p>© {YEAR} WEBATELIER. All rights reserved.</p>
          <a href="#home" className="group inline-flex items-center gap-2 transition-colors hover:text-cream">
            Back to top
            <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  )
}
