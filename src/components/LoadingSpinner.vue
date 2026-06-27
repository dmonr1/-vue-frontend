<template>
  <Teleport to="body">
    <div class="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-5 bg-slate-950/25 backdrop-blur-[1px]">
      <div class="relative h-20 w-20">
        <span class="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-accent"></span>
        <span class="absolute inset-3 animate-[spin_0.75s_linear_infinite_reverse] rounded-full border-4 border-transparent border-b-accent"></span>
      </div>
      <span class="text-lg font-semibold text-white drop-shadow-sm">{{ label }}</span>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    default: 'Cargando...'
  }
})
</script>
