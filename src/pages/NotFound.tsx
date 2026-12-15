import { Link } from 'react-router-dom'
import { dealership } from '../data/dealership'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import './not-found.css'

export default function NotFound() {
  useDocumentMeta({
    title: `Page not found — ${dealership.name}`,
    description: 'That page could not be found. Return to the collection.',
  })

  return (
    <div className="not-found">
      <div className="container">
        <p className="eyebrow">Error 404</p>
        <h1 className="not-found__title display">
          <span className="not-found__code">404</span>
          <span className="serif">nothing</span>
          <span>here.</span>
        </h1>
        <p className="lede not-found__lede">
          The page you were looking for does not exist, or it has moved. The collection is the best place
          to continue.
        </p>
        <div className="not-found__actions">
          <Link to="/inventory" className="not-found__primary">
            Explore the collection <span aria-hidden="true">↗</span>
          </Link>
          <Link to="/contact" className="not-found__secondary">Contact us</Link>
        </div>
      </div>
    </div>
  )
}