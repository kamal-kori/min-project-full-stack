import { useState } from 'react';
import { getImageUrl } from '../api.js';

const fields = [
  { name: 'carName', label: 'Car name', placeholder: 'e.g. Mustang GT' },
  { name: 'brand', label: 'Brand', placeholder: 'e.g. Ford' },
  { name: 'model', label: 'Model', placeholder: 'e.g. GT Fastback' },
  { name: 'year', label: 'Year', type: 'number', min: 1886 },
  { name: 'price', label: 'Price (USD)', type: 'number', min: 0 },
  { name: 'color', label: 'Color', placeholder: 'e.g. Midnight black' }
];

export default function CarForm({ initialCar = {}, onSubmit, submitLabel }) {
  const [values, setValues] = useState({
    carName: initialCar.carName || '',
    brand: initialCar.brand || '',
    model: initialCar.model || '',
    year: initialCar.year || '',
    price: initialCar.price || '',
    fuelType: initialCar.fuelType || 'Petrol',
    transmission: initialCar.transmission || 'Automatic',
    color: initialCar.color || '',
    description: initialCar.description || ''
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const updateValue = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => formData.append(key, value));
    if (image) formData.append('image', image);

    try {
      await onSubmit(formData);
    } catch (submitError) {
      setError(submitError.message);
      setSaving(false);
    }
  };

  return (
    <form className="car-form" onSubmit={handleSubmit}>
      {error && <div className="notice error-notice" role="alert">{error}</div>}
      <div className="form-grid">
        {fields.map((field) => (
          <label className="form-field" key={field.name}>
            <span>{field.label} <b>*</b></span>
            <input
              name={field.name}
              type={field.type || 'text'}
              min={field.min}
              placeholder={field.placeholder}
              value={values[field.name]}
              onChange={updateValue}
              required
            />
          </label>
        ))}
        <label className="form-field">
          <span>Fuel type <b>*</b></span>
          <select name="fuelType" value={values.fuelType} onChange={updateValue} required>
            {['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG', 'Other'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="form-field">
          <span>Transmission <b>*</b></span>
          <select name="transmission" value={values.transmission} onChange={updateValue} required>
            {['Manual', 'Automatic'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="form-field form-span">
          <span>Car image</span>
          <input
            type="file"
            accept="image/*"
            onChange={(event) => setImage(event.target.files?.[0] || null)}
          />
          {initialCar.image && !image && <small>Current image will be kept if no new image is selected.</small>}
          {image && <small>Selected: {image.name}</small>}
        </label>
        <label className="form-field form-span">
          <span>Description</span>
          <textarea
            name="description"
            rows="4"
            placeholder="What makes this car special?"
            value={values.description}
            onChange={updateValue}
          />
        </label>
      </div>
      {initialCar.image && (
        <img className="form-preview" src={getImageUrl(initialCar.image)} alt="Current car" />
      )}
      <div className="form-actions">
        <button className="button" disabled={saving} type="submit">
          {saving ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
