<template>
  <div class="bg-white rounded-lg shadow-lg p-6 dark:bg-gray-800 dark:text-gray-100">
    <div 
      v-if="icon"
      class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4"
    >
      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="icon" />
      </svg>
    </div>
    <h3 class="text-lg font-semibold mb-2 dark:text-gray-300">{{ title }}</h3>
    <p class="text-gray-600 dark:text-gray-300">{{ description }}</p>
  </div>
</template>

<script setup>
const props = defineProps({
  icon: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
</style>
