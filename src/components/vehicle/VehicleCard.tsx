import { Link } from 'react-router-dom'
import type { Vehicle } from '../../data/types'
import { formatPrice, formatMileage, availabilityLabel } from '../../utils/format'
import { Media } from '../ui/Media'
import './vehicle-card.css'

export function VehicleCard({ vehicle, index }: { vehicle: Vehicle; index?: number }) {
  return (
    <article className="v-card">
      <Link to={`/vehicles/${vehicle.slug}`} className="v-card__link" aria-label={`View ${vehicle.manufacturer} ${vehicle.model}`}>
        <div className="v-card__media">
          <Media src={vehicle.images[0]} alt={vehicle.imageAlt[0]} className="v-card__image" />
          <div className="v-card__media-top">
            {typeof index === 'number' && <span className="v-card__index">{String(index + 1).padStart(2, '0')}</span>}
            {vehicle.badge && (
              <span className={`v-card__badge v-card__badge--${vehicle.availability}`}>{vehicle.badge}</span>
            )}
          </div>
          <span className="v-card__view">
            View vehicle <span aria-hidden="true">↗</span>
          </span>
        </div>

        <div className="v-card__body">
          <div className="v-card__head">
            <span className="v-card__make">{vehicle.manufacturer}</span>
            <span className="v-card__spec">{vehicle.year} · {formatMileage(vehicle.mileage)}</span>
          </div>
          <h3 className="v-card__model display">{vehicle.model}</h3>
          <div className="v-card__foot">
            <div className="v-card__meta">
              <span>{vehicle.engine}</span>
              <span>{vehicle.bodyType} · {vehicle.transmission}</span>
            </div>
            <div className="v-card__price">
              <span className="v-card__price-value">{formatPrice(vehicle.price)}</span>
              <span className="v-card__demo">Demo price</span>
            </div>
          </div>
          <span className="v-card__availability">{availabilityLabel(vehicle.availability)} · demonstration record</span>
        </div>
      </Link>
    </article>
  )
}
