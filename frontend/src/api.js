const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const API_ORIGIN = API_URL.replace(/\/api\/?$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);
  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.message || `Request failed (${response.status})`);
  }

  return result;
}

export function getCars(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });
  const query = params.toString();
  return request(`/cars${query ? `?${query}` : ''}`);
}

export function getCar(id) {
  return request(`/cars/${id}`);
}

export function createCar(formData) {
  return request('/cars', { method: 'POST', body: formData });
}

export function updateCar(id, formData) {
  return request(`/cars/${id}`, { method: 'PUT', body: formData });
}

export function deleteCar(id) {
  return request(`/cars/${id}`, { method: 'DELETE' });
}

export function getImageUrl(image) {
  if (!image) return '';
  if (/^https?:\/\//i.test(image)) return image;
  return `${API_ORIGIN}${image.startsWith('/') ? image : `/${image}`}`;
}
