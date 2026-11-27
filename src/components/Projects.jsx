import Reveal from './Reveal.jsx'
import ArrowSwap from './ArrowSwap.jsx'

const PROJECTS = [
  { name: 'RENA HOME', href: 'https://mobilerirena.com/', domain: 'mobilerirena.com' },
  { name: 'AUTO AZ RENTAL', href: 'https://28rentalcar.com/', domain: '28rentalcar.com' },
  { name: 'NH ABBRUCH & RENOVIERUNG', href: 'https://nhabbruch.de/', domain: 'nhabbruch.de' },
]

export default function Projects() {
  return (
    <section id="work" className="border-t border-line py-20 md:py-28">
      <div className="container-edge grid gap-10 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-3">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-cream">04</span>
            <span className="h-px w-8 bg-line" aria-hidden="true" />
            Selected Work
          </p>
        </Reveal>

        <div className="md:col-span-9">
          <Reveal>
            <h2 className="font-serif text-xl text-stone md:text-2xl">Our latest projects</h2>
          </Reveal>

          {/* Hovering one row dims the others */}
          <ul className="group/list mt-8 border-t border-line">
            {PROJECTS.map((project, i) => (
              <Reveal as="li" key={project.name} delay={i * 0.06} className="relative border-b border-line">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 py-5 transition-opacity duration-500 group-hover/list:opacity-40 hover:!opacity-100 md:py-6"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-serif text-xs italic text-stone">0{i + 1}</span>
                    <span className="text-sm font-normal tracking-[0.14em] text-cream transition-[transform,letter-spacing] duration-500 ease-editorial group-hover:translate-x-1.5 group-hover:tracking-[0.18em] md:text-[0.9375rem]">
                      {project.name}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-4 text-stone transition-colors duration-500 group-hover:text-cream">
                    <span className="hidden translate-x-2 text-xs text-stone opacity-0 transition-all duration-500 ease-editorial group-hover:translate-x-0 group-hover:opacity-100 sm:inline">
                      {project.domain}
                    </span>
                    <ArrowSwap />
                  </span>
                  <span
                    className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-cream transition-transform duration-700 ease-editorial group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
