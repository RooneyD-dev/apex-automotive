import { dealership } from '../data/dealership'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { EnquiryForm } from '../components/forms/EnquiryForm'
import { WhatsAppButton } from '../components/buttons/Buttons'
import { Reveal } from '../components/ui/Reveal'
import './contact.css'

const faqs = [
  {
    q: 'Are these vehicles real?',
    a: 'No. Every vehicle record, price, mileage and specification on this website is demonstration content created for presentation purposes.',
  },
  {
    q: 'Will my enquiry reach a real dealership?',
    a: 'No. The enquiry form is a demonstration. It records nothing and transmits nothing.',
  },
  {
    q: 'Does APEX sell on behalf of manufacturers?',
    a: 'No. APEX AUTOMOTIVE is not an authorised dealer and does not represent, endorse or sell on behalf of any manufacturer.',
  },
  {
    q: 'Can I test drive from this website?',
    a: 'The test drive request is a demonstration only. No vehicle, no booking and no appointment exists.',
  },
]

export default function Contact() {
  useDocumentMeta({
    title: `Contact — ${dealership.name}`,
    description:
      'Arrange a private viewing or ask a question. Demonstration contact details — no enquiry is transmitted.',
  })

  return (
    <div className="contact-page">
      <header className="section section--dark contact__hero">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h1 className="contact__title display">
              Arrange a <span className="serif">viewing.</span>
            </h1>
            <p className="lede contact__lede">
              Tell us a little about what you are looking for, or ask for more information about a
              particular vehicle. This is a demonstration website — nothing is sent anywhere.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="section section--graphite contact__body">
        <div className="container contact__grid">
          <Reveal className="contact__form-wrap">
            <EnquiryForm mode="general" />
          </Reveal>

          <Reveal delay={0.1} className="contact__aside">
            <div className="contact__panel">
              <h2 className="contact__panel-title display">Contact details</h2>
              <p className="contact__panel-note">Demonstration details — placeholders only.</p>
              <dl className="contact__details">
                <div>
                  <dt>Email</dt>
                  <dd><a href={`mailto:${dealership.contact.email}`}>{dealership.contact.email}</a></dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{dealership.contact.phone}</dd>
                </div>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    {dealership.whatsapp.configured ? dealership.whatsapp.displayNumber : 'Not configured — demonstration only'}
                  </dd>
                </div>
                <div>
                  <dt>Address</dt>
                  <dd>{dealership.contact.address}</dd>
                </div>
                <div>
                  <dt>Hours</dt>
                  <dd>{dealership.contact.hours}</dd>
                </div>
              </dl>
              <div className="contact__whatsapp">
                <WhatsAppButton />
              </div>
              <ul className="contact__social">
                {dealership.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} aria-label={`${s.label} (demonstration link — destination not configured)`}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark contact__faq">
        <div className="container contact__faq-grid">
          <Reveal>
            <h2 className="display contact__faq-h2">Common <span className="serif">questions</span></h2>
            <p className="contact__faq-note">
              Straight answers about what this website is and is not.
            </p>
          </Reveal>
          <div className="contact__faq-list">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05} className="contact__faq-item">
                <h3 className="display">{f.q}</h3>
                <p>{f.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}