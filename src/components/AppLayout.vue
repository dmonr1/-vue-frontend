<template>
  <div class="min-h-screen">
    <aside
      :class="sidebarOpen ? 'w-64 px-5' : 'w-20 px-3'"
      class="fixed bg-accent inset-y-0 left-0 z-40 border-r border-slate-200 py-6 transition-all duration-200"
    >
      <button
        :class="sidebarOpen ? 'right-4' : 'left-1/2 -translate-x-1/2'"
        class="focus-ring absolute top-5 z-50 rounded-full border border-slate-200 bg-white p-2 shadow-md hover:bg-slate-100"
        type="button"
        :aria-label="sidebarOpen ? 'Colapsar menu lateral' : 'Expandir menu lateral'"
        @click="sidebarOpen = !sidebarOpen"
      >
        <svg
          :class="sidebarOpen ? 'rotate-0' : 'rotate-180'"
          class="h-5 w-5 text-slate-700 transition-transform duration-200"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M15 18l-6-6 6-6"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <div :class="sidebarOpen ? 'items-start justify-start pr-10' : 'items-center justify-center pt-10'" class="mb-8 flex gap-3">
        <h1 v-if="sidebarOpen" class="mt-1 text-xl font-bold text-white">Menu</h1>
      </div>
      <nav class="space-y-1">
        <RouterLink
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          :title="sidebarOpen ? '' : item.label"
          :class="sidebarOpen ? 'justify-start px-3' : 'justify-center px-0'"
          class="group relative flex h-11 items-center gap-3 rounded-2xl py-2 text-sm font-medium text-white/95 hover:bg-white/15 hover:text-white"
          active-class="bg-white/15 text-white"
          @click="closeOnMobile"
        >
          <svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true" v-html="item.icon"></svg>
          <span v-if="sidebarOpen">{{ item.label }}</span>
          <span
            v-else
            class="pointer-events-none absolute left-full top-1/2 z-50 ml-3 hidden -translate-y-1/2 whitespace-nowrap rounded-md bg-slate-900 px-3 py-2 text-xs font-semibold text-white shadow-lg group-hover:block"
          >
            {{ item.label }}
          </span>
        </RouterLink>
      </nav>
    </aside>

    <div :class="sidebarOpen ? 'pl-64' : 'pl-20'" class="h-screen overflow-hidden bg-slate-100 transition-all duration-200">
      <main class="h-full w-full p-4 sm:p-6">
        <section class="relative h-full w-full overflow-auto rounded-2xl bg-white/90 p-5 sm:p-6" style="box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;">
          <slot />
        </section>
      </main>
    </div>
    <ToastStack />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ToastStack from './ToastStack.vue'

const sidebarOpen = ref(window.innerWidth >= 768)

const icons = {
  panel: '<path d="M4 13h7V4H4v9zM13 20h7V4h-7v16zM4 20h7v-5H4v5z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  products: '<path d="M6 7h12l1 13H5L6 7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 7a3 3 0 016 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  categories: '<path d="M4 5h7v7H4V5zM13 5h7v7h-7V5zM4 14h7v5H4v-5zM13 14h7v5h-7v-5z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
}

const items = [
  { to: '/', label: 'Panel', icon: icons.panel },
  { to: '/products', label: 'Productos', icon: icons.products },
  { to: '/categories', label: 'Categorias', icon: icons.categories }
]

function closeOnMobile() {
  if (window.innerWidth < 768) {
    sidebarOpen.value = false
  }
}
</script>
