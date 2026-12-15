export type Availability = 'available' | 'reserved' | 'sold'
export type BodyType = 'SUV' | 'Coupe' | 'Sedan' | 'Convertible'
export type Transmission = 'Automatic' | 'Manual'
export type FuelType = 'Petrol' | 'Hybrid' | 'Electric'

export interface Vehicle {
  id: string
  slug: string
  manufacturer: string
  model: string
  trim: string
  year: number
  price: number
  mileage: number // miles
  engine: string
  power: string
  transmission: Transmission
  fuel: FuelType
  bodyType: BodyType
  exteriorColour: string
  interiorColour: string
  condition: string
  availability: Availability
  location: string
  dateAdded: string // ISO date
  featured: boolean
  badge?: string
  summary: string
  description: string[]
  features: string[]
  images: string[]
  imageAlt: string[]
}
