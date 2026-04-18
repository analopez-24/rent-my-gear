export type GearCategory = 'fotografia-video' | 'montana-camping' | 'deportes-acuaticos'

export interface Gear {
  id: string
  name: string
  category: GearCategory
  pricePerDay: number
}

export interface RentalSummary {
  gear: Gear
  days: number
  basePrice: number
  insuranceFee: number
  insuranceRate: number
  total: number
}

export function getInsuranceRate(category: GearCategory): number {
  if (category === 'fotografia-video') return 0.20
  return 0.10
}

export function calculateInsurance(pricePerDay: number, days: number, category: GearCategory): number {
  const base = pricePerDay * days
  const rate = getInsuranceRate(category)
  return parseFloat((base * rate).toFixed(2))
}

export function calculateRental(gear: Gear, days: number): RentalSummary {
  const basePrice = parseFloat((gear.pricePerDay * days).toFixed(2))
  const insuranceRate = getInsuranceRate(gear.category)
  const insuranceFee = parseFloat((basePrice * insuranceRate).toFixed(2))
  const total = parseFloat((basePrice + insuranceFee).toFixed(2))
  return { gear, days, basePrice, insuranceFee, insuranceRate, total }
}
