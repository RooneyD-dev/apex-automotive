import { dealership } from '../data/dealership'
import type { Vehicle } from '../data/types'

export interface WhatsAppLink {
  enabled: boolean
  href: string | null
  message: string
}

/**
 * Build a prefilled WhatsApp enquiry. When no real number is
 * configured we return a disabled state so no broken link is shown.
 */
export function buildWhatsAppLink(vehicle?: Vehicle): WhatsAppLink {
  const vehicleName = vehicle
    ? `${vehicle.manufacturer} ${vehicle.model}`
    : 'a vehicle from your collection'

  const url = vehicle
    ? `${window.location.origin}/vehicles/${vehicle.slug}`
    : window.location.origin

  const message =
    `Hello APEX AUTOMOTIVE, I would like to enquire about ${vehicleName}. ` +
    `Vehicle: ${url}. ` +
    `I would like to arrange a private viewing.`

  if (!dealership.whatsapp.configured || !dealership.whatsapp.number) {
    return { enabled: false, href: null, message }
  }

  return {
    enabled: true,
    href: `https://wa.me/${dealership.whatsapp.number}?text=${encodeURIComponent(message)}`,
    message,
  }
}
