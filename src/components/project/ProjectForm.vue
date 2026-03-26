<template>
  <div>
    <input 
      v-model="formData.name" 
      :placeholder="t('userInterface.contentProjects.formNewProject.placeholdername')" 
      class="w-full p-2.5 border border-gray-300 dark:border-gray-600 rounded-lg mb-3 text-base  focus:border-blue-500 focus:outline focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 "
    />
    <textarea 
      v-model="formData.description" 
      :placeholder="t('userInterface.contentProjects.formNewProject.placeholderDescription')" 
      class="w-full p-2.5 border border-gray-300 dark: rounded-lg mb-5 text-base  focus:border-blue-500 focus:outline focus:ring-blue-500 resize-none dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
      rows="3"
    />
    <div class="modal-actions flex gap-2.5 justify-end">
      <Button @click="handleSubmit" variant="primary">
        {{ mode === 'create' ? t('userInterface.contentProjects.formNewProject.buttonCreate')  : t('userInterface.contentProjects.formNewProject.buttonEdit') }}
      </Button>
      <Button @click="handleCancel" variant="secondary" >{{ t('userInterface.contentProjects.formNewProject.buttonCancel') }}</Button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import Button from '@/components/ui/Button.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  initialData: {
    type: Object,
    default: () => ({ name: '', description: '' })
  },
  mode: {
    type: String,
    required: true,
    validator: (value) => ['create', 'edit'].includes(value)
  }
})

const emit = defineEmits(['submit', 'cancel'])

const formData = ref({
  name: '',
  description: ''
})

// Synchroniser les données initiales
watch(() => props.initialData, (newData) => {
  formData.value = { ...newData }
}, { immediate: true, deep: true })

const handleSubmit = () => {
  if (formData.value.name.trim()) {
    emit('submit', {
      project_name: formData.value.name,
      description: formData.value.description || null
    })
  }
}

const handleCancel = () => {
  emit('cancel')
}
</script>
