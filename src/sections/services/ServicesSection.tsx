import { Link } from 'react-router-dom'
import { Reveal } from '../../components/ui/Reveal'
import './services-section.css'

export const services = [
  {
    n: '01',
    title: 'Vehicle sourcing',
    text: 'Tell us what you are looking for. We help locate a car that genuinely fits — not simply the nearest available option.',
  },
  {
    n: '02',
    title: 'Private viewing',
    text: 'Experience a vehicle properly, away from the showroom floor and on a schedule that suits you.',
  },
  {
    n: '03',
    title: 'Vehicle inspection',
    text: 'An independent, detailed assessment so you understand exactly what you are considering.',
  },
  {
    n: '04',
    title: 'Purchase assistance',
    text: 'Clear guidance through the process, from first enquiry to the moment you collect the keys.',
  },
  {
    n: '05',
    title: 'Financing enquiries',
    text: 'We can discuss financing options. Availability and terms depend on your circumstances and location.',
  },
  {
    n: '06',
    title: 'Nationwide delivery enquiry',
    text: 'Ask us about delivering a vehicle to you. Coverage and terms are confirmed on an individual basis.',
  },
]

export function ServicesSection({ full = false }: { full?: boolean }) {
  return (
    <section className={`section section--dark services-section${full ? ' services-section--full' : ''}`} id="services">
      <div className="container">
        <Reveal className="services-section__head">
          <div>
            <p className="eyebrow">04 — Services</p>
            <h2 className="services-section__title display">
              Beyond the <span className="serif">transaction.</span>
            </h2>
          </div>
          {!full && (
            <p className="lede services-section__lede">
              A considered service around the car — from finding it to understanding it.
            </p>
          )}
        </Reveal>

        <div className="services-section__list">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.04}>
              <article className="service-row">
                <span className="service-row__n">{s.n}</span>
                <h3 className="service-row__title display">{s.title}</h3>
                <p className="service-row__text">{s.text}</p>
                <span className="service-row__arrow" aria-hidden="true">↗</span>
              </article>
            </Reveal>
          ))}
        </div>

        {!full && (
          <div className="services-section__foot">
            <Link to="/services" className="services-section__all">
              Explore our services <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
