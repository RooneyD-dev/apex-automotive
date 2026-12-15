import { Link } from 'react-router-dom'
import { dealership } from '../../data/dealership'

export function Logo({ onClick, compact = false }: { onClick?: () => void; compact?: boolean }) {
  return (
    <Link to="/" className={`logo${compact ? ' logo--compact' : ''}`} onClick={onClick} aria-label={`${dealership.name} — home`}>
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M12 1.5 22.5 12 12 22.5 1.5 12 12 1.5Z" />
          <path d="M12 6v12M6 12h12" strokeWidth="0.6" opacity="0.5" />
        </svg>
      </span>
      <span className="logo__word">
        <span className="logo__apex">APEX</span>
        {!compact && <span className="logo__sub">AUTOMOTIVE</span>}
      </span>
    </Link>
  )
}
