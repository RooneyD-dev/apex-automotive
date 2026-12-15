import { Link } from 'react-router-dom'
import { featuredVehicles } from '../../data/vehicles'
import { VehicleCard } from '../../components/vehicle/VehicleCard'
import { Reveal } from '../../components/ui/Reveal'
import { ArrowLink } from '../../components/buttons/Buttons'
import './featured.css'

export function Featured() {
  return (
    <section className="section section--dark featured" id="collection">
      <div className="container">
        <Reveal className="featured__head">
          <div>
            <p className="eyebrow">01 — Selected vehicles</p>
            <h2 className="featured__title display">
              A considered <span className="serif">collection.</span>
            </h2>
          </div>
          <div className="featured__head-right">
            <p className="lede">
              A small, deliberate selection. Each vehicle is chosen for its character, provenance and
              the experience it delivers — not simply what is available.
            </p>
            <ArrowLink to="/inventory">View all vehicles</ArrowLink>
          </div>
        </Reveal>

        <div className="featured__grid">
          {featuredVehicles.map((vehicle, i) => (
            <Reveal key={vehicle.id} className="featured__cell" delay={i * 0.06}>
              <VehicleCard vehicle={vehicle} index={i} />
            </Reveal>
          ))}
        </div>

        <div className="featured__foot">
          <Link to="/inventory" className="featured__all">
            Browse the full inventory <span aria-hidden="true">↗</span>
          </Link>
          <span>All prices and availability are illustrative demonstration data.</span>
        </div>
      </div>
    </section>
  )
}
