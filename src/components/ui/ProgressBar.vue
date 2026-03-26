<template>
  <div class="w-full bg-gray-200 rounded-full" :style="{ height: height + 'px' }">
    <div 
      class="h-full rounded-full transition-all duration-300 dark:text-gray-300" 
      :style="{ 
        width: percentage + '%',
        backgroundColor: computedColor
      }"
    ></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: {
    type: Number,
    required: true
  },
  max: {
    type: Number,
    default: 100
  },
  color: {
    type: String,
    default: '#6B7280'
  },
  height: {
    type: Number,
    default: 8
  },
  colorRanges: {
    type: Array,
    default: () => [
      { threshold: 0, color: '#ef4444' },    // rouge < 25%
      { threshold: 25, color: '#f59e0b' },  // orange 25-50%
      { threshold: 50, color: '#eab308' },  // jaune 50-75%
      { threshold: 75, color: '#10b981' }   // vert >= 75%
    ]
  }
})

const percentage = computed(() => {
  if (props.max === 0) return 0
  return Math.min((props.value / props.max) * 100, 100)
})

const computedColor = computed(() => {
  // Si une couleur fixe est définie, l'utiliser
  if (props.color !== '#6B7280') {
    return props.color
  }
  
  // Sinon, utiliser les plages de couleurs dynamiques
  const percentageValue = percentage.value
  let selectedColor = props.colorRanges[0].color
  
  for (const range of props.colorRanges) {
    if (percentageValue >= range.threshold) {
      selectedColor = range.color
    }
  }
  
  return selectedColor
})
</script>

<style scoped>
</style>
