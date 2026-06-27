import { defineStore } from 'pinia'
import { alertService } from '../services/alertService'
import { categoryService } from '../services/categoryService'
import { useNotificationStore } from './notificationStore'

export const useCategoryStore = defineStore('categories', {
  state: () => ({
    categories: [],
    loading: false,
    success: '',
    error: '',
    validationErrors: {}
  }),
  getters: {
    total: (state) => state.categories.length
  },
  actions: {
    resetStatus() {
      this.success = ''
      this.error = ''
      this.validationErrors = {}
    },
    async fetchCategories(params = {}) {
      this.loading = true
      this.resetStatus()
      try {
        const response = await categoryService.list(params)
        this.categories = response.data || response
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
    async saveCategory(payload, id = null) {
      this.loading = true
      this.resetStatus()
      try {
        const response = id
          ? await categoryService.update(id, payload)
          : await categoryService.create(payload)
        this.success = response.message
        alertService.success(response.message)
        await this.fetchCategories({ all: true })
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
    async deleteCategory(id) {
      this.loading = true
      this.resetStatus()
      try {
        const response = await categoryService.remove(id)
        this.success = response.message
        alertService.success(response.message)
        await this.fetchCategories({ all: true })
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
      } finally {
        this.loading = false
      }
    }
  }
})
