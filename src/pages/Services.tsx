import { dealership } from '../data/dealership'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { ServicesSection } from '../sections/services/ServicesSection'
import { ContactCta } from '../sections/contact/ContactCta'
import { Reveal } from '../components/ui/Reveal'
import { Media } from '../components/ui/Media'
import { MEDIA } from '../data/images'
import './services.css'

const process = [
  {
    n: '01',
    title: 'Conversation',
    text: 'We start by understanding what you actually want from a car, not what is available this week.',
  },
  {
    n: '02',
    title: 'Shortlist',
    text: 'A small, honest selection with the trade-offs explained rather than buried.',
  },
  {
    n: '03',
    title: 'Inspection',
    text: 'A detailed look at the vehicle before any commitment, reported plainly.',
  },
  {
    n: '04',
    title: 'Collection',
    text: 'Handover on your schedule, with the paperwork explained and the car prepared.',
  },
]

export default function Services() {
  useDocumentMeta({
    title: `Services — ${dealership.name}`,
    description:
      'Sourcing, private viewing, inspection, purchase assistance and financing enquiries — a demonstration service offering.',
  })

  return (
    <div className="services-page">
      <header className="section section--dark services__hero">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Services</p>
            <h1 className="services__title display">
              Beyond the <span className="serif">transaction.</span>
            </h1>
            <p className="lede services__lede">
              A considered service around the car — from finding it to understanding it. Presented here as
              a demonstration offering.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="section section--graphite services__process">
        <div className="container">
          <Reveal className="services__process-head">
            <p className="eyebrow">Process</p>
            <h2 className="display services__h2">How an enquiry <span className="serif">runs.</span></h2>
          </Reveal>
          <div className="services__process-grid">
            {process.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.07} className="services__step">
                <span className="services__step-n">{p.n}</span>
                <h3 className="services__step-title display">{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ServicesSection full />

      <section className="section section--light services__promise">
        <div className="container services__promise-grid">
          <Reveal>
            <p className="eyebrow">Our promise</p>
            <h2 className="display services__h2">
              What we will <span className="serif">never</span> do.
            </h2>
            <p className="services__promise-text">
              We will not present illustrative data as real inventory, and we will not imply a manufacturer
              relationship we do not have. Everything on this website is labelled for what it is.
            </p>
            <ul className="services__promise-list">
              <li>No misleading claims of stock availability</li>
              <li>No implied endorsement or authorisation</li>
              <li>No fabricated history or specification</li>
              <li>No enquiry sent without a live service behind it</li>
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="services__promise-media">
            <Media src={MEDIA.showroom.main} alt="Demonstration showroom" className="services__promise-image" />
          </Reveal>
        </div>
      </section>

      <ContactCta
        eyebrow="Enquire"
        title="Tell us what you are"
        accent="looking for."
        text="A short note about what you want is enough to start. We will do the searching."
      />
    </div>
  )
}