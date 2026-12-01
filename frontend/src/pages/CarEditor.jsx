import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import CarForm from '../components/CarForm.jsx';
import { createCar, getCar, updateCar } from '../api.js';

export default function CarEditor({ editing = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(editing);

  useEffect(() => {
    if (!editing) return;
    getCar(id)
      .then(setCar)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [editing, id]);

  const handleSubmit = async (formData) => {
    const savedCar = editing ? await updateCar(id, formData) : await createCar(formData);
    navigate(`/cars/${savedCar._id}`);
  };

  if (loading) return <main className="container page-container"><p className="loading-state">Loading car…</p></main>;

  return (
    <main className="container page-container narrow-page">
      <Link className="back-link" to={editing && id ? `/cars/${id}` : '/cars'}>← Back</Link>
      <div className="page-heading compact-heading">
        <div><p className="eyebrow">{editing ? 'UPDATE YOUR GARAGE' : 'GROW YOUR GARAGE'}</p><h1>{editing ? 'Edit car' : 'Add a car'}</h1></div>
      </div>
      {error ? <div className="notice error-notice">{error}</div> : (
        !editing || car ? <CarForm initialCar={car || {}} onSubmit={handleSubmit} submitLabel={editing ? 'Save changes' : 'Add to collection'} /> : null
      )}
    </main>
  );
}
