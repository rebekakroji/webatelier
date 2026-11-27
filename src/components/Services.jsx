import { Code2, PenTool, ShoppingBag, TrendingUp } from 'lucide-react'
import Reveal from './Reveal.jsx'
import ArrowSwap from './ArrowSwap.jsx'
import SectionHeader from './SectionHeader.jsx'

const SERVICES = [
  {
    title: 'Website Design',
    icon: PenTool,
    description:
      'Distinctive, brand-led interfaces shaped around your audience. We translate identity into layout, typography and motion — creating sites that feel unmistakably yours.',
    items: ['UX strategy & architecture', 'Visual & interface design', 'Design systems', 'Interactive prototypes'],
  },
  {
    title: 'Web Development',
    icon: Code2,
    description:
      'Clean, scalable engineering on a modern stack. Fast, accessible and easy to manage — built to grow with your business rather than hold it back.',
    items: ['Custom front-end builds', 'Headless CMS integration', 'Performance engineering', 'Accessibility (WCAG)'],
  },
  {
    title: 'E-commerce Development',
    icon: ShoppingBag,
    description:
      'Online stores designed to convert. From product discovery to checkout, every step is refined to make buying effortless and your catalogue look its best.',
    items: ['Shopify & headless commerce', 'Product & catalogue UX', 'Payments & integrations', 'Conversion optimisation'],
  },
  {
    title: 'SEO & Optimization',
    icon: TrendingUp,
    description:
      'Visibility built in from the first line of code. Technical foundations, speed and structured content that help the right people find you — and stay.',
    items: ['Technical SEO audits', 'Core Web Vitals', 'Structured data & metadata', 'Analytics & reporting'],
  },
]

export default function Services() {
  return (
    <section id="services" className="border-t border-line py-24 md:py-36">
      <div className="container-edge">
        <SectionHeader
          index="01"
          label="What We Do"
          title={
            <>
              Four disciplines, <em className="text-stone">one</em> standard of craft.
            </>
          }
          intro="We partner with brands from first idea to final launch. Every engagement is tailored — no templates, no shortcuts, just work made specifically for you."
        />

        <ul className="mt-16 border-t border-line md:mt-24">
          {SERVICES.map(({ title, icon: Icon, description, items }, i) => {
            const num = `0${i + 1}`
            return (
              <Reveal as="li" key={title} delay={i * 0.04} className="border-b border-line">
                <article className="group relative isolate grid gap-6 py-10 md:grid-cols-12 md:gap-10 md:py-14">
                  <span
                    className="pointer-events-none absolute inset-y-0 -inset-x-5 -z-10 origin-bottom scale-y-95 bg-surface opacity-0 transition-[opacity,transform] duration-700 ease-editorial group-hover:scale-y-100 group-hover:opacity-100 md:-inset-x-10"
                    aria-hidden="true"
                  />

                  {/* Number roll + icon reveal */}
                  <div className="flex items-start justify-between md:col-span-3 md:flex-col md:justify-start md:gap-8">
                    <span className="relative block h-5 overflow-hidden font-serif text-sm italic leading-5">
                      <span className="block text-stone transition-transform duration-500 ease-editorial group-hover:-translate-y-full">
                        ({num})
                      </span>
                      <span className="absolute inset-x-0 top-full block text-cream transition-transform duration-500 ease-editorial group-hover:-translate-y-full" aria-hidden="true">
                        ({num})
                      </span>
                    </span>
                    <span
                      className="hidden size-12 items-center justify-center rounded-full border border-line text-cream opacity-0 transition-all duration-700 ease-editorial -translate-x-2 scale-90 group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100 md:flex"
                      aria-hidden="true"
                    >
                      <Icon className="size-5 transition-transform duration-700 ease-editorial group-hover:rotate-[-8deg]" strokeWidth={1.1} />
                    </span>
                    <span className="text-stone transition-colors duration-500 group-hover:text-cream md:hidden">
                      <ArrowSwap className="size-5" />
                    </span>
                  </div>

                  <div className="md:col-span-5">
                    <h3 className="font-serif text-3xl leading-tight tracking-[-0.01em] text-cream md:text-[2.5rem]">
                      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 ease-editorial group-hover:bg-[length:100%_1px]">
                        {title}
                      </span>
                    </h3>
                    <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-stone transition-colors duration-500 group-hover:text-cream/80">
                      {description}
                    </p>
                  </div>

                  <div className="flex items-start justify-between gap-6 md:col-span-4">
                    <ul className="space-y-2.5 text-sm text-stone">
                      {items.map((item, j) => (
                        <li key={item} className="flex items-center gap-3">
                          <span
                            className="h-px w-3 bg-line transition-all duration-500 ease-editorial group-hover:w-5 group-hover:bg-stone"
                            style={{ transitionDelay: `${j * 50}ms` }}
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="hidden text-stone transition-colors duration-500 group-hover:text-cream md:block">
                      <ArrowSwap className="size-6" />
                    </span>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
