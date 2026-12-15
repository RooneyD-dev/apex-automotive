import { Link } from 'react-router-dom'
import { Reveal } from '../../components/ui/Reveal'
import './contact-cta.css'

export function ContactCta({
  eyebrow = 'Private viewing',
  title = 'An experience worth',
  accent = 'arranging.',
  text = 'The best way to understand a car is to stand in front of it. Arrange a private viewing and take the time to look properly.',
}: {
  eyebrow?: string
  title?: string
  accent?: string
  text?: string
}) {
  return (
    <section className="contact-cta">
      <div className="container">
        <Reveal className="contact-cta__inner">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="contact-cta__title display">
              {title} <span className="serif">{accent}</span>
            </h2>
          </div>
          <div className="contact-cta__right">
            <p>{text}</p>
            <Link to="/contact" className="contact-cta__btn">Arrange a viewing <span aria-hidden="true">↗</span></Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
