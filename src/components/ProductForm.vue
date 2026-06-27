<template>
  <form class="space-y-5" @submit.prevent="submit">
    <div class="grid gap-5 md:grid-cols-2">
      <label class="block">
        <span class="text-sm font-medium text-slate-700">Nombre</span>
        <input v-model.trim="form.name" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2" type="text" />
        <small v-if="fieldError('name')" class="mt-1 block text-red-600">{{ fieldError('name') }}</small>
      </label>

      <label class="block">
        <span class="text-sm font-medium text-slate-700">Categoria</span>
        <select v-model="form.category_id" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2">
          <option value="">Seleccionar</option>
          <option v-for="category in categories" :key="category.id" :value="category.id">{{ category.name }}</option>
        </select>
        <small v-if="fieldError('category_id')" class="mt-1 block text-red-600">{{ fieldError('category_id') }}</small>
      </label>

      <label class="block">
        <span class="text-sm font-medium text-slate-700">Precio</span>
        <input v-model.number="form.price" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2" min="0" step="0.01" type="number" />
        <small v-if="fieldError('price')" class="mt-1 block text-red-600">{{ fieldError('price') }}</small>
      </label>

      <label class="block">
        <span class="text-sm font-medium text-slate-700">Stock</span>
        <input v-model.number="form.stock" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2" min="0" step="1" type="number" />
        <small v-if="fieldError('stock')" class="mt-1 block text-red-600">{{ fieldError('stock') }}</small>
      </label>
    </div>

    <label class="block">
      <span class="text-sm font-medium text-slate-700">Descripcion</span>
      <textarea v-model.trim="form.description" class="focus-ring mt-1 min-h-28 w-full rounded-md border border-slate-300 px-3 py-2"></textarea>
    </label>

    <div class="flex items-center gap-3">
      <button :disabled="loading" class="focus-ring inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60">
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12l4 4L19 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span>{{ loading ? 'Guardando...' : 'Guardar producto' }}</span>
      </button>
      <button type="button" class="button-link inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100" @click="$emit('cancel')">
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span>Cancelar</span>
      </button>
    </div>
  </form>
</template>

<script setup>
import { reactive, watch } from 'vue'
import { alertService } from '../services/alertService'

const props = defineProps({
  initialValue: {
    type: Object,
    default: () => ({})
  },
  categories: {
    type: Array,
    default: () => []
  },
  loading: Boolean,
  serverErrors: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  name: '',
  description: '',
  price: '',
  stock: 0,
  category_id: ''
})

const localErrors = reactive({})

watch(
  () => props.initialValue,
  (value) => {
    Object.assign(form, {
      name: value.name || '',
      description: value.description || '',
      price: value.price ?? '',
      stock: value.stock ?? 0,
      category_id: value.category_id || ''
    })
  },
  { immediate: true }
)

function validate() {
  Object.keys(localErrors).forEach((key) => delete localErrors[key])

  if (!form.name) localErrors.name = 'El campo nombre es requerido.'
  if (!form.category_id) localErrors.category_id = 'Selecciona una categoria.'
  if (!Number(form.price) || Number(form.price) <= 0) localErrors.price = 'El precio debe ser numerico y mayor que 0.'
  if (!Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) localErrors.stock = 'El stock debe ser un entero mayor o igual a 0.'

  return Object.keys(localErrors).length === 0
}

function fieldError(field) {
  return localErrors[field] || props.serverErrors[field]?.[0] || ''
}

function submit() {
  if (!validate()) {
    alertService.warning('Completa los campos requeridos antes de guardar el producto.')
    return
  }
  emit('submit', { ...form, price: Number(form.price), stock: Number(form.stock) })
}
</script>
