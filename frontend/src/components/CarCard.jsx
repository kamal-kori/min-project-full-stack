import { Link } from 'react-router-dom';
import { deleteCar, getImageUrl } from '../api.js';

export default function CarCard({ car, onDeleted }) {
  const handleDelete = async () => {
    if (!window.confirm(`Delete ${car.carName}? This cannot be undone.`)) return;
    try {
      await deleteCar(car._id);
      onDeleted(car._id);
    } catch (error) {
      window.alert(error.message);
    }
  };

  return (
    <article className="car-card">
      <Link className="car-image-link" to={`/cars/${car._id}`} aria-label={`View ${car.carName}`}>
        {car.image ? (
          <img className="car-image" src={getImageUrl(car.image)} alt={`${car.brand} ${car.model}`} />
        ) : (
          <div className="image-placeholder"><span>NO IMAGE</span></div>
        )}
        <span className="year-tag">{car.year}</span>
      </Link>
      <div className="car-card-content">
        <div className="car-card-heading">
          <div>
            <p className="eyebrow">{car.brand}</p>
            <h3>{car.carName}</h3>
          </div>
          <span className="fuel-pill">{car.fuelType}</span>
        </div>
        <p className="car-subtitle">{car.model} <span>·</span> {car.transmission}</p>
        <div className="car-card-footer">
          <strong>${Number(car.price).toLocaleString()}</strong>
          <div className="card-actions">
            <Link className="text-link" to={`/cars/${car._id}`}>Details</Link>
            <Link className="icon-link" to={`/cars/${car._id}/edit`} aria-label={`Edit ${car.carName}`}>Edit</Link>
            <button className="icon-link danger-link" onClick={handleDelete} type="button">Delete</button>
          </div>
        </div>
      </div>
    </article>
  );
}
