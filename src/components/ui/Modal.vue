<template>
  <div v-if="show" class="fixed inset-0 bg-black/30 backdrop-blur-none flex items-center justify-center z-50 ">
    <div 
      class="bg-white/95 backdrop-blur-md rounded-lg shadow-2xl border border-white/20 dark:bg-gray-800 "
      :class="sizeClass"
    >
      <div v-if="title" class="flex justify-between items-center mb-6 ">
        <h2 class="mt-0 mb-0 text-xl font-semibold text-slate-800 dark:text-gray-300">{{ title }}</h2>
        <button 
          @click="$emit('close')" 
          class="bg-transparent border-0 cursor-pointer text-gray-500 hover:text-gray-700 p-1 rounded transition-colors"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div class="modal-content">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: ''
  },
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large', 'full'].includes(value)
  }
})

defineEmits(['close'])

const sizeClass = computed(() => {
  const sizeMap = {
    small: 'p-6 min-w-80 max-w-md',
    medium: 'p-8 min-w-96 max-w-lg',
    large: 'p-8 min-w-[500px] max-w-2xl',
    full: 'p-8 min-w-[90%] max-w-[95%]'
  }
  return sizeMap[props.size] || sizeMap.medium
})
</script>

<style scoped>
.modal-content {
  max-height: 80vh;
  overflow-y: auto;
}
</style>
