import { useRef, useState } from 'react'
import { useForm } from '@formspree/react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import Reveal from './Reveal.jsx'
import ArrowSwap from './ArrowSwap.jsx'
import InstagramIcon from './InstagramIcon.jsx'
import { CONTACT_EMAIL, EASE, SOCIALS } from '../site.js'


// Public Formspree form ID (not a secret) — submissions are delivered to wwebatelier@gmail.com.
const FORMSPREE_FORM_ID = 'moedzqak'

const SERVICES = ['Website Design', 'Web Development', 'E-commerce', 'SEO & Optimization']

const EMPTY = { name: '', email: '', company: '', message: '' }

function Field({ id, label, error, as = 'input', ...props }) {
  const Tag = as
  return (
    <div className="relative">
      <label htmlFor={id} className="eyebrow block">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-3 w-full resize-none border-b bg-transparent pb-3 text-base text-cream placeholder:text-stone/50 focus:outline-none focus-visible:outline-none transition-colors duration-300 ${
          error ? 'border-stone' : 'border-line focus:border-cream'
        }`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-stone">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [interests, setInterests] = useState([])
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [formState, sendToFormspree, resetFormspree] = useForm(FORMSPREE_FORM_ID)
  const submittingRef = useRef(false)

  const status = formState.succeeded ? 'sent' : formState.submitting ? 'sending' : 'idle'

  // Prefer our own client-side messages; fall back to any field errors Formspree returns.
  const fieldError = (name) => errors[name] || formState.errors?.getFieldErrors(name)[0]?.message
  const formError =
    submitError ||
    formState.errors
      ?.getFormErrors()
      .map((err) => err.message)
      .join(' ')

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
    if (submitError) setSubmitError('')
  }

  const toggleInterest = (service) =>
    setInterests((list) => (list.includes(service) ? list.filter((s) => s !== service) : [...list, service]))

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Please enter a valid email address.'
    if (values.message.trim().length < 10) next.message = 'A few words about your project, please.'
    return next
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) return

    // Guard against double clicks / repeated Enter presses before React re-renders.
    if (submittingRef.current || formState.submitting) return
    submittingRef.current = true
    setSubmitError('')

    try {
      await sendToFormspree({
        name: values.name.trim(),
        email: values.email.trim(),
        company: values.company.trim() || 'Not provided',
        services: interests.length ? interests.join(', ') : 'Not specified',
        message: values.message.trim(),
        _subject: `New WEBATELIER enquiry from ${values.name.trim()}`,
      })
    } catch {
      setSubmitError('Something went wrong sending your message. Please try again or email us directly.')
    } finally {
      submittingRef.current = false
    }
  }

  const reset = () => {
    setValues(EMPTY)
    setInterests([])
    setErrors({})
    setSubmitError('')
    resetFormspree()
  }

  return (
    <section id="contact" className="border-t border-line py-24 md:py-36">
      <div className="container-edge">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-cream">05</span>
            <span className="h-px w-8 bg-line" aria-hidden="true" />
            Contact
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-8 max-w-[14ch] font-serif text-[2.75rem] leading-[1.04] tracking-[-0.025em] text-cream sm:text-6xl lg:text-[5.5rem]">
            Have a project <em className="text-stone">in mind?</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-10">
          <div className="space-y-12 md:col-span-4">
            <Reveal>
              <p className="max-w-sm text-base leading-relaxed text-stone">
                Tell us a little about your business and what you’d like to achieve. We reply to every
                enquiry within two working days.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="eyebrow mb-3">Email</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group inline-flex items-center gap-2 font-serif text-xl text-cream md:text-2xl"
              >
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-editorial group-hover:bg-[length:100%_1px]">
                  {CONTACT_EMAIL}
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="eyebrow mb-4">Follow</p>
              <ul className="border-t border-line">
                {SOCIALS.map((s) => (
                  <li key={s.label} className="border-b border-line">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-3.5 text-sm text-stone transition-colors duration-300 hover:text-cream"
                    >
                      <span className="flex items-center gap-3">
                        <InstagramIcon className="size-4" strokeWidth={1.25} />
                        <span className="transition-transform duration-500 ease-editorial group-hover:translate-x-1">
                          {s.label} <span className="text-stone/70">{s.handle}</span>
                        </span>
                      </span>
                      <ArrowSwap />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="md:col-span-7 md:col-start-6">
            <div className="relative border border-line bg-surface p-6 sm:p-10 md:p-12">
              <AnimatePresence mode="wait" initial={false}>
                {status === 'sent' ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="flex min-h-[28rem] flex-col items-start justify-center"
                    role="status"
                  >
                    <span className="flex size-12 items-center justify-center rounded-full border border-line">
                      <Check className="size-5 text-cream" strokeWidth={1.25} />
                    </span>
                    <h3 className="mt-8 font-serif text-3xl text-cream md:text-4xl">Thank you, {values.name.split(' ')[0]}.</h3>
                    <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-stone">
                      Your message is with us. We’ll be in touch within two working days to talk through
                      your project.
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-10 text-sm text-stone underline decoration-line underline-offset-8 transition-colors hover:text-cream hover:decoration-cream"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-10"
                  >
                    <div className="grid gap-10 sm:grid-cols-2">
                      <Field id="name" label="Name *" autoComplete="name" placeholder="Your full name" value={values.name} onChange={update} error={fieldError('name')} />
                      <Field id="email" label="Email *" type="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={update} error={fieldError('email')} />
                    </div>
                    <Field id="company" label="Company" autoComplete="organization" placeholder="Optional" value={values.company} onChange={update} />

                    <fieldset>
                      <legend className="eyebrow">I’m interested in</legend>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {SERVICES.map((service) => {
                          const selected = interests.includes(service)
                          return (
                            <button
                              key={service}
                              type="button"
                              onClick={() => toggleInterest(service)}
                              aria-pressed={selected}
                              className={`border px-4 py-2 text-[0.8125rem] transition-colors duration-300 ${
                                selected
                                  ? 'border-cream bg-cream text-ink'
                                  : 'border-line text-stone hover:border-stone hover:text-cream'
                              }`}
                            >
                              {service}
                            </button>
                          )
                        })}
                      </div>
                    </fieldset>

                    <Field id="message" as="textarea" rows={4} label="Project details *" placeholder="Goals, timeline, budget — whatever helps us understand." value={values.message} onChange={update} error={fieldError('message')} />

                    <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-stone" role={formError ? 'alert' : undefined}>
                        {formError || '* Required fields'}
                      </p>
                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="group inline-flex items-center justify-between gap-8 bg-cream px-7 py-4 text-sm font-medium text-ink transition-colors duration-300 hover:bg-white disabled:opacity-60"
                      >
                        {status === 'sending' ? 'Sending…' : 'Send Message'}
                        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
