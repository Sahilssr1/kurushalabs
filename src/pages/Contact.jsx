import { useId, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Seo from '../components/ui/Seo'
import PageHeader from '../components/layout/PageHeader'
import { EASE } from '../lib/motion'
import { contact, socials } from '../content/site'
import { contactPage as copy } from '../content/company'
import { products } from '../content/products'
import { services } from '../content/services'
import './pages.css'

const TOPICS = ['New product', ...services.map((s) => s.title), ...products.map((p) => p.name), 'Something else']
const uniqueTopics = [...new Set(TOPICS)]

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please tell us your name.'
  if (!values.email.trim()) errors.email = 'We need an email address to reply.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'That email address looks incomplete.'
  if (values.message.trim().length < 10) errors.message = 'A sentence or two about the project helps us reply usefully.'
  return errors
}

function Field({ id, label, error, children, optional }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="field__opt"> (optional)</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            className="field__error"
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  const uid = useId()
  const [params] = useSearchParams()
  const requested = params.get('topic')
  const [values, setValues] = useState({
    name: '',
    email: '',
    company: '',
    topic: uniqueTopics.includes(requested) ? requested : uniqueTopics[0],
    message: '',
    website: '', // honeypot
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | error

  const update = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (values.website) return // bot
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus()
      return
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      topic: values.topic,
      message: values.message.trim(),
    }

    if (contact.formEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error(String(res.status))
        setStatus('sent')
      } catch {
        setStatus('error')
      }
      return
    }

    // No endpoint configured: hand off to the visitor's email client.
    const subject = `Project enquiry — ${payload.topic}`
    const body = `${payload.message}\n\n— ${payload.name}${payload.company ? `, ${payload.company}` : ''}\n${payload.email}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('mailto')
  }

  const liveSocials = socials.filter((s) => s.href)
  const fid = (k) => `${uid}-${k}`
  const describedBy = (k) => (errors[k] ? `${fid(k)}-error` : undefined)

  return (
    <>
      <Seo
        title="Contact"
        description="Start a project with Kurusa Labs. Tell us about your website, app, software or marketing needs — we reply within 24 hours."
      />
      <PageHeader label={copy.label} title={copy.title} accent={copy.accent} lead={copy.lead} />

      <section className="section contact" aria-label="Contact form">
        <div className="container contact__grid">
          <aside className="contact__aside">
            <div>
              <h2 className="contact__h">Email</h2>
              <a href={`mailto:${contact.email}`} className="contact__big link-arrow">{contact.email}</a>
              {contact.emailAlt && (
                <a href={`mailto:${contact.emailAlt}`} className="contact__alt">{contact.emailAlt}</a>
              )}
            </div>
            {contact.responseTime && (
              <div>
                <h2 className="contact__h">Response time</h2>
                <p className="contact__big">{contact.responseTime}</p>
              </div>
            )}
            {contact.phone && (
              <div>
                <h2 className="contact__h">Phone</h2>
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="contact__big">{contact.phone}</a>
              </div>
            )}
            {contact.location && (
              <div>
                <h2 className="contact__h">Location</h2>
                <p className="contact__big">{contact.location}</p>
              </div>
            )}
            {liveSocials.length > 0 && (
              <div>
                <h2 className="contact__h">Social</h2>
                <ul className="contact__socials">
                  {liveSocials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noreferrer" className="tag">{s.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="contact__next">
              <h2 className="contact__h">{copy.nextTitle}</h2>
              <ol className="contact__steps">
                {copy.next.map((step, i) => (
                  <li key={step}>
                    <span aria-hidden="true">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <div className="contact__panel card">
            <AnimatePresence mode="wait">
              {status === 'sent' || status === 'mailto' ? (
                <motion.div
                  key="done"
                  className="contact__done"
                  role="status"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <span className="contact__done-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="28" height="28"><path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
                  </span>
                  <h2>{status === 'sent' ? 'Message received.' : 'Almost there.'}</h2>
                  <p>
                    {status === 'sent'
                      ? 'Thank you — we will get back to you shortly.'
                      : `Your email app should have opened with the message ready to send. If it did not, write to us at ${contact.email}.`}
                  </p>
                  <button type="button" className="link-arrow" onClick={() => setStatus('idle')}>
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="form"
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="form__row">
                    <Field id={fid('name')} label="Your name" error={errors.name}>
                      <input id={fid('name')} name="name" autoComplete="name" value={values.name} onChange={update('name')} aria-invalid={!!errors.name} aria-describedby={describedBy('name')} required />
                    </Field>
                    <Field id={fid('email')} label="Email" error={errors.email}>
                      <input id={fid('email')} name="email" type="email" autoComplete="email" value={values.email} onChange={update('email')} aria-invalid={!!errors.email} aria-describedby={describedBy('email')} required />
                    </Field>
                  </div>
                  <div className="form__row">
                    <Field id={fid('company')} label="Company" optional>
                      <input id={fid('company')} name="company" autoComplete="organization" value={values.company} onChange={update('company')} />
                    </Field>
                    <Field id={fid('topic')} label="What can we help with?">
                      <select id={fid('topic')} name="topic" value={values.topic} onChange={update('topic')}>
                        {uniqueTopics.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <Field id={fid('message')} label="Tell us about the project" error={errors.message}>
                    <textarea id={fid('message')} name="message" rows={6} value={values.message} onChange={update('message')} aria-invalid={!!errors.message} aria-describedby={describedBy('message')} required />
                  </Field>
                  <div className="form__hp" aria-hidden="true">
                    <label htmlFor={fid('website')}>Website</label>
                    <input id={fid('website')} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={update('website')} />
                  </div>

                  {status === 'error' && (
                    <p className="form__error" role="alert">
                      Something went wrong sending your message. Please try again or email {contact.email}.
                    </p>
                  )}

                  <div className="form__foot">
                    <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
                      <span className="btn__label">{status === 'sending' ? 'Sending…' : 'Send message'}</span>
                      <span className="btn__icon" aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
                      </span>
                    </button>
                    <p className="form__note">We only use your details to reply to this enquiry.</p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  )
}
