import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { getInsuranceRate, calculateInsurance, calculateRental } from '../lib/insurance'
import Page from '../app/page'

// ── Unit tests: insurance.ts ──────────────────────────────────────────────────

describe('getInsuranceRate', () => {
  it('returns 20% for fotografia-video', () => {
    expect(getInsuranceRate('fotografia-video')).toBe(0.20)
  })

  it('returns 10% for montana-camping', () => {
    expect(getInsuranceRate('montana-camping')).toBe(0.10)
  })

  it('returns 10% for deportes-acuaticos', () => {
    expect(getInsuranceRate('deportes-acuaticos')).toBe(0.10)
  })
})

describe('calculateInsurance', () => {
  it('calculates 20% for photography gear', () => {
    expect(calculateInsurance(100, 1, 'fotografia-video')).toBe(20)
  })

  it('calculates 10% for camping gear', () => {
    expect(calculateInsurance(100, 1, 'montana-camping')).toBe(10)
  })

  it('calculates correctly for multiple days', () => {
    expect(calculateInsurance(100, 5, 'fotografia-video')).toBe(100)
  })

  it('rounds to 2 decimal places', () => {
    expect(calculateInsurance(33.33, 1, 'montana-camping')).toBe(3.33)
  })
})

describe('calculateRental', () => {
  const photoGear = { id: 'p1', name: 'Canon', category: 'fotografia-video' as const, pricePerDay: 200 }
  const campGear = { id: 'c1', name: 'Tienda', category: 'montana-camping' as const, pricePerDay: 100 }

  it('calculates total correctly for photography (20%)', () => {
    const result = calculateRental(photoGear, 1)
    expect(result.basePrice).toBe(200)
    expect(result.insuranceFee).toBe(40)
    expect(result.total).toBe(240)
    expect(result.insuranceRate).toBe(0.20)
  })

  it('calculates total correctly for camping (10%)', () => {
    const result = calculateRental(campGear, 3)
    expect(result.basePrice).toBe(300)
    expect(result.insuranceFee).toBe(30)
    expect(result.total).toBe(330)
    expect(result.insuranceRate).toBe(0.10)
  })

  it('includes gear and days in result', () => {
    const result = calculateRental(photoGear, 2)
    expect(result.gear).toEqual(photoGear)
    expect(result.days).toBe(2)
  })
})

// ── Integration tests: Page component ────────────────────────────────────────

describe('Page component', () => {
  it('renders the app title', () => {
    render(<Page />)
    expect(screen.getByText(/Rent my Gear/i)).toBeDefined()
  })

  it('renders gear cards', () => {
    render(<Page />)
    const cards = screen.getAllByTestId('gear-card')
    expect(cards.length).toBeGreaterThan(0)
  })

  it('shows empty state when no gear is selected', () => {
    render(<Page />)
    expect(screen.getByText(/Selecciona un equipo/i)).toBeDefined()
  })

  it('shows rental summary after selecting gear', () => {
    render(<Page />)
    const cards = screen.getAllByTestId('gear-card')
    fireEvent.click(cards[0])
    expect(screen.getByTestId('rental-summary')).toBeDefined()
  })

  it('shows 20% insurance for photography gear', () => {
    render(<Page />)
    const cards = screen.getAllByTestId('gear-card')
    fireEvent.click(cards[0]) // Canon EOS R5 - fotografia-video
    expect(screen.getByText(/20%/)).toBeDefined()
  })

  it('increases days with + button', () => {
    render(<Page />)
    fireEvent.click(screen.getAllByTestId('gear-card')[0])
    fireEvent.click(screen.getByTestId('days-plus'))
    expect(screen.getByTestId('days-value').textContent).toBe('2')
  })

  it('decreases days with - button', () => {
    render(<Page />)
    fireEvent.click(screen.getAllByTestId('gear-card')[0])
    fireEvent.click(screen.getByTestId('days-plus'))
    fireEvent.click(screen.getByTestId('days-minus'))
    expect(screen.getByTestId('days-value').textContent).toBe('1')
  })

  it('does not go below 1 day', () => {
    render(<Page />)
    fireEvent.click(screen.getAllByTestId('gear-card')[0])
    fireEvent.click(screen.getByTestId('days-minus'))
    expect(screen.getByTestId('days-value').textContent).toBe('1')
  })

  it('filters by category', () => {
    render(<Page />)
    fireEvent.click(screen.getByTestId('filter-fotografia-video'))
    const cards = screen.getAllByTestId('gear-card')
    expect(cards.length).toBe(3) // 3 photography items
  })

  it('shows all items with Todos filter', () => {
    render(<Page />)
    fireEvent.click(screen.getByTestId('filter-all'))
    const cards = screen.getAllByTestId('gear-card')
    expect(cards.length).toBe(7)
  })

  it('updates price when days change', () => {
    render(<Page />)
    fireEvent.click(screen.getAllByTestId('gear-card')[0]) // Q350/day
    const basePrice1 = screen.getByTestId('base-price').textContent
    fireEvent.click(screen.getByTestId('days-plus'))
    const basePrice2 = screen.getByTestId('base-price').textContent
    expect(basePrice1).not.toBe(basePrice2)
  })

  it('shows insurance fee in summary', () => {
    render(<Page />)
    fireEvent.click(screen.getAllByTestId('gear-card')[0])
    expect(screen.getByTestId('insurance-fee')).toBeDefined()
  })

  it('shows total price in summary', () => {
    render(<Page />)
    fireEvent.click(screen.getAllByTestId('gear-card')[0])
    expect(screen.getByTestId('total-price')).toBeDefined()
  })
})
