import http from './http'

export const productService = {
  async list(params = {}) {
    const { data } = await http.get('/products', { params })
    return data.data
  },
  async get(id) {
    const { data } = await http.get(`/products/${id}`)
    return data.data
  },
  async create(payload) {
    const { data } = await http.post('/products', payload)
    return data
  },
  async update(id, payload) {
    const { data } = await http.put(`/products/${id}`, payload)
    return data
  },
  async remove(id) {
    const { data } = await http.delete(`/products/${id}`)
    return data
  }
}
