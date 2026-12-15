import { Link, useParams } from 'react-router-dom'
import { useMemo } from 'react'
import { getVehicleBySlug, vehicles } from '../data/vehicles'
import { dealership } from '../data/dealership'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { formatPrice, formatMileage, formatDate, availabilityLabel } from '../utils/format'
import { Gallery } from '../components/gallery/Gallery'
import { VehicleCard } from '../components/vehicle/VehicleCard'
import { EnquiryForm } from '../components/forms/EnquiryForm'
import { WhatsAppButton } from '../components/buttons/Buttons'
import { VehicleStudio } from '../three/VehicleStudio'
import { Reveal } from '../components/ui/Reveal'
import { Media } from '../components/ui/Media'
import NotFound from './NotFound'
import { MEDIA } from '../data/images'
import './vehicle-detail.css'

export default function VehicleDetail() {
  const { slug } = useParams<{ slug: string }>()
  const vehicle = slug ? getVehicleBySlug(slug) : undefined

  const similar = useMemo(() => {
    if (!vehicle) return []
    return vehicles
      .filter((v) => v.id !== vehicle.id && (v.manufacturer === vehicle.manufacturer || v.bodyType === vehicle.bodyType))
      .slice(0, 3)
  }, [vehicle])

  useDocumentMeta({
    title: vehicle
      ? `${vehicle.year} ${vehicle.manufacturer} ${vehicle.model} — ${dealership.name}`
      : `Vehicle not found — ${dealership.name}`,
    description: vehicle
      ? `${vehicle.summary} ${formatPrice(vehicle.price)} · ${formatMileage(vehicle.mileage)} · demonstration listing.`
      : 'This vehicle could not be found.',
    image: vehicle?.images[0],
  })

  if (!vehicle) return <NotFound />

  const title = `${vehicle.year} ${vehicle.manufacturer} ${vehicle.model}`
  const specs: { label: string; value: string }[] = [
    { label: 'Price', value: formatPrice(vehicle.price) },
    { label: 'Mileage', value: formatMileage(vehicle.mileage) },
    { label: 'Year', value: String(vehicle.year) },
    { label: 'Engine', value: vehicle.engine },
    { label: 'Power', value: vehicle.power },
    { label: 'Transmission', value: vehicle.transmission },
    { label: 'Fuel', value: vehicle.fuel },
    { label: 'Body', value: vehicle.bodyType },
    { label: 'Exterior', value: vehicle.exteriorColour },
    { label: 'Interior', value: vehicle.interiorColour },
    { label: 'Condition', value: vehicle.condition },
    { label: 'Listed', value: formatDate(vehicle.dateAdded) },
  ]

  return (
    <article className="vehicle-detail">
      <header className="vehicle-detail__head section section--dark">
        <div className="container">
          <p className="vehicle-detail__crumb">
            <Link to="/inventory">Collection</Link>
            <span aria-hidden="true">/</span>
            <span>{vehicle.manufacturer}</span>
          </p>

          <Reveal className="vehicle-detail__title-row">
            <div>
              <p className="eyebrow">
                {vehicle.bodyType} · {vehicle.year}
              </p>
              <h1 className="vehicle-detail__title display">
                {vehicle.manufacturer}
                <span className="vehicle-detail__model">{vehicle.model}</span>
              </h1>
            </div>
            <p className="vehicle-detail__summary lede">{vehicle.summary}</p>
          </Reveal>

          <div className="vehicle-detail__price-row">
            <p className="vehicle-detail__price">
              <span className="vehicle-detail__price-value">{formatPrice(vehicle.price)}</span>
              <span className="vehicle-detail__price-note">Demonstration price — illustrative only</span>
            </p>
            <p className={`vehicle-detail__status vehicle-detail__status--${vehicle.availability}`}>
              {availabilityLabel(vehicle.availability)}
              {vehicle.badge ? <span className="vehicle-detail__badge">{vehicle.badge}</span> : null}
            </p>
          </div>
        </div>
      </header>

      <section className="vehicle-detail__gallery section section--dark">
        <div className="container">
          <Gallery images={vehicle.images} alts={vehicle.imageAlt} name={title} />
        </div>
      </section>

      <section className="section section--graphite vehicle-detail__body">
        <div className="container vehicle-detail__grid">
          <div className="vehicle-detail__main">
            <h2 className="vehicle-detail__h2 display">The car</h2>
            {vehicle.description.map((p, i) => (
              <Reveal key={i} as="p" className="vehicle-detail__para" delay={i * 0.05}>
                {p}
              </Reveal>
            ))}

            <h2 className="vehicle-detail__h2 display vehicle-detail__h2--spaced">Specification</h2>
            <dl className="spec-grid">
              {specs.map((s) => (
                <div className="spec-grid__row" key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>

            <h2 className="vehicle-detail__h2 display vehicle-detail__h2--spaced">Features & options</h2>
            <ul className="feature-list">
              {vehicle.features.map((f) => (
                <li key={f}>{f.replace(/^\s+/, '')}</li>
              ))}
            </ul>

            <p className="vehicle-detail__disclaimer">
              {dealership.inquiryNote} This vehicle record is a demonstration listing and does not describe a
              real, currently offered automobile.
            </p>
          </div>

          <aside className="vehicle-detail__aside">
            <div className="vehicle-detail__panel">
              <h2 className="vehicle-detail__panel-title">Enquire about this car</h2>
              <p className="vehicle-detail__panel-note">
                Demonstration contact details. Enquiries are not transmitted.
              </p>
              <ul className="vehicle-detail__panel-list">
                <li>
                  <span>Email</span>
                  <a href={`mailto:${dealership.contact.email}`}>{dealership.contact.email}</a>
                </li>
                <li>
                  <span>Phone</span>
                  <span>{dealership.contact.phone}</span>
                </li>
                <li>
                  <span>Location</span>
                  <span>{vehicle.location}</span>
                </li>
              </ul>
              <WhatsAppButton vehicle={vehicle} className="vehicle-detail__whatsapp" />
              <Link to="/contact" className="vehicle-detail__panel-link">
                Arrange a viewing <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--dark" id="studio">
        <div className="container">
          <Reveal className="vehicle-detail__studio-head">
            <p className="eyebrow">Studio</p>
            <h2 className="display vehicle-detail__h2">
              {vehicle.model} <span className="serif">up close.</span>
            </h2>
          </Reveal>
          <VehicleStudio
            images={vehicle.images}
            alts={vehicle.imageAlt}
            name={title}
            modelUrl={null}
          />
        </div>
      </section>

      <section className="section section--dark vehicle-detail__enquiry">
        <div className="container vehicle-detail__enquiry-grid">
          <Reveal>
            <p className="eyebrow">Private enquiry</p>
            <h2 className="display vehicle-detail__h2">
              Arrange a <span className="serif">viewing.</span>
            </h2>
            <p className="lede">
              Book a private viewing, request more information or schedule a test drive of this
              demonstration vehicle. Nothing is sent anywhere.
            </p>
            <Media src={MEDIA.showroom.detail} alt="Showroom interior" className="vehicle-detail__enquiry-image" />
          </Reveal>
          <Reveal delay={0.1}>
            <EnquiryForm mode="viewing" defaultVehicle={`${vehicle.manufacturer} ${vehicle.model}`} />
          </Reveal>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="section section--graphite vehicle-detail__similar">
          <div className="container">
            <Reveal className="vehicle-detail__similar-head">
              <h2 className="display">You may also <span className="serif">like</span></h2>
              <Link to="/inventory" className="vehicle-detail__similar-link">
                View full collection <span aria-hidden="true">↗</span>
              </Link>
            </Reveal>
            <div className="vehicle-detail__similar-grid">
              {similar.map((v, i) => (
                <VehicleCard key={v.id} vehicle={v} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}