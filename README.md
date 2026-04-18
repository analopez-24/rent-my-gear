# Rent my Gear

Smart Insurance implementation — AI Native Dev Course · Challenge Lab

## Smart Insurance Rules

| Categoría | Tasa de seguro |
|-----------|---------------|
| Fotografía & Video | 20% |
| Montaña & Camping | 10% |
| Deportes Acuáticos | 10% |

## Diagrams

### Smart Insurance Flow

```mermaid
flowchart TD
    A[Seleccionar equipo] --> B{Categoría?}
    B -->|fotografia-video| C[Tasa: 20%]
    B -->|montana-camping| D[Tasa: 10%]
    B -->|deportes-acuaticos| D
    C --> E[base × 0.20 = seguro]
    D --> F[base × 0.10 = seguro]
    E --> G[Total = base + seguro]
    F --> G
```

### State Machine — Rental Flow

```mermaid
stateDiagram-v2
    [*] --> Browsing
    Browsing --> Selected: click gear
    Selected --> Selected: change days
    Selected --> Browsing: click other gear
    Selected --> Confirmed: confirm rental
    Confirmed --> [*]
```

### Insurance Class Diagram

```mermaid
classDiagram
    class Gear {
        +String id
        +String name
        +GearCategory category
        +Number pricePerDay
    }
    class RentalSummary {
        +Gear gear
        +Number days
        +Number basePrice
        +Number insuranceFee
        +Number insuranceRate
        +Number total
    }
    class InsuranceService {
        +getInsuranceRate(category) Number
        +calculateInsurance(price, days, category) Number
        +calculateRental(gear, days) RentalSummary
    }
    InsuranceService --> Gear
    InsuranceService --> RentalSummary
```

## Test Coverage

| Módulo | Tests | Cobertura |
|--------|-------|-----------|
| insurance.ts (unit) | 11 | 100% |
| page.tsx (integration) | 13 | 100% |

## Setup

```bash
npm install
npm run dev       # http://localhost:3000
npm test          # run tests
npm run test:coverage  # with coverage report
```
