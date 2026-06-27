<template>
  <div v-if="message" :class="classes.text" class="absolute bottom-4 right-4 z-30 flex items-center gap-2 text-xs font-medium">
    <span :class="classes.dot" class="relative flex h-2.5 w-2.5 shrink-0">
      <span class="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"></span>
      <span class="relative inline-flex h-2.5 w-2.5 rounded-full"></span>
    </span>
    <span>{{ message }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  type: {
    type: String,
    default: 'info'
  },
  message: {
    type: String,
    default: ''
  }
})

const classes = computed(() => {
  const variants = {
    success: {
      text: 'text-emerald-700',
      dot: '[&>span]:bg-emerald-500'
    },
    error: {
      text: 'text-red-600',
      dot: '[&>span]:bg-red-500'
    },
    info: {
      text: 'text-slate-500',
      dot: '[&>span]:bg-slate-400'
    }
  }

  return variants[props.type] || variants.info
})
</script>
