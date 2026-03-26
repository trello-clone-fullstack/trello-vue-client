<template>
  <div class="space-y-4">
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{{ t('userInterface.contentProjects.project_id.formTask.nametask') }}</label>
      <input 
        v-model="formData.name" 
        :placeholder="t('userInterface.contentProjects.project_id.formTask.placeholdername')" 
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline focus:ring-blue-500 dark:text-gray-300"
      />
    </div>
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">{{ t('userInterface.contentProjects.project_id.formTask.description') }}</label>
      <textarea 
        v-model="formData.description" 
        :placeholder="t('userInterface.contentProjects.project_id.formTask.placeholderdescription')" 
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline focus:ring-blue-500 resize-none dark:text-gray-300" 
        rows="3"
      ></textarea>
    </div>
    <div class="flex gap-3 justify-end mt-6">
      <button 
        @click="handleCancel" 
        class="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors bg-gray-200 rounded-lg dark:text-gray-900"
      >
        {{ t('userInterface.contentProjects.project_id.formTask.buttonCancel')}}
      </button>
      <button 
        @click="handleSubmit" 
        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
      >
        {{ mode === 'create' ? t('userInterface.contentProjects.project_id.formTask.buttonCreate') : t('userInterface.contentProjects.project_id.formTask.buttonEdit') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'


const { t } =useI18n()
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
      task_name: formData.value.name,
      description: formData.value.description || null
    })
  }
}

const handleCancel = () => {
  emit('cancel')
}
</script>
