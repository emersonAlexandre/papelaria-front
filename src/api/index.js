import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
})

// ── Customers ──────────────────────────────────────────────
export const customersApi = {
  list:   (params) => api.get('/customers/', { params }),
  get:    (id)     => api.get(`/customers/${id}/`),
  create: (data)   => api.post('/customers/', data),
  update: (id, data) => api.put(`/customers/${id}/`, data),
  delete: (id)     => api.delete(`/customers/${id}/`),
}

// ── Salespersons ───────────────────────────────────────────
export const salespersonsApi = {
  list:   (params) => api.get('/salespersons/', { params }),
  get:    (id)     => api.get(`/salespersons/${id}/`),
  create: (data)   => api.post('/salespersons/', data),
  update: (id, data) => api.put(`/salespersons/${id}/`, data),
  delete: (id)     => api.delete(`/salespersons/${id}/`),
}

// ── Products ───────────────────────────────────────────────
export const productsApi = {
  list:   (params) => api.get('/products/', { params }),
  get:    (id)     => api.get(`/products/${id}/`),
  create: (data)   => api.post('/products/', data),
  update: (id, data) => api.put(`/products/${id}/`, data),
  delete: (id)     => api.delete(`/products/${id}/`),
}

// ── Sales ──────────────────────────────────────────────────
export const salesApi = {
  list:   (params) => api.get('/sales/', { params }),
  get:    (id)     => api.get(`/sales/${id}/`),
  create: (data)   => api.post('/sales/', data),
  update: (id, data) => api.put(`/sales/${id}/`, data),
  delete: (id)     => api.delete(`/sales/${id}/`),
}

// ── Commissions ────────────────────────────────────────────
export const commissionsApi = {
  report: (params) => api.get('/commissions/report/', { params }),
}

export default api
