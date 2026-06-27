<template>
  <section class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p class="text-sm font-semibold text-accent">Productos</p>
        <h2 class="mt-1 text-3xl font-bold text-ink">Listado de productos</h2>
      </div>
      <button class="button-link focus-ring inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white" @click="openCreate">
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span>Nuevo producto</span>
      </button>
    </div>

    <div class="flex w-full flex-col gap-3 lg:flex-row lg:items-end">
      <label class="block lg:w-72">
        <span class="text-sm font-medium text-slate-700">Filtrar por categoria</span>
        <select v-model="categoryId" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2" @change="load">
          <option value="">Todas</option>
          <option v-for="category in categories.categories" :key="category.id" :value="category.id">{{ category.name }}</option>
        </select>
      </label>
      <div class="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <input
          v-model.trim="search"
          class="focus-ring w-full rounded-md border border-slate-300 px-3 py-2"
          placeholder="Buscar producto por nombre o descripcion"
          type="search"
        />
        <button class="button-link focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white">
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M21 21l-4.3-4.3M10.8 18a7.2 7.2 0 100-14.4 7.2 7.2 0 000 14.4z" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
          <span>Buscar</span>
        </button>
      </div>
    </div>

    <LoadingSpinner v-if="products.loading" />
    <StatusAlert type="success" :message="products.success" />
    <StatusAlert type="error" :message="products.error" />

    <div class="overflow-hidden rounded-2xl bg-white" style="box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;">
      <table class="min-w-full divide-y divide-slate-200 text-center text-sm">
        <thead class="bg-accent text-xs font-semibold uppercase text-white">
          <tr>
            <th class="px-4 py-3">Producto</th>
            <th class="px-4 py-3">Categoria</th>
            <th class="px-4 py-3">Precio</th>
            <th class="px-4 py-3">Stock</th>
            <th class="px-4 py-3">Acciones</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-if="!filteredProducts.length">
            <td class="px-4 py-10 text-center text-slate-500" colspan="5">No hay productos registrados.</td>
          </tr>
          <tr v-for="product in filteredProducts" :key="product.id">
            <td class="px-4 py-3">
              <strong class="block text-ink">{{ product.name }}</strong>
              <span class="text-slate-500">{{ product.description }}</span>
            </td>
            <td class="px-4 py-3">{{ product.category?.name || '-' }}</td>
            <td class="px-4 py-3">S/ {{ Number(product.price).toFixed(2) }}</td>
            <td class="px-4 py-3">{{ product.stock }}</td>
            <td class="px-4 py-3">
              <RouterLink :to="`/products/${product.id}/edit`" class="button-link mr-3 inline-flex items-center gap-1 px-3 py-1.5 font-semibold text-accent hover:bg-teal-50">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 20h4L18.5 9.5a2.1 2.1 0 00-3-3L5 17v3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
                </svg>
                <span>Editar</span>
              </RouterLink>
              <button class="inline-flex items-center gap-1 px-3 py-1.5 font-semibold text-red-700 hover:bg-red-50" @click="remove(product)">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 7h12M10 11v6M14 11v6M9 7l1-3h4l1 3M8 7l1 13h6l1-13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span>Eliminar</span>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Teleport to="body">
      <div v-if="drawerOpen" class="fixed inset-0 z-[8999] bg-slate-950/25 backdrop-blur-[1px]" @click="closeDrawer"></div>
      <aside
        :class="drawerOpen ? 'translate-x-0' : 'translate-x-full'"
        class="fixed inset-y-0 right-0 z-[9000] w-full max-w-xl bg-white p-6 transition-transform duration-200"
        style="box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;"
      >
        <div class="mb-6 flex items-start justify-between gap-4">
          <div>
            <p class="text-sm font-semibold text-accent">Producto</p>
            <h3 class="mt-1 text-2xl font-bold text-ink">Nuevo producto</h3>
          </div>
          <button class="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200" @click="closeDrawer">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
          </button>
        </div>

        <ProductForm
          :categories="categories.categories"
          :loading="products.loading"
          :server-errors="products.validationErrors"
          @submit="saveProduct"
          @cancel="closeDrawer"
        />
      </aside>
    </Teleport>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import ProductForm from '../components/ProductForm.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import StatusAlert from '../components/StatusAlert.vue'
import { useCategoryStore } from '../stores/categoryStore'
import { useProductStore } from '../stores/productStore'

const products = useProductStore()
const categories = useCategoryStore()
const categoryId = ref('')
const drawerOpen = ref(false)
const search = ref('')

const filteredProducts = computed(() => {
  const term = search.value.toLowerCase()

  if (!term) return products.products

  return products.products.filter((product) => {
    return `${product.name} ${product.description || ''}`.toLowerCase().includes(term)
  })
})

async function load() {
  await products.fetchProducts(categoryId.value ? { category_id: categoryId.value } : {})
}

function openCreate() {
  drawerOpen.value = true
}

function closeDrawer() {
  drawerOpen.value = false
}

async function saveProduct(payload) {
  const ok = await products.saveProduct(payload)
  if (ok) {
    drawerOpen.value = false
  }
}

async function remove(product) {
  if (window.confirm(`Eliminar ${product.name}?`)) {
    await products.deleteProduct(product.id)
  }
}

onMounted(async () => {
  await Promise.all([
    categories.fetchCategories({ all: true }),
    load()
  ])
})
</script>
