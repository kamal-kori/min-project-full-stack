import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteCar, getCar, getImageUrl } from '../api.js';

export default function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getCar(id).then(setCar).catch((requestError) => setError(requestError.message));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Delete ${car.carName}? This cannot be undone.`)) return;
    try {
      await deleteCar(id);
      navigate('/cars');
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  if (error) return <main className="container page-container"><div className="notice error-notice">{error}</div><Link className="text-link" to="/cars">← Back to collection</Link></main>;
  if (!car) return <main className="container page-container"><p className="loading-state">Loading car…</p></main>;

  return (
    <main className="container page-container">
      <Link className="back-link" to="/cars">← Back to collection</Link>
      <section className="details-layout">
        <div className="details-image-wrap">
          {car.image ? <img src={getImageUrl(car.image)} alt={`${car.brand} ${car.model}`} /> : <div className="image-placeholder"><span>NO IMAGE</span></div>}
        </div>
        <div className="details-content">
          <p className="eyebrow">{car.brand} · {car.year}</p>
          <h1>{car.carName}</h1>
          <p className="details-model">{car.model}</p>
          <p className="details-price">${Number(car.price).toLocaleString()}</p>
          <div className="spec-grid">
            <div><span>Fuel type</span><strong>{car.fuelType}</strong></div>
            <div><span>Transmission</span><strong>{car.transmission}</strong></div>
            <div><span>Color</span><strong>{car.color}</strong></div>
            <div><span>Year</span><strong>{car.year}</strong></div>
          </div>
          <div className="description-block"><p className="eyebrow">ABOUT THIS CAR</p><p>{car.description || 'No description has been added yet.'}</p></div>
          <div className="detail-actions">
            <Link className="button" to={`/cars/${car._id}/edit`}>Edit details</Link>
            <button className="button button-outline" onClick={handleDelete} type="button">Delete car</button>
          </div>
        </div>
      </section>
    </main>
  );
}
