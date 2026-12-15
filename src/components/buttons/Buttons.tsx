import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { buildWhatsAppLink } from '../../utils/whatsapp'
import type { Vehicle } from '../../data/types'
import './buttons.css'

export function ArrowLink({
  to,
  children,
  variant = 'light',
  className = '',
}: {
  to: string
  children: ReactNode
  variant?: 'light' | 'dark' | 'champagne'
  className?: string
}) {
  return (
    <Link to={to} className={`arrow-link arrow-link--${variant} ${className}`}>
      <span className="arrow-link__label">{children}</span>
      <span className="arrow-link__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M4 12h15M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  )
}

export function ActionButton({
  children,
  onClick,
  type = 'button',
  variant = 'champagne',
  className = '',
  disabled = false,
}: {
  children: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit'
  variant?: 'champagne' | 'outline-light' | 'outline-dark' | 'solid'
  className?: string
  disabled?: boolean
}) {
  return (
    <button
      type={type}
      className={`action-btn action-btn--${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

export function WhatsAppButton({ vehicle, className = '' }: { vehicle?: Vehicle; className?: string }) {
  const link = buildWhatsAppLink(vehicle)

  if (!link.enabled) {
    return (
      <span className={`whatsapp-btn whatsapp-btn--demo ${className}`} title={link.message}>
        <WhatsAppIcon />
        <span>WhatsApp · Demo contact</span>
      </span>
    )
  }

  return (
    <a className={`whatsapp-btn ${className}`} href={link.href!} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon />
      <span>Enquire on WhatsApp</span>
    </a>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.94 9.94 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.15h-.01c-1.53 0-3.02-.41-4.33-1.19l-.31-.18-3.12.82.83-3.04-.2-.31a8.14 8.14 0 0 1-1.25-4.34c0-4.5 3.67-8.16 8.18-8.16 2.19 0 4.24.85 5.79 2.39a8.1 8.1 0 0 1 2.4 5.78c0 4.5-3.67 8.16-8.18 8.16Zm4.48-6.1c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12s-.62.79-.76.95c-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18a7.22 7.22 0 0 1-1.33-1.65c-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.03s.87 2.35.99 2.51c.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.52.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  )
}
