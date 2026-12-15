import { Link } from 'react-router-dom'
import { MEDIA } from '../../data/images'
import { Media } from '../../components/ui/Media'
import { Reveal } from '../../components/ui/Reveal'
import { ArrowLink } from '../../components/buttons/Buttons'
import './story.css'

const pillars = [
  { n: '01', title: 'Curated inventory', text: 'Every vehicle is selected for character and quality — never simply because it is available.' },
  { n: '02', title: 'Vehicle sourcing', text: 'Looking for something specific? We help locate the right car, not just the nearest one.' },
  { n: '03', title: 'Purchase assistance', text: 'A clear, considered process from first enquiry to collection.' },
  { n: '04', title: 'Private viewings', text: 'Time and space to experience a vehicle properly, on your terms.' },
]

export function Story() {
  return (
    <section className="section section--light story" id="story">
      <div className="container">
        <div className="story__top">
          <Reveal>
            <p className="eyebrow">02 — Our approach</p>
            <h2 className="story__statement">
              Acquiring a car should feel as <em className="serif">considered</em> as the car itself.
            </h2>
          </Reveal>
          <Reveal className="story__image-wrap" delay={0.1}>
            <Media src={MEDIA.showroom.main} alt="Warm, architectural luxury showroom interior" className="story__image" />
            <span className="story__image-label">The showroom — demonstration imagery</span>
          </Reveal>
        </div>

        <div className="story__lower">
          <Reveal className="story__intro">
            <p className="lede">
              APEX is built around a simple idea: extraordinary cars deserve an extraordinary experience.
              That means fewer, better vehicles — and the time to understand what makes each one different.
            </p>
            <ArrowLink to="/about" variant="dark">Our story</ArrowLink>
          </Reveal>
          <div className="story__pillars">
            {pillars.map((p, i) => (
              <Reveal key={p.n} className="story__pillar" delay={i * 0.05}>
                <span className="story__pillar-n">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Link to="/about" className="story__watermark" aria-hidden="true">APEX</Link>
      </div>
    </section>
  )
}
