<template>
  <TransitionGroup
    name="toast"
    tag="div"
    class="fixed right-0 top-5 z-[9998] flex w-full max-w-sm flex-col gap-3 pr-4"
  >
    <button
      v-for="item in notifications.items"
      :key="item.id"
      class="relative overflow-hidden rounded-2xl bg-white py-3 pl-5 pr-4 text-left shadow-lg"
      style="box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;"
      @click="notifications.dismiss(item.id)"
    >
      <span :class="config[item.type].bar" class="absolute inset-y-0 left-0 w-1.5"></span>
      <span class="flex items-start gap-3">
        <span :class="config[item.type].iconBg" class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true" v-html="config[item.type].icon"></svg>
        </span>
        <span>
          <span class="block text-xs font-semibold uppercase text-slate-500">{{ config[item.type].label }}</span>
          <span class="mt-0.5 block text-sm font-medium leading-5 text-slate-700">{{ item.message }}</span>
        </span>
      </span>
    </button>
  </TransitionGroup>
</template>

<script setup>
import { useNotificationStore } from '../stores/notificationStore'

const notifications = useNotificationStore()

const config = {
  success: {
    label: 'Exito',
    bar: 'bg-emerald-500',
    iconBg: 'bg-emerald-50 text-emerald-600',
    icon: '<path d="M5 12l4 4L19 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  error: {
    label: 'Error',
    bar: 'bg-red-500',
    iconBg: 'bg-red-50 text-red-600',
    icon: '<path d="M12 8v5M12 17h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M10.3 4.5h3.4L21 18H3L10.3 4.5z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
  },
  warning: {
    label: 'Aviso',
    bar: 'bg-amber-400',
    iconBg: 'bg-amber-50 text-amber-600',
    icon: '<path d="M12 8v5M12 17h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M10.3 4.5h3.4L21 18H3L10.3 4.5z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
  }
}
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.22s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(110%);
}
</style>
