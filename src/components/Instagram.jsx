import Reveal from './Reveal.jsx'
import ArrowSwap from './ArrowSwap.jsx'
import InstagramIcon from './InstagramIcon.jsx'
import { INSTAGRAM } from '../site.js'

export default function Instagram() {
  return (
    <section aria-label="Instagram" className="border-t border-line">
      <div className="container-edge py-14 md:py-16">
        <Reveal>
          <a
            href={INSTAGRAM.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="flex items-center gap-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-line text-stone transition-all duration-500 ease-editorial group-hover:-rotate-6 group-hover:border-cream group-hover:text-cream">
                <InstagramIcon className="size-5" strokeWidth={1.25} />
              </span>
              <span>
                <span className="block font-serif text-2xl text-cream md:text-3xl">
                  Follow our{' '}
                  <em className="text-stone transition-colors duration-500 group-hover:text-cream">journey.</em>
                </span>
                <span className="mt-1 block text-sm text-stone">{INSTAGRAM.handle} on Instagram</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-3 self-start text-sm text-stone transition-colors duration-300 group-hover:text-cream sm:self-auto">
              <span className="relative">
                View profile
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-cream transition-transform duration-500 ease-editorial group-hover:origin-left group-hover:scale-x-100" />
              </span>
              <ArrowSwap />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
