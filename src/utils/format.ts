export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }).format(value)

export const formatMileage = (miles: number) =>
  `${new Intl.NumberFormat('en-GB').format(miles)} mi`

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso))

export const availabilityLabel = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1)
