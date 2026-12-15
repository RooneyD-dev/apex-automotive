import { Link } from 'react-router-dom'
import { dealership } from '../../data/dealership'
import { manufacturers } from '../../data/vehicles'
import './footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__intro">
            <p className="eyebrow">APEX AUTOMOTIVE</p>
            <h2 className="footer__statement display">
              Exceptional automobiles.<br />
              <span className="serif">Extraordinary experiences.</span>
            </h2>
            <Link to="/contact" className="footer__cta">
              Begin an enquiry <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <h3>Explore</h3>
              <ul>
                {dealership.navigation.map((item) => (
                  <li key={item.to}><Link to={item.to}>{item.label}</Link></li>
                ))}
              </ul>
            </div>
            <div className="footer__col">
              <h3>Manufacturers</h3>
              <ul>
                {manufacturers.slice(0, 6).map((m) => (
                  <li key={m}>
                    <Link to={`/inventory?make=${encodeURIComponent(m)}`}>{m}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer__col">
              <h3>Connect</h3>
              <ul>
                <li><a href={`mailto:${dealership.contact.email}`}>{dealership.contact.email}</a></li>
                <li><span>{dealership.contact.phone}</span></li>
                {dealership.social.map((s) => (
                  <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__details">
          <div>
            <span className="footer__label">Location — placeholder</span>
            <span>{dealership.contact.address}</span>
          </div>
          <div>
            <span className="footer__label">Viewings</span>
            <span>{dealership.contact.hours}</span>
          </div>
          <div>
            <span className="footer__label">Enquiries</span>
            <span>{dealership.inquiryNote}</span>
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">APEX</div>

        <div className="footer__base">
          <span>© {new Date().getFullYear()} APEX AUTOMOTIVE — Demonstration concept.</span>
          <span className="footer__legal">
            <span>Privacy (placeholder)</span>
            <span>Terms (placeholder)</span>
            <span>Not an authorised dealer for any manufacturer.</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
