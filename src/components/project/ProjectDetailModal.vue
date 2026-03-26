<template>
  <Modal 
    :show="show" 
    :title="project?.project_name"
    @close="handleClose"
  >
    <div class="space-y-4 mb-6">
      <div class="flex justify-between items-center py-2">
        <span class="text-sm font-medium text-gray-600">Nom du projet:</span>
        <span class="text-sm text-slate-800">{{ project?.project_name }}</span>
      </div>
      <div class="py-2">
        <span class="text-sm font-medium text-gray-600 block mb-1">Description:</span>
        <p class="text-sm text-slate-800">{{ project?.description || 'Aucune description' }}</p>
      </div>
    </div>
    
    <div class="flex gap-3 justify-end">
      <Button @click="handleDelete" variant="danger">
        <DeleteIcon class="w-4 h-4" />
        Supprimer
      </Button>
    </div>
  </Modal>
</template>

<script setup>
import Modal from '@/components/ui/Modal.vue'
import Button from '@/components/ui/Button.vue'
import DeleteIcon from '@/components/icons/DeleteIcon.vue'

const props = defineProps({
  project: {
    type: Object,
    default: null
  },
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'delete'])

const handleClose = () => {
  emit('close')
}

const handleDelete = () => {
  if (props.project) {
    emit('delete', props.project.id)
  }
}
</script>
