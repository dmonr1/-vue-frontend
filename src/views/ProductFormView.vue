<template>
  <section class="space-y-6">
    <div>
      <p class="text-sm font-semibold text-accent">Producto</p>
      <h2 class="mt-1 text-3xl font-bold text-ink">{{ isEditing ? 'Editar producto' : 'Nuevo producto' }}</h2>
    </div>

    <LoadingSpinner v-if="products.loading || categories.loading" />
    <StatusAlert type="success" :message="products.success" />
    <StatusAlert type="error" :message="products.error || categories.error" />

    <div class="rounded-2xl border border-slate-200 bg-white p-5">
      <ProductForm
        :categories="categories.categories"
        :initial-value="currentProduct"
        :loading="products.loading"
        :server-errors="products.validationErrors"
        @submit="save"
        @cancel="router.push('/products')"
      />
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductForm from '../components/ProductForm.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import StatusAlert from '../components/StatusAlert.vue'
import { alertService } from '../services/alertService'
import { productService } from '../services/productService'
import { useCategoryStore } from '../stores/categoryStore'
import { useNotificationStore } from '../stores/notificationStore'
import { useProductStore } from '../stores/productStore'

const route = useRoute()
const router = useRouter()
const products = useProductStore()
const categories = useCategoryStore()
const notifications = useNotificationStore()
const currentProduct = ref({})

const isEditing = computed(() => Boolean(route.params.id))

async function save(payload) {
  const ok = await products.saveProduct(payload, route.params.id || null)
  if (ok) router.push('/products')
}

onMounted(async () => {
  await categories.fetchCategories({ all: true })

  if (!categories.categories.length) {
    alertService.warning('Crea una categoria antes de registrar productos.')
  }

  if (isEditing.value) {
    try {
      currentProduct.value = await productService.get(route.params.id)
    } catch (error) {
      if (!error.silent) {
        if (error.network) {
          notifications.error(error.message)
        } else {
          alertService.error(error.message)
        }
      }
      router.push('/products')
    }
  }
})
</script>
