<template>
  <section class="space-y-6">
    <div>
      <p class="text-sm font-semibold text-accent">Panel</p>
      <h2 class="mt-1 text-3xl font-bold text-ink">Resumen de inventario</h2>
    </div>

    <LoadingSpinner v-if="products.loading || categories.loading" />
    <StatusAlert type="error" :message="products.error || categories.error" />

    <div class="grid gap-4 md:grid-cols-3">
      <article class="rounded-2xl border border-slate-200 bg-white p-5">
        <p class="text-sm text-slate-500">Productos</p>
        <strong class="mt-2 block text-3xl text-ink">{{ products.total }}</strong>
      </article>
      <article class="rounded-2xl border border-slate-200 bg-white p-5">
        <p class="text-sm text-slate-500">Categorias</p>
        <strong class="mt-2 block text-3xl text-ink">{{ categories.total }}</strong>
      </article>
      <article class="rounded-2xl border border-slate-200 bg-white p-5">
        <p class="text-sm text-slate-500">Valor inventario</p>
        <strong class="mt-2 block text-3xl text-ink">S/ {{ products.inventoryValue.toFixed(2) }}</strong>
      </article>
    </div>

    <section class="rounded-2xl border border-slate-200 bg-white">
      <div class="border-b border-slate-200 px-5 py-4">
        <h3 class="font-semibold text-ink">Stock bajo</h3>
      </div>
      <div class="divide-y divide-slate-100">
        <p v-if="!products.lowStock.length" class="px-5 py-4 text-sm text-slate-500">No hay productos con stock bajo.</p>
        <div v-for="product in products.lowStock" :key="product.id" class="flex items-center justify-between px-5 py-4 text-sm">
          <span>{{ product.name }}</span>
          <strong class="text-red-700">{{ product.stock }} unidades</strong>
        </div>
      </div>
    </section>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import StatusAlert from '../components/StatusAlert.vue'
import { useCategoryStore } from '../stores/categoryStore'
import { useProductStore } from '../stores/productStore'

const products = useProductStore()
const categories = useCategoryStore()

onMounted(async () => {
  await Promise.all([
    products.fetchProducts(),
    categories.fetchCategories({ all: true })
  ])
})
</script>
