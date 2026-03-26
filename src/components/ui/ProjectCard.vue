<template>
  <div 
    class="project-card bg-white dark:bg-gray-800 rounded-lg p-5 shadow-md cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 group border border-gray-200 dark:border-gray-700"
    @click="$emit('click', project)"
  >
    <div class="project-header mb-4">
      <h3 class="m-0 text-slate-800 dark:text-white text-lg mb-2">{{ project.project_name }}</h3>
      <p class="text-gray-500 dark:text-gray-300 text-sm mb-3 line-clamp-2">{{ project.description || t('userInterface.contentProjects.project_id.projectDetails.description') }}</p>
      <div 
        v-if="editable || deletable" 
        class="project-actions opacity-0 transition-opacity duration-200 group-hover:opacity-100 flex gap-2"
      >
        <button 
          v-if="editable"
          @click.stop="$emit('edit', project)" 
          class="bg-transparent border-0 cursor-pointer p-1.5 rounded hover:bg-amber-100 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-200 flex items-center justify-center"
        >
          <ProjectEdit class="w-4 h-4" />
        </button>
        <button 
          v-if="deletable"
          @click.stop="$emit('delete', project.id)" 
          class="bg-transparent border-0 cursor-pointer p-1.5 rounded hover:bg-red-100 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-all duration-200 flex items-center justify-center"
        >
          <DeleteIcon class="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import ProjectEdit from '@/components/icons/ProjectEdit.vue'
import DeleteIcon from '@/components/icons/DeleteIcon.vue'
import { useI18n } from 'vue-i18n';

const { t } =useI18n()
const props = defineProps({
  project: {
    type: Object,
    required: true
  },
  editable: {
    type: Boolean,
    default: true
  },
  deletable: {
    type: Boolean,
    default: true
  }
})

defineEmits(['click', 'edit', 'delete'])
</script>

<style scoped>
</style>
