import http from './http'

export const categoryService = {
  async list(params = {}) {
    const { data } = await http.get('/categories', { params })
    return data.data
  },
  async get(id) {
    const { data } = await http.get(`/categories/${id}`)
    return data.data
  },
  async create(payload) {
    const { data } = await http.post('/categories', payload)
    return data
  },
  async update(id, payload) {
    const { data } = await http.put(`/categories/${id}`, payload)
    return data
  },
  async remove(id) {
    const { data } = await http.delete(`/categories/${id}`)
    return data
  }
}
