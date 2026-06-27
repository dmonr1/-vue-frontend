import { defineStore } from 'pinia'
import { alertService } from '../services/alertService'
import { productService } from '../services/productService'
import { useNotificationStore } from './notificationStore'

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [],
    meta: null,
    loading: false,
    success: '',
    error: '',
    validationErrors: {}
  }),
  getters: {
    total: (state) => state.meta?.total || state.products.length,
    inventoryValue: (state) => state.products.reduce((sum, product) => {
      return sum + Number(product.price || 0) * Number(product.stock || 0)
    }, 0),
    lowStock: (state) => state.products.filter((product) => Number(product.stock) <= 10)
  },
  actions: {
    resetStatus() {
      this.success = ''
      this.error = ''
      this.validationErrors = {}
    },
    async fetchProducts(params = {}) {
      this.loading = true
      this.resetStatus()
      try {
        const response = await productService.list(params)
        this.products = response.data || response
        this.meta = response.meta || null
      } catch (error) {
        if (!error.silent) {
          this.error = error.message
          if (error.network) {
            useNotificationStore().error(error.message)
          } else {
            alertService.error(error.message)
          }
        }
      } finally {
        this.loading = false
      }
    },
    async saveProduct(payload, id = null) {
      this.loading = true
      this.resetStatus()
      try {
        const response = id
          ? await productService.update(id, payload)
          : await productService.create(payload)
        this.success = response.message
        alertService.success(response.message)
        await this.fetchProducts()
        return true
      } catch (error) {
        this.error = error.message
        this.validationErrors = error.errors || {}
        if (!error.silent) {
          if (error.network) {
            useNotificationStore().error(error.message)
          } else {
            alertService.error(error.message)
          }
        }
        return false
      } finally {
        this.loading = false
      }
    },
    async deleteProduct(id) {
      this.loading = true
      this.resetStatus()
      try {
        const response = await productService.remove(id)
        this.success = response.message
        alertService.success(response.message)
        await this.fetchProducts()
      } catch (error) {
        if (!error.silent) {
          this.error = error.message
          if (error.network) {
            useNotificationStore().error(error.message)
          } else {
            alertService.error(error.message)
          }
        }
      } finally {
        this.loading = false
      }
    }
  }
})
