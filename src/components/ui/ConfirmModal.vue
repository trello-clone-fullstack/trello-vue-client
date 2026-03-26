<template>
  <Modal 
    :show="show" 
    :title="title"
    @close="handleCancel"
    class=""
  >
    <div class="space-y-4 ">
      <p class="text-gray-700 dark:text-gray-300">{{ message }}</p>
      
      <div class="flex gap-3 justify-end">
        <Button @click="handleCancel" variant="secondary">
          {{ cancelText }}
        </Button>
        <Button @click="handleConfirm" variant="danger">
          {{ confirmText }}
        </Button>
      </div>
    </div>
  </Modal>
</template>

<script setup>
import Modal from './Modal.vue'
import Button from './Button.vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: 'Confirmation'
  },
  message: {
    type: String,
    required: true
  },
  confirmText: {
    type: String,
    default: 'Confirmer'
  },
  cancelText: {
    type: String,
    default: 'Annuler'
  }
})

const emit = defineEmits(['confirm', 'cancel'])

const handleConfirm = () => {
  emit('confirm')
}

const handleCancel = () => {
  emit('cancel')
}
</script>
