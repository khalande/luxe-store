const BASE = '/api'

function getToken() { return localStorage.getItem('luxe_token') }

async function req(path, options = {}) {
  const token = getToken()
  const res = await fetch(BASE + path, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Request failed')
  return data
}

export const api = {
  // Auth
  register: (body) => req('/auth/register', { method: 'POST', body }),
  login: (body) => req('/auth/login', { method: 'POST', body }),
  getMe: () => req('/auth/me'),
  updateMe: (body) => req('/auth/me', { method: 'PATCH', body }),

  // Products
  getProducts: (params = {}) => {
    const q = new URLSearchParams(Object.fromEntries(Object.entries(params).filter(([,v]) => v != null && v !== ''))).toString()
    return req('/products' + (q ? '?' + q : ''))
  },
  getProduct: (slug) => req(`/products/${slug}`),
  createProduct: (body) => req('/products', { method: 'POST', body }),
  updateProduct: (id, body) => req(`/products/${id}`, { method: 'PATCH', body }),
  deleteProduct: (id) => req(`/products/${id}`, { method: 'DELETE' }),

  // Reviews
  createReview: (body) => req('/reviews', { method: 'POST', body }),

  // Wishlist
  getWishlist: () => req('/wishlist'),
  getWishlistIds: () => req('/wishlist/ids'),
  toggleWishlist: (product_id) => req('/wishlist/toggle', { method: 'POST', body: { product_id } }),

  // Coupons
  validateCoupon: (code, cart_total) => req('/coupons/validate', { method: 'POST', body: { code, cart_total } }),

  // Orders
  createOrder: (body) => req('/orders', { method: 'POST', body }),
  getOrders: () => req('/orders'),
  getOrder: (id) => req(`/orders/${id}`),

  // Admin
  getAdminStats: () => req('/admin/stats'),
  getAdminOrders: () => req('/admin/orders'),
  updateOrderStatus: (id, status) => req(`/admin/orders/${id}`, { method: 'PATCH', body: { status } }),
  getAdminCustomers: () => req('/admin/customers'),
}
