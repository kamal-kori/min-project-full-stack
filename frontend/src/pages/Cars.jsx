import { useEffect, useState } from 'react';
import CarCard from '../components/CarCard.jsx';
import { getCars } from '../api.js';

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [brands, setBrands] = useState([]);
  const [filters, setFilters] = useState({ search: '', brand: '', fuelType: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCars().then((items) => setBrands([...new Set(items.map((car) => car.brand))].sort()))
      .catch((requestError) => setError(requestError.message));
  }, []);

  useEffect(() => {
    setLoading(true);
    getCars(filters)
      .then((items) => { setCars(items); setError(''); })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [filters]);

  const updateFilter = (event) => {
    setFilters((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  return (
    <main className="container page-container">
      <div className="page-heading">
        <div><p className="eyebrow">THE GARAGE</p><h1>Your collection</h1><p className="muted">Every detail, all in one place.</p></div>
        <span className="count-badge">{cars.length} {cars.length === 1 ? 'CAR' : 'CARS'}</span>
      </div>
      <section className="filter-bar" aria-label="Search and filter cars">
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input name="search" value={filters.search} onChange={updateFilter} placeholder="Search name, brand or model" />
        </label>
        <select name="brand" value={filters.brand} onChange={updateFilter} aria-label="Filter by brand">
          <option value="">All brands</option>
          {brands.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
        </select>
        <select name="fuelType" value={filters.fuelType} onChange={updateFilter} aria-label="Filter by fuel">
          <option value="">All fuel types</option>
          {['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG', 'Other'].map((fuel) => <option key={fuel}>{fuel}</option>)}
        </select>
      </section>
      {error && <div className="notice error-notice">{error}</div>}
      {loading ? <p className="loading-state">Loading your collection…</p> : (
        <>
          {!error && cars.length === 0 && <div className="empty-state"><h3>No cars found.</h3><p>Try changing your search or filters, or add a new car.</p></div>}
          <div className="car-grid">
            {cars.map((car) => <CarCard key={car._id} car={car} onDeleted={(id) => setCars((items) => items.filter((item) => item._id !== id))} />)}
          </div>
        </>
      )}
    </main>
  );
}
