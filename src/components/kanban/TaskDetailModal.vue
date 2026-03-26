<template>
  <Modal 
    :show="show" 
    :title="t('userInterface.taskDetails.title')"
    @close="handleClose"
  >
    <div class="space-y-4 mb-6">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-400">{{ t('userInterface.taskDetails.name') }}</label>
        <p class="text-gray-900 font-medium dark:text-gray-200">{{ task?.task_name }}</p>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-400">{{t ('userInterface.taskDetails.description') }}</label>
        <p class="text-gray-900 dark:text-gray-200">{{ task?.description || 'Aucune description' }}</p>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-400">{{ t('userInterface.taskDetails.status') }}</label>
        <p class="text-gray-900 dark:text-gray-200">{{ statusName }}</p>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-400">{{ t('userInterface.taskDetails.date') }}</label>
        <p class="text-gray-900 dark:text-gray-200">{{ formatDate(task?.created_at) }}</p>
      </div>
    </div>
    
    <div class="flex gap-3 justify-end mt-6">
      <button @click="handleClose" class="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors bg-gray-200 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-gray-300">
        {{t('userInterface.taskDetails.buttonCancel')}}
      </button>
    </div>
  </Modal>
</template>

<script setup>
import Modal from '@/components/ui/Modal.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const props = defineProps({
  task: {
    type: Object,
    default: null
  },
  show: {
    type: Boolean,
    default: false
  },
  statusName: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['close'])

const handleClose = () => {
  emit('close')
}

const formatDate = (dateString) => {
  if (!dateString) return 'Non définie'
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>
