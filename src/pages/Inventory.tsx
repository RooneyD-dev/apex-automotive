import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { vehicles, manufacturers } from '../data/vehicles'
import type { Vehicle } from '../data/types'
import { VehicleCard } from '../components/vehicle/VehicleCard'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import './inventory.css'

type Sort = 'recent' | 'price-asc' | 'price-desc' | 'year-desc'

const priceBands = [
  { value: '', label: 'Any price' },
  { value: '0-100000', label: 'Under £100,000' },
  { value: '100000-150000', label: '£100,000 — £150,000' },
  { value: '150000-200000', label: '£150,000 — £200,000' },
  { value: '200000-9999999', label: 'Over £200,000' },
]

export default function Inventory() {
  useDocumentMeta({
    title: 'The Collection — APEX AUTOMOTIVE',
    description: 'Browse the APEX AUTOMOTIVE collection. Filter by manufacturer, price, year, mileage and more.',
  })

  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const get = (key: string) => params.get(key) ?? ''
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const make = get('make')
  const modelOptions = useMemo(
    () => Array.from(new Set(vehicles.filter((v) => !make || v.manufacturer === make).map((v) => v.model))).sort(),
    [make],
  )

  const results = useMemo(() => {
    const q = get('q').toLowerCase().trim()
    const model = get('model')
    const [pMin, pMax] = get('price').split('-').map(Number)
    const [yMin, yMax] = get('year').split('-').map(Number)
    const maxMileage = Number(get('mileage')) || Infinity
    const body = get('body')
    const transmission = get('transmission')
    const fuel = get('fuel')
    const availability = get('availability')
    const sort = (get('sort') || 'recent') as Sort

    const list = vehicles.filter((v: Vehicle) => {
      if (q && !`${v.manufacturer} ${v.model} ${v.trim} ${v.engine} ${v.bodyType}`.toLowerCase().includes(q)) return false
      if (make && v.manufacturer !== make) return false
      if (model && v.model !== model) return false
      if (get('price') && (v.price < pMin || v.price > pMax)) return false
      if (get('year') && (v.year < yMin || v.year > yMax)) return false
      if (v.mileage > maxMileage) return false
      if (body && v.bodyType !== body) return false
      if (transmission && v.transmission !== transmission) return false
      if (fuel && v.fuel !== fuel) return false
      if (availability && v.availability !== availability) return false
      return true
    })

    return list.sort((a, b) => {
      switch (sort) {
        case 'price-asc': return a.price - b.price
        case 'price-desc': return b.price - a.price
        case 'year-desc': return b.year - a.year
        default: return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
      }
    })
    // params intentionally drives all filtering
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  const activeCount = Array.from(params.values()).filter(Boolean).length

  return (
    <div className="inventory">
      <header className="inventory__hero">
        <div className="container">
          <p className="eyebrow">The collection</p>
          <h1 className="inventory__title display">Find your <span className="serif">exceptional.</span></h1>
          <p className="lede inventory__lede">
            Explore the collection. Refine by manufacturer, price, year and more — every listing below is
            illustrative demonstration data.
          </p>
        </div>
      </header>

      <div className="container inventory__body">
        <aside className={`inventory__filters${filtersOpen ? ' is-open' : ''}`} aria-label="Filter vehicles">
          <div className="inventory__filters-head">
            <h2>Filters {activeCount > 0 && <span>{activeCount}</span>}</h2>
            <button className="inventory__clear" onClick={() => setParams({}, { replace: true })} disabled={activeCount === 0}>
              Reset all
            </button>
            <button className="inventory__close" onClick={() => setFiltersOpen(false)} aria-label="Close filters">✕</button>
          </div>

          <div className="inventory__search">
            <label htmlFor="search">Search</label>
            <input
              id="search"
              type="search"
              value={get('q')}
              onChange={(e) => set('q', e.target.value)}
              placeholder="Model, make, engine…"
            />
          </div>

          <FilterSelect label="Manufacturer" value={make} onChange={(v) => { set('make', v); set('model', '') }}>
            <option value="">All manufacturers</option>
            {manufacturers.map((m) => <option key={m} value={m}>{m}</option>)}
          </FilterSelect>

          <FilterSelect label="Model" value={get('model')} onChange={(v) => set('model', v)} disabled={modelOptions.length === 0}>
            <option value="">All models</option>
            {modelOptions.map((m) => <option key={m} value={m}>{m}</option>)}
          </FilterSelect>

          <FilterSelect label="Price" value={get('price')} onChange={(v) => set('price', v)}>
            {priceBands.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
          </FilterSelect>

          <FilterSelect label="Year" value={get('year')} onChange={(v) => set('year', v)}>
            <option value="">Any year</option>
            <option value="2024-2026">2024 or newer</option>
            <option value="2023-2023">2023</option>
            <option value="2020-2022">2020 — 2022</option>
          </FilterSelect>

          <FilterSelect label="Mileage" value={get('mileage')} onChange={(v) => set('mileage', v)}>
            <option value="">Any mileage</option>
            <option value="5000">Under 5,000 mi</option>
            <option value="10000">Under 10,000 mi</option>
            <option value="20000">Under 20,000 mi</option>
          </FilterSelect>

          <FilterSelect label="Body type" value={get('body')} onChange={(v) => set('body', v)}>
            <option value="">All body types</option>
            {['SUV', 'Coupe', 'Sedan', 'Convertible'].map((b) => <option key={b} value={b}>{b}</option>)}
          </FilterSelect>

          <FilterSelect label="Transmission" value={get('transmission')} onChange={(v) => set('transmission', v)}>
            <option value="">Any transmission</option>
            <option value="Automatic">Automatic</option>
            <option value="Manual">Manual</option>
          </FilterSelect>

          <FilterSelect label="Fuel" value={get('fuel')} onChange={(v) => set('fuel', v)}>
            <option value="">Any fuel type</option>
            <option value="Petrol">Petrol</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Electric">Electric</option>
          </FilterSelect>

          <FilterSelect label="Availability" value={get('availability')} onChange={(v) => set('availability', v)}>
            <option value="">All availability</option>
            <option value="available">Available</option>
            <option value="reserved">Reserved</option>
            <option value="sold">Sold</option>
          </FilterSelect>
        </aside>

        <main className="inventory__results">
          <div className="inventory__toolbar">
            <button className="inventory__filter-toggle" onClick={() => setFiltersOpen(true)}>
              Filters {activeCount > 0 && `(${activeCount})`}
            </button>
            <span className="inventory__count">{results.length} {results.length === 1 ? 'vehicle' : 'vehicles'}</span>
            <label className="inventory__sort">
              <span>Sort</span>
              <select value={get('sort') || 'recent'} onChange={(e) => set('sort', e.target.value)}>
                <option value="recent">Recently added</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="year-desc">Newest model year</option>
              </select>
            </label>
          </div>

          {results.length > 0 ? (
            <div className="inventory__grid">
              {results.map((v, i) => <VehicleCard key={v.id} vehicle={v} index={i} />)}
            </div>
          ) : (
            <div className="inventory__empty" role="status">
              <span className="inventory__empty-mark">—</span>
              <h2>No vehicles match these filters.</h2>
              <p>Try widening your search — or reset the filters to see the full collection.</p>
              <button className="inventory__reset" onClick={() => setParams({}, { replace: true })}>Reset filters</button>
            </div>
          )}

          <div className="inventory__note">
            All prices, mileage and availability are illustrative demonstration data and do not represent real vehicles.
          </div>
        </main>
      </div>
    </div>
  )
}

function FilterSelect({
  label, value, onChange, children, disabled,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  children: ReactNode
  disabled?: boolean
}) {
  return (
    <div className="inventory__filter-field">
      <label>{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} disabled={disabled}>
        {children}
      </select>
    </div>
  )
}
