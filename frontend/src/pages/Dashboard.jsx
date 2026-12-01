import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CarCard from '../components/CarCard.jsx';
import { getCars } from '../api.js';

export default function Dashboard() {
  const [cars, setCars] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getCars().then(setCars).catch((requestError) => setError(requestError.message));
  }, []);

  const brands = new Set(cars.map((car) => car.brand)).size;
  const recentCars = cars.slice(0, 3);

  return (
    <main>
      <section className="hero">
        <div className="container hero-content">
          <p className="eyebrow">YOUR PRIVATE GARAGE</p>
          <h1>Every car has<br /><span>a story.</span></h1>
          <p className="hero-copy">Keep your collection in one place. Track the details, remember the drive.</p>
          <div className="hero-actions">
            <Link className="button" to="/cars">Explore collection <span>→</span></Link>
            <Link className="button button-outline" to="/cars/new">＋ Add a car</Link>
          </div>
          <div className="hero-stats">
            <div><strong>{cars.length.toString().padStart(2, '0')}</strong><span>Cars in garage</span></div>
            <div><strong>{brands.toString().padStart(2, '0')}</strong><span>Distinct brands</span></div>
            <div><strong>01</strong><span>One collection</span></div>
          </div>
        </div>
      </section>
      <section className="container section-block">
        <div className="section-heading">
          <div><p className="eyebrow">FRESHLY ADDED</p><h2>Latest additions</h2></div>
          <Link className="text-link" to="/cars">View all cars →</Link>
        </div>
        {error && <div className="notice error-notice">{error}</div>}
        {!error && recentCars.length === 0 && (
          <div className="empty-state"><h3>Your garage is waiting.</h3><p>Add your first car to start building your collection.</p><Link className="button" to="/cars/new">Add your first car</Link></div>
        )}
        <div className="car-grid">
          {recentCars.map((car) => <CarCard key={car._id} car={car} onDeleted={(id) => setCars((items) => items.filter((item) => item._id !== id))} />)}
        </div>
      </section>
    </main>
  );
}
