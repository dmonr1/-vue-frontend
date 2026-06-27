<template>
  <form class="space-y-5" @submit.prevent="submit">
    <label class="block">
      <span class="text-sm font-medium text-slate-700">Nombre</span>
      <input v-model.trim="form.name" class="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2" type="text" />
      <small v-if="fieldError('name')" class="mt-1 block text-red-600">{{ fieldError('name') }}</small>
    </label>

    <label class="block">
      <span class="text-sm font-medium text-slate-700">Descripcion</span>
      <textarea v-model.trim="form.description" class="focus-ring mt-1 min-h-24 w-full rounded-md border border-slate-300 px-3 py-2"></textarea>
    </label>

    <button :disabled="loading" class="focus-ring inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60">
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 12l4 4L19 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span>{{ loading ? 'Guardando...' : buttonLabel }}</span>
    </button>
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
  loading: Boolean,
  serverErrors: {
    type: Object,
    default: () => ({})
  },
  buttonLabel: {
    type: String,
    default: 'Guardar categoria'
  }
})

const emit = defineEmits(['submit'])
const form = reactive({ name: '', description: '' })
const localErrors = reactive({})

watch(
  () => props.initialValue,
  (value) => Object.assign(form, { name: value.name || '', description: value.description || '' }),
  { immediate: true }
)

function validate() {
  Object.keys(localErrors).forEach((key) => delete localErrors[key])
  if (!form.name) localErrors.name = 'El campo nombre es requerido.'
  return Object.keys(localErrors).length === 0
}

function fieldError(field) {
  return localErrors[field] || props.serverErrors[field]?.[0] || ''
}

function submit() {
  if (!validate()) {
    alertService.warning('Completa los campos requeridos antes de guardar la categoria.')
    return
  }
  emit('submit', { ...form })
}
</script>
