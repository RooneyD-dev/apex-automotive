/* ============================================================
   DEALERSHIP SETTINGS — central identity & contact configuration.
   All demonstration values are clearly labelled. Replace for a
   real client deployment. No value here represents a real,
   authorised dealership or manufacturer endorsement.
   ============================================================ */

export const dealership = {
  name: 'APEX AUTOMOTIVE',
  tagline: 'EXCEPTIONAL AUTOMOBILES. EXTRAORDINARY EXPERIENCES.',
  description: 'A curated destination for extraordinary automobiles.',

  /* DEMONSTRATION contact details — placeholders only. */
  contact: {
    email: 'enquiries@apexautomotive.example',
    phone: '+44 0000 000000',
    address: '1 Apex Place, London — Demonstration address',
    hours: 'By appointment only',
  },

  /* DEMONSTRATION WhatsApp number. When `configured` is false,
     WhatsApp CTAs show a demo state and never open a broken link. */
  whatsapp: {
    configured: false,
    number: '', // e.g. '447700900000' (digits only, with country code)
    displayNumber: '+44 7700 900000 (demonstration)',
  },

  social: [
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'YouTube', href: '#' },
  ],

  navigation: [
    { label: 'Home', to: '/' },
    { label: 'Collection', to: '/inventory' },
    { label: 'Our Story', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Contact', to: '/contact' },
  ],

  inquiryNote:
    'This is a demonstration website. Enquiries are not sent to a real dealership.',
} as const
