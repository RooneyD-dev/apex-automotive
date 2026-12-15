import { Link } from 'react-router-dom'
import { dealership } from '../data/dealership'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { Reveal } from '../components/ui/Reveal'
import { Media } from '../components/ui/Media'
import { ContactCta } from '../sections/contact/ContactCta'
import { MEDIA } from '../data/images'
import './about.css'

const pillars = [
  {
    n: '01',
    title: 'Selection over volume',
    text: 'We would rather show you one car that genuinely suits you than a forecourt full of options that do not. Every vehicle earns its place.',
  },
  {
    n: '02',
    title: 'Clarity, always',
    text: 'Photography is published as photographed. Specifications are published as supplied. Where something is illustrative, we say so plainly.',
  },
  {
    n: '03',
    title: 'Time to look properly',
    text: 'No sales floor pressure. A private viewing means the time and the quiet to inspect the car, ask questions and take a proper look.',
  },
  {
    n: '04',
    title: 'Honesty about limits',
    text: 'This website is a demonstration. Nothing here is a real offer, a real dealer relationship or a real transaction.',
  },
]

export default function About() {
  useDocumentMeta({
    title: `Our Story — ${dealership.name}`,
    description:
      'A demonstration dealership built for presentation. Selection over volume, clarity about what is illustrative, and time to look properly.',
  })

  return (
    <div className="about">
      <header className="section section--dark about__hero">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h1 className="about__title display">
              A quieter way to {''}
              <span className="serif">buy</span>
              <br />
              something special.
            </h1>
            <p className="lede about__lede">
              {dealership.description} The experience around the car matters as much as the car itself —
              and it should never feel rushed.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="section section--light about__statement">
        <div className="container about__statement-grid">
          <Reveal>
            <p className="about__statement-quote serif">
              “Exceptional automobiles deserve an extraordinary experience — and an honest one.”
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="about__statement-text">
              <p>
                APEX AUTOMOTIVE is a demonstration dealership website. It exists to show how a premium
                automotive presentation should look and behave: considered photography, restrained design,
                and a clear line between a real offer and an illustrative one.
              </p>
              <p>
                We are not an authorised dealer and we do not represent, endorse or sell on behalf of any
                manufacturer. Every vehicle record, price and specification on this site is fictional
                demonstration content.
              </p>
              <p className="about__disclaimer">
                Demonstration website — no real inventory, no real enquiry handling, no real transactions.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--graphite about__pillars">
        <div className="container">
          <Reveal className="about__pillars-head">
            <p className="eyebrow">How we work</p>
            <h2 className="display about__h2">Principles, not <span className="serif">slogans.</span></h2>
          </Reveal>
          <div className="about__pillars-grid">
            {pillars.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.06} className="about__pillar">
                <span className="about__pillar-n">{p.n}</span>
                <h3 className="about__pillar-title display">{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark about__space">
        <div className="container about__space-grid">
          <Reveal className="about__space-media">
            <Media src={MEDIA.showroom.architecture} alt="Architectural showroom interior" className="about__space-image" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">The space</p>
            <h2 className="display about__h2">
              Designed to be looked <span className="serif">at.</span>
            </h2>
            <p className="lede">
              A presentation environment built around the cars, not the desk. Demonstration photography
              stands in for a real showroom.
            </p>
            <Link to="/inventory" className="about__link">
              Explore the collection <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <ContactCta
        eyebrow="Speak with us"
        title="Start the"
        accent="conversation."
        text="Tell us what you are looking for, or simply come and look. Either way, no pressure."
      />
    </div>
  )
}