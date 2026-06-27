import { defineStore } from 'pinia'

export const useNotificationStore = defineStore('notifications', {
  state: () => ({
    items: []
  }),
  actions: {
    push(type, message) {
      const id = crypto.randomUUID()
      this.items.push({ id, type, message })
      window.setTimeout(() => this.dismiss(id), 4200)
    },
    success(message) {
      this.push('success', message)
    },
    error(message) {
      this.push('error', message)
    },
    warning(message) {
      this.push('warning', message)
    },
    dismiss(id) {
      this.items = this.items.filter((item) => item.id !== id)
    }
  }
})
