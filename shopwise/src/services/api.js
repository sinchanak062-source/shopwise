// All network calls live here so components and slices stay clean.
const BASE_URL = 'https://dummyjson.com';

async function request(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error(`Request failed (${res.status}). Please try again.`);
  return res.json();
}

export async function getProducts() {
  const data = await request('/products?limit=100');
  return data.products;
}

export function getProductById(id) {
  return request(`/products/${id}`);
}
