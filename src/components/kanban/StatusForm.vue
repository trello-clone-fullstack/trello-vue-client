<template>
  <div class="space-y-4">
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-400">{{ t('userInterface.contentProjects.project_id.formStatus.nameStatus')}}</label>
      <input 
        v-model="formData.name" 
        :placeholder="t('userInterface.contentProjects.project_id.formStatus.placeholdername')" 
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline focus:ring-blue-500 dark:text-gray-300"
      />
    </div>
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-400">{{ t('userInterface.contentProjects.project_id.formStatus.color')}}</label>
      <div class="flex gap-2 items-center">
        <input 
          v-model="formData.color" 
          type="color" 
          class="w-16 h-10 border border-gray-300 rounded cursor-pointer"
        />
        <span class="text-sm text-gray-600 dark:text-gray-300">{{ formData.color }}</span>
      </div>
    </div>
    <div class="flex gap-3 justify-end mt-6">
      <button 
        @click="handleCancel" 
        class="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors bg-gray-200 rounded-lg"
      >
        {{ t('userInterface.contentProjects.project_id.formStatus.buttonCancel')}}
      </button>
      <button 
        @click="handleSubmit" 
        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
      >
        {{ mode === 'create' ?  t('userInterface.contentProjects.project_id.formStatus.buttonCreate') :  t('userInterface.contentProjects.project_id.formStatus.buttonEdit') }}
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
    default: () => ({ name: '', color: '#3B82F6' })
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
  color: '#3B82F6'
})

// Synchroniser les données initiales
watch(() => props.initialData, (newData) => {
  formData.value = { ...newData }
}, { immediate: true, deep: true })

const handleSubmit = () => {
  if (formData.value.name.trim()) {
    emit('submit', {
      status_name: formData.value.name,
      color: formData.value.color
    })
  }
}

const handleCancel = () => {
  emit('cancel')
}
</script>
