<template>
  <button 
    :class="buttonClasses"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <svg 
      v-if="icon && iconPosition === 'left'"
      class="w-5 h-5 mr-2" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="icon" />
    </svg>
    
    <span v-if="$slots.default"><slot /></span>
    
    <svg 
      v-if="icon && iconPosition === 'right'"
      class="w-5 h-5 ml-2" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="icon" />
    </svg>
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'success', 'danger', 'warning', 'ghost', 'link'].includes(value)
  },
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  },
  icon: {
    type: String,
    default: ''
  },
  iconPosition: {
    type: String,
    default: 'left',
    validator: (value) => ['left', 'right'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])

const buttonClasses = computed(() => {
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400',
    secondary: 'bg-gray-400 text-white hover:bg-gray-500 disabled:bg-gray-300',
    success: 'bg-green-600 text-white hover:bg-green-700 disabled:bg-gray-400',
    danger: 'bg-red-600 text-white hover:bg-red-700 disabled:bg-gray-400',
    warning: 'bg-yellow-500 text-white hover:bg-yellow-600 disabled:bg-gray-400',
    ghost: 'bg-transparent border-0 text-gray-500 hover:text-gray-700 disabled:text-gray-400',
    link: 'bg-transparent text-blue-600 hover:text-blue-700 disabled:text-gray-400 underline'
  }
  
  const sizes = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-5 py-2.5 text-sm',
    large: 'px-6 py-3 text-base'
  }
  
  const baseClasses = 'border-0 rounded cursor-pointer transition-colors duration-200 inline-flex items-center justify-center font-medium'
  
  return `${baseClasses} ${variants[props.variant]} ${sizes[props.size]}`
})
</script>

<style scoped>
button:disabled {
  cursor: not-allowed;
}
</style>
