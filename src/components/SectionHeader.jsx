import Reveal from './Reveal.jsx'

export default function SectionHeader({ index, label, title, intro, className = '' }) {
  return (
    <div className={`grid gap-8 md:grid-cols-12 md:gap-10 ${className}`}>
      <Reveal className="md:col-span-3">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-cream">{index}</span>
          <span className="h-px w-8 bg-line" aria-hidden="true" />
          {label}
        </p>
      </Reveal>
      <div className="md:col-span-9">
        <Reveal delay={0.05}>
          <h2 className="font-serif text-[2.25rem] leading-[1.08] tracking-[-0.015em] text-cream sm:text-5xl lg:text-[3.75rem]">
            {title}
          </h2>
        </Reveal>
        {intro && (
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone md:text-lg">{intro}</p>
          </Reveal>
        )}
      </div>
    </div>
  )
}
