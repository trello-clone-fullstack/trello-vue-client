<template>
  <div class="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
    <div class="flex items-center space-x-4  dark:bg-gray-800">
      <div 
        class="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0  dark:bg-gray-800"
      >
        <svg 
          class="w-7 h-7" 
          :class="textColorClass"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="icon" />
        </svg>
      </div>
      <div class="flex-1 min-w-0 ">
        <p class="text-sm text-gray-600 mb-1 dark:text-gray-300">{{ title }}</p>
        <p class="text-2xl font-bold text-gray-800 truncate dark:text-gray-300">{{ value }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  icon: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: 'blue',
    validator: (value) => ['blue', 'green', 'yellow', 'red', 'purple', 'gray'].includes(value)
  },
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  }
})

// const backgroundColorClass = computed(() => {
//   const colorMap = {
//     blue: 'bg-blue-100',
//     green: 'bg-green-100',
//     yellow: 'bg-yellow-100',
//     red: 'bg-red-100',
//     purple: 'bg-purple-100',
//     gray: 'bg-gray-100'
//   }
//   return colorMap[props.color] || colorMap.blue
// })

const textColorClass = computed(() => {
  const colorMap = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    yellow: 'text-yellow-600',
    red: 'text-red-600',
    purple: 'text-purple-600',
    gray: 'text-gray-600'
  }
  return colorMap[props.color] || colorMap.blue
})
</script>

<style scoped>
</style>
