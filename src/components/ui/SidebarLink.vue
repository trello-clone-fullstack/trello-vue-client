<template>
  <router-link 
    :to="to" 
    class="flex items-center px-4 py-3 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-gray-600 dark:hover:text-blue-400 transition-colors duration-200 group"
    :class="{'bg-blue-50 dark:bg-gray-700 text-gray-600 dark:text-gray-400': isActive }"
  >
    <component 
      v-if="icon" 
      :is="icon" 
      class="w-5 h-5 mr-3 group-hover:scale-105 transition-transform duration-200"
    />
    <span class="font-medium">{{ label }}</span>
  </router-link>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  to: {
    type: String,
    required: true
  },
  label: {
    type: String,
    required: true
  },
  icon: {
    type: [String, Object],
    default: null
  }
})

const route = useRoute()

const isActive = computed(() => {
  return route.path === props.to || route.path.startsWith(props.to)
})
</script>

<style scoped>
.router-link-active {
    background-color: rgb(239 246 255);
    color: rgb(157, 165, 182);
}

/* Style pour le mode sombre */
:root[data-theme="dark"] .router-link-active {
    background-color: rgb(51, 66, 88);
    color: rgb(194, 200, 211);
}
</style>
