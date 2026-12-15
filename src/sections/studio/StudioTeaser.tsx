import { Link } from 'react-router-dom'
import { MEDIA } from '../../data/images'
import { Media } from '../../components/ui/Media'
import { Reveal } from '../../components/ui/Reveal'
import { ArrowLink } from '../../components/buttons/Buttons'
import './studio-teaser.css'

export function StudioTeaser() {
  return (
    <section className="section section--graphite studio-teaser" id="studio">
      <div className="container studio-teaser__grid">
        <Reveal className="studio-teaser__copy">
          <p className="eyebrow">03 — The interactive studio</p>
          <h2 className="studio-teaser__title display">
            Every angle.<br />Every <span className="serif">detail.</span>
          </h2>
          <p className="lede">
            Move around the car, change your perspective and study the details that matter. A considered
            way to know a vehicle before you stand in front of it.
          </p>
          <ArrowLink to="/vehicles/lamborghini-urus-performante#studio">Open the vehicle studio</ArrowLink>
          <p className="studio-teaser__note">
            A high-resolution image viewer is shown while a licensed 3D model is sourced. The viewer
            architecture is ready for a GLB asset to be added later.
          </p>
        </Reveal>

        <Reveal className="studio-teaser__visual" delay={0.12}>
          <div className="studio-teaser__frame">
            <Media src={MEDIA.studio.front} alt="Studio view of a performance vehicle" className="studio-teaser__image" />
            <span className="studio-teaser__corner studio-teaser__corner--tl" />
            <span className="studio-teaser__corner studio-teaser__corner--tr" />
            <span className="studio-teaser__corner studio-teaser__corner--bl" />
            <span className="studio-teaser__corner studio-teaser__corner--br" />
            <span className="studio-teaser__view-tag">01 — FRONT THREE-QUARTER</span>
          </div>
          <div className="studio-teaser__views" aria-hidden="true">
            <span className="is-active">Front</span><span>Side</span><span>Rear</span><span>Interior</span>
          </div>
          <Link to="/vehicles/lamborghini-urus-performante#studio" className="studio-teaser__enter" aria-label="Open the vehicle studio">
            Enter studio <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
