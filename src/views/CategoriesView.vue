<template>
  <section class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p class="text-sm font-semibold text-accent">Categorias</p>
        <h2 class="mt-1 text-3xl font-bold text-ink">Gestion de categorias</h2>
      </div>
      <button class="button-link focus-ring inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white" @click="openCreate">
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span>Nueva categoria</span>
      </button>
    </div>

    <LoadingSpinner v-if="categories.loading" />
    <StatusAlert type="success" :message="categories.success" />
    <StatusAlert type="error" :message="categories.error" />

    <div class="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
        <input
          id="category-search"
          v-model.trim="search"
          class="focus-ring w-full rounded-md border border-slate-300 px-3 py-2"
          placeholder="Nombre o descripcion"
          type="search"
        />
      <button class="button-link focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white">
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M21 21l-4.3-4.3M10.8 18a7.2 7.2 0 100-14.4 7.2 7.2 0 000 14.4z" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span>Buscar</span>
      </button>
    </div>

    <section class="overflow-hidden rounded-2xl bg-white" style="box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;">
      <table class="min-w-full divide-y divide-slate-200 text-center text-sm">
        <thead class="bg-accent text-xs font-semibold uppercase text-white">
          <tr>
            <th class="px-4 py-3">Nombre</th>
            <th class="px-4 py-3">Productos</th>
            <th class="px-4 py-3">Acciones</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-if="!filteredCategories.length">
            <td class="px-4 py-10 text-center text-slate-500" colspan="3">No hay categorias registradas.</td>
          </tr>
          <tr v-for="category in filteredCategories" :key="category.id">
            <td class="px-4 py-3">
              <strong class="block text-ink">{{ category.name }}</strong>
              <span class="text-slate-500">{{ category.description }}</span>
            </td>
            <td class="px-4 py-3">{{ category.products_count ?? 0 }}</td>
            <td class="px-4 py-3">
              <button class="mr-3 inline-flex items-center gap-1 px-3 py-1.5 font-semibold text-accent hover:bg-teal-50" @click="openEdit(category)">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 20h4L18.5 9.5a2.1 2.1 0 00-3-3L5 17v3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
                </svg>
                <span>Editar</span>
              </button>
              <button class="inline-flex items-center gap-1 px-3 py-1.5 font-semibold text-red-700 hover:bg-red-50" @click="remove(category)">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 7h12M10 11v6M14 11v6M9 7l1-3h4l1 3M8 7l1 13h6l1-13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span>Eliminar</span>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <Teleport to="body">
      <div v-if="drawerOpen" class="fixed inset-0 z-[8999] bg-slate-950/25 backdrop-blur-[1px]" @click="closeDrawer"></div>
      <aside
        :class="drawerOpen ? 'translate-x-0' : 'translate-x-full'"
        class="fixed inset-y-0 right-0 z-[9000] w-full max-w-md bg-white p-6 transition-transform duration-200"
        style="box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;"
      >
        <div class="mb-6 flex items-start justify-between gap-4">
          <div>
            <p class="text-sm font-semibold text-accent">Categoria</p>
            <h3 class="mt-1 text-2xl font-bold text-ink">{{ editing ? 'Editar categoria' : 'Nueva categoria' }}</h3>
          </div>
          <button class="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200" @click="closeDrawer">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
          </button>
        </div>

        <CategoryForm
          :initial-value="editing || {}"
          :loading="categories.loading"
          :server-errors="categories.validationErrors"
          :button-label="editing ? 'Actualizar categoria' : 'Crear categoria'"
          @submit="save"
        />
      </aside>
    </Teleport>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import CategoryForm from '../components/CategoryForm.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import StatusAlert from '../components/StatusAlert.vue'
import { useCategoryStore } from '../stores/categoryStore'

const categories = useCategoryStore()
const editing = ref(null)
const drawerOpen = ref(false)
const search = ref('')

const filteredCategories = computed(() => {
  const term = search.value.toLowerCase()

  if (!term) return categories.categories

  return categories.categories.filter((category) => {
    return `${category.name} ${category.description || ''}`.toLowerCase().includes(term)
  })
})

function openCreate() {
  editing.value = null
  drawerOpen.value = true
}

function openEdit(category) {
  editing.value = category
  drawerOpen.value = true
}

function closeDrawer() {
  drawerOpen.value = false
  editing.value = null
}

async function save(payload) {
  const ok = await categories.saveCategory(payload, editing.value?.id || null)
  if (ok) closeDrawer()
}

async function remove(category) {
  if (window.confirm(`Eliminar ${category.name}?`)) {
    await categories.deleteCategory(category.id)
  }
}

onMounted(() => categories.fetchCategories({ all: true }))
</script>
