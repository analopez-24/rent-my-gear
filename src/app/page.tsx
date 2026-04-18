'use client'

import { useState } from 'react'
import { calculateRental, type Gear, type GearCategory } from '@/lib/insurance'

const GEAR_CATALOG: Gear[] = [
  { id: 'g1', name: 'Canon EOS R5', category: 'fotografia-video', pricePerDay: 350 },
  { id: 'g2', name: 'Sony A7 IV', category: 'fotografia-video', pricePerDay: 280 },
  { id: 'g3', name: 'DJI Ronin 4D', category: 'fotografia-video', pricePerDay: 420 },
  { id: 'g4', name: 'Tienda MSR Hubba', category: 'montana-camping', pricePerDay: 80 },
  { id: 'g5', name: 'Mochila Osprey 70L', category: 'montana-camping', pricePerDay: 45 },
  { id: 'g6', name: 'Kayak Perception', category: 'deportes-acuaticos', pricePerDay: 120 },
  { id: 'g7', name: 'SUP Starboard', category: 'deportes-acuaticos', pricePerDay: 90 },
]

const CATEGORY_LABELS: Record<GearCategory, string> = {
  'fotografia-video': 'Fotografía & Video',
  'montana-camping': 'Montaña & Camping',
  'deportes-acuaticos': 'Deportes Acuáticos',
}

export default function Page() {
  const [selectedId, setSelectedId] = useState<string>('')
  const [days, setDays] = useState<number>(1)
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  const selectedGear = GEAR_CATALOG.find(g => g.id === selectedId) ?? null
  const summary = selectedGear ? calculateRental(selectedGear, days) : null

  const filtered = categoryFilter === 'all'
    ? GEAR_CATALOG
    : GEAR_CATALOG.filter(g => g.category === categoryFilter)

  const s: React.CSSProperties = {}

  return (
    <main style={{ minHeight: '100vh', background: 'var(--dark)', padding: '2rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Header */}
        <header style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', color: 'var(--accent)' }}>Rent my Gear</h1>
          <p style={{ color: 'var(--muted)', marginTop: '0.3rem' }}>
            Smart Insurance: Fotografía 20% · Otros equipos 10%
          </p>
        </header>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          {['all', 'fotografia-video', 'montana-camping', 'deportes-acuaticos'].map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              data-testid={`filter-${cat}`}
              style={{
                padding: '0.4rem 1rem',
                borderRadius: '20px',
                border: `1px solid ${categoryFilter === cat ? 'var(--accent)' : 'var(--border)'}`,
                background: categoryFilter === cat ? 'var(--accent)' : 'transparent',
                color: categoryFilter === cat ? 'var(--dark)' : 'var(--muted)',
                cursor: 'pointer',
                fontFamily: 'Georgia, serif',
                fontSize: '0.82rem',
              }}
            >
              {cat === 'all' ? 'Todos' : CATEGORY_LABELS[cat as GearCategory]}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* Catalog */}
          <div>
            <h2 style={{ fontSize: '1rem', color: 'var(--muted)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Catálogo
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {filtered.map(gear => (
                <div
                  key={gear.id}
                  onClick={() => setSelectedId(gear.id)}
                  data-testid="gear-card"
                  style={{
                    padding: '1rem',
                    background: selectedId === gear.id ? 'rgba(245,158,11,0.1)' : 'var(--card)',
                    border: `1px solid ${selectedId === gear.id ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: '8px',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <p style={{ fontWeight: 'bold', color: '#e2e8f0' }}>{gear.name}</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.2rem' }}>
                        {CATEGORY_LABELS[gear.category]}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ color: 'var(--accent)', fontWeight: 'bold' }}>Q{gear.pricePerDay}/día</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                        Seguro: {gear.category === 'fotografia-video' ? '20%' : '10%'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div>
            <h2 style={{ fontSize: '1rem', color: 'var(--muted)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Resumen de renta
            </h2>

            <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
              {!selectedGear ? (
                <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '2rem 0' }}>
                  Selecciona un equipo del catálogo
                </p>
              ) : (
                <div data-testid="rental-summary">
                  <h3 style={{ color: '#e2e8f0', marginBottom: '1rem' }}>{selectedGear.name}</h3>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Días de renta</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
                      <button
                        onClick={() => setDays(d => Math.max(1, d - 1))}
                        data-testid="days-minus"
                        style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid var(--border)', background: 'transparent', color: '#e2e8f0', cursor: 'pointer', fontSize: '1.2rem' }}
                      >−</button>
                      <span data-testid="days-value" style={{ fontSize: '1.5rem', color: 'var(--accent)', minWidth: '2rem', textAlign: 'center' }}>{days}</span>
                      <button
                        onClick={() => setDays(d => d + 1)}
                        data-testid="days-plus"
                        style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid var(--border)', background: 'transparent', color: '#e2e8f0', cursor: 'pointer', fontSize: '1.2rem' }}
                      >+</button>
                    </div>
                  </div>

                  {summary && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
                        <span style={{ color: 'var(--muted)' }}>Precio base</span>
                        <span data-testid="base-price">Q{summary.basePrice.toFixed(2)}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
                        <span style={{ color: 'var(--muted)' }}>
                          Smart Insurance ({(summary.insuranceRate * 100).toFixed(0)}%)
                        </span>
                        <span data-testid="insurance-fee" style={{ color: '#f6ad55' }}>Q{summary.insuranceFee.toFixed(2)}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0' }}>
                        <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Total</span>
                        <span data-testid="total-price" style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--accent)' }}>
                          Q{summary.total.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mermaid Docs section */}
        <section style={{ marginTop: '3rem', padding: '1.5rem', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px' }}>
          <h2 style={{ color: 'var(--accent)', marginBottom: '1rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Documentación — Smart Insurance Flow
          </h2>
          <pre style={{ color: 'var(--muted)', fontSize: '0.8rem', lineHeight: '1.6', overflowX: 'auto' }}>
{`flowchart TD
    A[Seleccionar equipo] --> B{Categoría?}
    B -->|fotografia-video| C[Tasa: 20%]
    B -->|montana-camping| D[Tasa: 10%]
    B -->|deportes-acuaticos| D
    C --> E[base * 0.20 = seguro]
    D --> F[base * 0.10 = seguro]
    E --> G[Total = base + seguro]
    F --> G`}
          </pre>
        </section>
      </div>
    </main>
  )
}
