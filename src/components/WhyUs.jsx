import { Code2, Layers, MonitorSmartphone, ScanSearch } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'

const PILLARS = [
  {
    icon: Layers,
    title: 'Custom Solutions',
    text: 'Nothing off the shelf. Every site is designed and built around your brand, your content and your goals — never adapted from a template.',
  },
  {
    icon: ScanSearch,
    title: 'Attention to Detail',
    text: 'Spacing, type, transitions, load times. We obsess over the small things, because together they define how your brand is perceived.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Responsive by Design',
    text: 'Considered for every screen from the very first sketch — so the experience feels just as intentional on a phone as on a studio display.',
  },
  {
    icon: Code2,
    title: 'Modern Technology',
    text: 'A contemporary, proven stack delivering speed, security and SEO out of the box — and a codebase that is a pleasure to extend.',
  },
]

export default function WhyUs() {
  return (
    <section id="why" className="border-t border-line py-24 md:py-36">
      <div className="container-edge">
        <SectionHeader
          index="03"
          label="Why Webatelier"
          title={
            <>
              Small studio. <em className="text-stone">Uncompromising</em> standards.
            </>
          }
          intro="You work directly with the people designing and building your site. No hand-offs, no account managers — just a focused team that cares about the outcome as much as you do."
        />

        <div className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08} className="group bg-ink">
              <div className="flex h-full flex-col p-8 transition-colors duration-500 group-hover:bg-surface md:p-10">
                <Icon className="size-6 text-stone transition-colors duration-500 group-hover:text-cream" strokeWidth={1.1} />
                <h3 className="mt-14 font-serif text-2xl text-cream md:mt-20">{title}</h3>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-stone">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
