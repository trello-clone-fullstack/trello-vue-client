<template>
  <div class="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-gray-50 dark:bg-gray-900">
    <div class="projects-header flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-slate-800 dark:text-white m-0">{{ t('userInterface.contentProjects.title')}}</h1>
      <button @click="showCreateModal = true" class="bg-blue-600 text-white border-0 px-5 py-2.5 rounded cursor-pointer text-sm hover:bg-blue-700 transition-colors">
        + {{ t('userInterface.contentProjects.buttonCreateProject')}}
      </button>
    </div>
    <Toast />
    
    <div v-if="loading" class="text-center py-10 text-lg text-gray-600 dark:text-gray-300">
      {{ t('userInterface.contentProjects.loadingProjects')}}...
    </div>

    <div v-else-if="error" class="text-center py-10 text-lg text-red-500 dark:text-red-400">
      {{ error }}
      <button @click="clearErrorAndRetry" class="bg-blue-500 text-white border-0 px-4 py-2 rounded cursor-pointer ml-2.5 hover:bg-blue-600 transition-colors">Réessayer</button>
    </div>

    <div v-else class="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <ProjectCard 
        v-for="project in projects" 
        :key="project.id" 
        :project="project"
        :editable="true"
        :deletable="true"
        @click="goToProject"
        @edit="editProject"
        @delete="deleteProject"
      />
    </div>

    <!-- Modal d'édition -->
    <Modal 
      :show="!!editingProject" 
      :title="t('userInterface.contentProjects.formNewProject.titleEdit')"
      @close="cancelEdit"
    >
      <ProjectForm
        mode="edit"
        :initial-data="{ 
          name: editingProjectName, 
          description: editingProjectDescription 
        }"
        @submit="saveProject"
        @cancel="cancelEdit"
      />
    </Modal>

    <!-- Modal de création -->
    <Modal 
      :show="showCreateModal" 
      :title="t('userInterface.contentProjects.formNewProject.title')"
      @close="showCreateModal = false"
    >
      <ProjectForm
        mode="create"
        :initial-data="{ 
          name: newProjectName, 
          description: newProjectDescription 
        }"
        @submit="createProject"
        @cancel="showCreateModal = false"
      />
    </Modal>

    <!-- Modal de détails du projet -->
    <ProjectDetailModal
      :project="selectedProject"
      :show="showProjectDetail && !!selectedProject"
      @close="showProjectDetail = false"
      @delete="deleteProject"
    />

    <!-- Modal de confirmation de suppression -->
    <ConfirmModal
      :show="showDeleteModal"
      :title="t('userInterface.contentProjects.deleteProject.title')"
      :message="t('userInterface.contentProjects.deleteProject.message')"
      :confirm-text="t('userInterface.contentProjects.deleteProject.buttonDelete')"
      :cancel-text="t('userInterface.contentProjects.deleteProject.buttonCancel')"
      @confirm="confirmDeleteProject"
      @cancel="cancelDelete"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useProjectStore } from '../../stores/projectStore.js'
import { useUserStore } from '../../stores/authStore.js'
import { useRouter } from 'vue-router'
import Toast from 'primevue/toast'
import { useToast } from 'primevue/usetoast'
import Modal from '@/components/ui/Modal.vue'
import ProjectCard from '@/components/ui/ProjectCard.vue'
import ProjectForm from './ProjectForm.vue'
import ProjectDetailModal from './ProjectDetailModal.vue'
import ConfirmModal from '@/components/ui/ConfirmModal.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const projectStore = useProjectStore()
const userStore = useUserStore()
const router = useRouter()
const toast = useToast()

// États
const showCreateModal = ref(false)
const newProjectName = ref('')
const newProjectDescription = ref('')
const showProjectDetail = ref(false)
const selectedProject = ref(null)
const editingProject = ref(null)
const editingProjectName = ref('')
const editingProjectDescription = ref('')
const showDeleteModal = ref(false)
const projectToDelete = ref(null)

// Computed
const projects = computed(() => projectStore.allProjects)
const loading = computed(() => projectStore.isLoading)
const error = computed(() => projectStore.hasError)

// Méthodes
const loadProjects = async () => {
  try {
    await projectStore.fetchProjects()
  } catch (err) {
    console.error('Erreur lors du chargement des projets:', err)
  }
}

const goToProject = (project) => {
  router.push(`/project/${project.id}`)
}

const createProject = async (projectData) => {
  console.log('Données du projet à créer:', projectData)
  
  try {
    const result = await projectStore.createProject(projectData)
    console.log('Résultat création:', result)
    
    await projectStore.refreshProjects()
    
    newProjectName.value = ''
    newProjectDescription.value = ''
    showCreateModal.value = false
    toast.add({
      severity: 'success',
      summary: t('userInterface.contentProjects.toastcreate.summary'),
      detail: t('userInterface.contentProjects.toastcreate.detail'),
      life: 3000
    })
  } catch (err) {
    console.error('Erreur lors de la création du projet:', err)
    toast.add({
      severity: 'error',
      summary: 'Erreur',
      detail: 'Une erreur est survenue lors de la création du projet',
      life: 3000
    })
  }
}

const editProject = (project) => {
  editingProject.value = project
  editingProjectName.value = project.project_name
  editingProjectDescription.value = project.description || ''
}

const saveProject = async (projectData) => {
  try {
    await projectStore.updateProject(editingProject.value.id, projectData)
    
    editingProject.value = null
    toast.add({
      severity: 'success',
      summary: t('userInterface.contentProjects.toastedit.summary'),
      detail: t('userInterface.contentProjects.toastedit.detail'),
      life: 3000
    })
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: 'Erreur',
      detail: 'Une erreur est survenue lors de la mise à jour',
      life: 3000
    })
  }
}

const cancelEdit = () => {
  editingProject.value = null
}

const deleteProject = (projectId) => {
  projectToDelete.value = projectId
  showDeleteModal.value = true
}

const confirmDeleteProject = async () => {
  if (projectToDelete.value) {
    try {
      await projectStore.deleteProject(projectToDelete.value)
      toast.add({
        severity: 'success',
        summary: t('userInterface.contentProjects.toastdelete.summary'),
        detail: t('userInterface.contentProjects.toastdelete.detail'),
        life: 3000
      })
    } catch (err) {
      console.error('Erreur lors de la suppression du projet:', err)
    } finally {
      cancelDelete()
    }
  }
}

const cancelDelete = () => {
  showDeleteModal.value = false
  projectToDelete.value = null
}

const clearErrorAndRetry = () => {
  projectStore.clearError()
  projectStore.refreshProjects()
}

// Lifecycle
onMounted(() => {
  userStore.initializeAuth()
  loadProjects()
})
</script>
