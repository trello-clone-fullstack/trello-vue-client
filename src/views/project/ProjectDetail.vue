  <template>
    <div class="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- En-tête du projet -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">{{ project?.project_name }}</h1>
        <p class="text-gray-600 dark:text-gray-300 mb-4">{{ project?.description || t('userInterface.contentProjects.project_id.projectDetails.description')  }}</p>
        <button @click="showStatusModal = true" 
            :disabled="statuses.length >= 3"
            :class="statuses.length >= 3 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'"
            class="text-white px-4 py-2 rounded-lg transition-colors">
          + {{ t('userInterface.contentProjects.project_id.projectDetails.buttonStatus') }}
        </button>
        <p v-if="statuses.length >= 3" class="text-sm text-gray-500 dark:text-gray-400 mt-2">
        {{ t('userInterface.contentProjects.project_id.projectDetails.maxStatus') }}

        </p>
      </div>

      <!-- Zone Kanban -->
      <KanbanBoard
        :statuses="statuses"
        :tasks-by-status="tasksByStatus"
        :editable="true"
        :draggable="true"
        @task-click="viewTaskDetails"
        @task-edit="editTask"
        @task-delete="deleteTask"
        @status-edit="editStatus"
        @status-delete="deleteStatus"
        @task-create="(statusId) => { selectedStatusId = statusId; showTaskModal = true }"
        @task-move="onTaskAdd"
        @task-reorder="onTaskEnd"
      />

      <!-- Modal création/édition statut -->
      <Modal 
        :show="showStatusModal" 
        :title="editingStatus ? t('userInterface.contentProjects.project_id.status.nameupdate') : t('userInterface.contentProjects.project_id.status.namecreate')"
        @close="closeStatusModal"
      >
        <StatusForm
          :mode="editingStatus ? 'edit' : 'create'"
          :initial-data="statusForm"
          @submit="saveStatus"
          @cancel="closeStatusModal"
        />
      </Modal>

      <!-- Modal création tâche -->
      <Modal 
        :show="showTaskModal" 
        :title="editingTask ? t('userInterface.contentProjects.project_id.task.nameupdate')  : t('userInterface.contentProjects.project_id.task.namecreate') "
        @close="closeTaskModal"
      >
        <TaskForm
          :mode="editingTask ? 'edit' : 'create'"
          :initial-data="taskForm"
          @submit="createTask"
          @cancel="closeTaskModal"
        />
      </Modal>

      <!-- Modal détails tâche -->
      <TaskDetailModal
        :task="selectedTask"
        :show="showTaskDetailsModal"
        :status-name="getStatusName(selectedTask?.status_id)"
        @close="closeTaskDetailsModal"
      />

      <!-- Modal de confirmation de suppression de statut -->
      <ConfirmModal
        :show="showDeleteStatusModal"
        :title="t('userInterface.contentProjects.project_id.deleteStatus.title')"
        :message="t('userInterface.contentProjects.project_id.deleteStatus.message')"
        :confirm-text="t('userInterface.contentProjects.project_id.deleteStatus.confirm-text')"
        :cancel-text="t('userInterface.contentProjects.project_id.deleteStatus.cancel-text')"
        @confirm="confirmDeleteStatus"
        @cancel="cancelDeleteStatus"
      />

      <!-- Modal de confirmation de suppression de tâche -->
      <ConfirmModal
        :show="showDeleteTaskModal"
        :title="t('userInterface.contentProjects.project_id.deleteTask.title')"
        :message="t('userInterface.contentProjects.project_id.deleteTask.message')"
        :confirm-text="t('userInterface.contentProjects.project_id.deleteTask.confirm-text')"
        :cancel-text="t('userInterface.contentProjects.project_id.deleteTask.cancel-text')"
        @confirm="confirmDeleteTask"
        @cancel="cancelDeleteTask"
      />

      <Toast />
    </div>
  </template>

  <script>
  import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useProjectStore } from '../../stores/projectStore.js';
import { useStatusStore } from '../../stores/statusStore.js';
import { useTaskStore } from '../../stores/taskStore.js';
import { useToast } from 'primevue/usetoast';
import Toast from 'primevue/toast';
import draggable from 'vuedraggable';
import KanbanBoard from '@/components/kanban/KanbanBoard.vue';
import StatusForm from '@/components/kanban/StatusForm.vue';
import TaskForm from '@/components/kanban/TaskForm.vue';
import TaskDetailModal from '@/components/kanban/TaskDetailModal.vue';
import Modal from '@/components/ui/Modal.vue';
import ConfirmModal from '@/components/ui/ConfirmModal.vue';
import taskPositionService from '../../../services/taskPositionService.js';
import { useI18n } from 'vue-i18n';

  export default {
    name: 'ProjectDetail',
    components: { Toast, draggable, KanbanBoard, StatusForm, TaskForm, TaskDetailModal, Modal, ConfirmModal },
    setup() {
      const route = useRoute();
      const projectStore = useProjectStore();
      const statusStore = useStatusStore();
      const taskStore = useTaskStore();
      const toast = useToast();
      const { t } = useI18n()

      const project = ref(null);
      const statuses = ref([]);
      const tasks = computed(() => taskStore.allTasks);
      
      // Créer des listes réactives pour chaque statut
      const tasksByStatus = computed(() => {
        const result = {};
        const allTasks = taskStore.allTasks; // S'assurer que la computed dépend de toutes les tâches
        statuses.value.forEach(status => {
          result[status.id] = taskStore.getTasksByStatus(status.id);
        });
        return result;
      });
      
      
      const showStatusModal = ref(false);
      const showTaskModal = ref(false);
      const showTaskDetailsModal = ref(false);
      const editingStatus = ref(null);
      const editingTask = ref(null);
      const selectedTask = ref(null);
      const selectedStatusId = ref(null);
      
      // États pour les modaux de confirmation
      const showDeleteStatusModal = ref(false);
      const statusToDelete = ref(null);
      const showDeleteTaskModal = ref(false);
      const taskToDelete = ref(null);
      
      const statusForm = ref({ name: '', color: '#3B82F6' });
      const taskForm = ref({ name: '', description: '' });

      const loadProjectData = async () => {
        const projectId = route.params.id;
        
        // Éviter le rechargement si le projet est déjà chargé
        if (project.value && project.value.id == projectId && taskStore.currentProjectId == projectId && taskStore.tasks.length > 0) {
          console.log('Données déjà chargées, skip...');
          return;
        }
        
        try {
          let foundProject = projectStore.allProjects.find(p => p.id == projectId);
          
          if (!foundProject) {
            await projectStore.fetchProject(projectId);
            foundProject = projectStore.allProjects.find(p => p.id == projectId);
          }
          
          project.value = foundProject;
          
          if (statusStore.allStatuses.length === 0) {
            await statusStore.fetchStatuses();
          }
          statuses.value = statusStore.allStatuses;
          
          await taskStore.fetchProjectTasks(projectId);
          
        } catch (error) {
          toast.add({
            severity: 'error',
            summary: 'Erreur',
            detail: 'Impossible de charger les données du projet',
            life: 3000
          });
        }
      };

      const getTasksByStatus = (statusId) => {
        const filteredTasks = taskStore.getTasksByStatus(statusId);
        // console.log('Status ID:', statusId, 'Tâches trouvées:', filteredTasks.length);
        // console.log('Toutes les tâches dans le store:', taskStore.allTasks.length);
        // console.log('Détail des tâches avec project_id:', taskStore.allTasks.map(t => ({id: t.id, name: t.task_name, project_id: t.project_id, status_id: t.status_id})));
        return filteredTasks;
      };

      // Trouver le status "À faire"
      const getATfaireStatusId = () => {
        const aFaireStatus = statuses.value.find(status => 
          status.status_name.toLowerCase().includes('faire')
        );
        return aFaireStatus ? aFaireStatus.id : null;
      };

      // Gestion des statuts
      const saveStatus = async (statusData) => {
        // Vérification frontend : limite à 3 statuts
        if (!editingStatus.value && statuses.value.length >= 3) {
          toast.add({
            severity: 'warn',
            summary: 'Limite atteinte',
            detail: 'Vous ne pouvez créer que 3 statuts maximum.',
            life: 3000
          });
          return;
        }
        
        try {
          if (editingStatus.value) {
            await statusStore.updateExistingStatus(editingStatus.value.id, statusData);
          } else {
            await statusStore.createNewStatus(statusData);
          }
          
          toast.add({
            severity: 'success',
            summary: 'Succès',
            detail: `Statut ${editingStatus.value ? t('userInterface.contentProjects.project_id.toastStatusUp.update') : t('userInterface.contentProjects.project_id.toastStatusCre.create')} avec succès`,
            life: 3000
          });
          
          closeStatusModal();
          statuses.value = statusStore.allStatuses;
        } catch (error) {
          console.log('Erreur capturée dans ProjectDetail:', error);
          console.log('Message erreur:', error.message);
          
          // Gérer l'erreur de couleur spécifiquement
          if (error.message === 'Cette couleur est déjà utilisée par un autre statut') {
            toast.add({
              severity: 'warn',
              summary: 'Couleur déjà utilisée',
              detail: 'Cette couleur est déjà utilisée par un autre statut',
              life: 4000
            });
          } else if (error.message === 'COULEUR_DEJA_UTILISEE') {
            toast.add({
              severity: 'warn',
              summary: t('userInterface.contentProjects.project_id.toastColor.summary'),
              detail: t('userInterface.contentProjects.project_id.toastColor.detail'),
              life: 4000
            });
          } else {
            toast.add({
              severity: 'error',
              summary: 'Erreur',
              detail: error.response?.data?.message || 'Impossible de sauvegarder le statut',
              life: 3000
            });
          }
        }
      };

      const editStatus = (status) => {
        editingStatus.value = status;
        statusForm.value = {
          name: status.status_name,
          color: status.color
        };
        showStatusModal.value = true;
      };

      const deleteStatus = (statusId) => {
        statusToDelete.value = statusId;
        showDeleteStatusModal.value = true;
      };

      const closeStatusModal = () => {
        showStatusModal.value = false;
        editingStatus.value = null;
        statusForm.value = { name: '', color: '#3B82F6' };
      };

      // Gestion des tâches
      const createTask = async (taskData) => {
        try {
          if (editingTask.value) {
            // Mode édition
            await taskStore.updateExistingTask(editingTask.value.id, {
              ...taskData,
              status_id: selectedStatusId.value
            });
            
            toast.add({
              severity: 'success',
              summary: t('userInterface.contentProjects.project_id.toastTaskUp.summary'),
              detail: t('userInterface.contentProjects.project_id.toastTaskUp.detail'),
              life: 3000
            });
          } else {
            // Mode création
            const finalTaskData = {
              ...taskData,
              project_id: route.params.id,
              status_id: selectedStatusId.value || getATfaireStatusId()
            };
            console.log('Création tâche avec données:', finalTaskData);
            await taskStore.createNewTask(finalTaskData);
            
            toast.add({
              severity: 'success',
              summary: t('userInterface.contentProjects.project_id.toastTaskCre.summary'),
              detail: t('userInterface.contentProjects.project_id.toastTaskCre.detail'),
              life: 3000
            });
          }
          
          closeTaskModal();
          // Pas besoin de recharger, la computed property se mettra à jour automatiquement
        } catch (error) {
          toast.add({
            severity: 'error',
            summary: 'Erreur',
            detail: error.response?.data?.message || 'Impossible de sauvegarder la tâche',
            life: 3000
          });
        }
      };

      const editTask = (task) => {
        editingTask.value = task;
        taskForm.value = {
          name: task.task_name,
          description: task.description
        };
        selectedStatusId.value = task.status_id;
        showTaskModal.value = true;
      };

      const deleteTask = (taskId) => {
        taskToDelete.value = taskId;
        showDeleteTaskModal.value = true;
      };

      const closeTaskModal = () => {
        showTaskModal.value = false;
        selectedStatusId.value = null;
        editingTask.value = null;
        taskForm.value = { name: '', description: '' };
      };

      // Méthodes de confirmation pour suppression
      const confirmDeleteStatus = async () => {
        if (statusToDelete.value) {
          try {
            await statusStore.deleteExistingStatus(statusToDelete.value);
            toast.add({
              severity: 'success',
              summary: t('userInterface.contentProjects.project_id.toastStatusDel.summary'),
              detail: t('userInterface.contentProjects.project_id.toastStatusDel.detail'),
            
              life: 3000
            });
            statuses.value = statusStore.allStatuses;
          } catch (error) {
            toast.add({
              severity: 'error',
              summary: 'Erreur',
              detail: 'Impossible de supprimer le statut',
              life: 3000
            });
          } finally {
            cancelDeleteStatus();
          }
        }
      };

      const cancelDeleteStatus = () => {
        showDeleteStatusModal.value = false;
        statusToDelete.value = null;
      };

      const confirmDeleteTask = async () => {
        if (taskToDelete.value) {
          try {
            await taskStore.deleteExistingTask(taskToDelete.value);
            toast.add({
              severity: 'success',
              summary: t('userInterface.contentProjects.project_id.toastTaskDel.summary'),
              detail: t('userInterface.contentProjects.project_id.toastTaskDel.detail'),
              life: 3000
            });
          } catch (error) {
            toast.add({
              severity: 'error',
              summary: 'Erreur',
              detail: 'Impossible de supprimer la tâche',
              life: 3000
            });
          } finally {
            cancelDeleteTask();
          }
        }
      };

      const cancelDeleteTask = () => {
        showDeleteTaskModal.value = false;
        taskToDelete.value = null;
      };

      // Gestion du modal de détails
      const viewTaskDetails = (task) => {
        selectedTask.value = task;
        showTaskDetailsModal.value = true;
      };

      const closeTaskDetailsModal = () => {
        showTaskDetailsModal.value = false;
        selectedTask.value = null;
      };

      const getStatusName = (statusId) => {
        const status = statuses.value.find(s => s.id === statusId);
        return status ? status.status_name : 'Non défini';
      };

      const formatDate = (dateString) => {
        if (!dateString) return 'Non définie';
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      };

      // Gestion du drag and drop
      const isDragging = ref(false);
      
      const onTaskEnd = async (event) => {
        if (isDragging.value) return; // Éviter les appels multiples
        isDragging.value = true;
        
        const { item, newIndex, oldIndex, to, from } = event;
        const taskId = parseInt(item.dataset.id);
        const statusId = parseInt(to.closest('.shrink-0').dataset.statusId);
        const oldStatusId = parseInt(from.closest('.shrink-0').dataset.statusId);
        
        // Si la position n'a pas changé, ne pas faire d'appel API
        if (newIndex === oldIndex) {
          isDragging.value = false;
          return;
        }

        // Pour les réorganisations dans la même colonne, utiliser la nouvelle position
        const position = newIndex + 1;

        try {
          await taskPositionService.updateTaskPosition(taskId, statusId, position);
          
          // Pour les réorganisations dans le même statut, utiliser la mise à jour locale
          if (oldStatusId === statusId) {
            // Mettre à jour localement la tâche
            const taskIndex = taskStore.tasks.findIndex(t => t.id === taskId);
            if (taskIndex !== -1) {
              taskStore.tasks[taskIndex] = {
                ...taskStore.tasks[taskIndex],
                status_id: statusId,
                position: position
              };
            }
            console.log(`Mise à jour locale de la tâche ${taskId} à la position ${position}`);
          } else {
            // Pour les déplacements entre statuts, utiliser le rechargement sélectif
            await taskStore.refreshTasksByStatus(statusId, taskId, oldStatusId);
          }
          
        } catch (error) {
          console.error('Erreur lors du déplacement:', error);
          toast.add({
            severity: 'error',
            summary: 'Erreur',
            detail: 'Impossible de mettre à jour la position',
            life: 3000
          });
          
          // Recharger uniquement les tâches du statut affecté pour annuler le changement visuel
          await taskStore.refreshTasksByStatus(statusId, taskId, oldStatusId);
        } finally {
          isDragging.value = false;
        }
      };

      const onTaskAdd = async (event) => {
        if (isDragging.value) return; // Éviter les appels multiples
        isDragging.value = true;
        
        const { item, to, from } = event;
        const taskId = parseInt(item.dataset.id);
        const statusId = parseInt(to.closest('.shrink-0').dataset.statusId);
        const oldStatusId = from ? parseInt(from.closest('.shrink-0').dataset.statusId) : null;
        
        // Récupérer toutes les tâches dans le nouveau statut pour calculer la position
        const tasksInStatus = tasksByStatus.value[statusId] || [];
        const position = tasksInStatus.length + 1; // Mettre à la fin de la colonne

        try {
          await taskPositionService.updateTaskPosition(taskId, statusId, position);
          
          // Recharger uniquement les tâches du statut affecté
          await taskStore.refreshTasksByStatus(statusId, taskId, oldStatusId);
          
        } catch (error) {
          console.error('Erreur lors du déplacement:', error);
          toast.add({
            severity: 'error',
            summary: 'Erreur',
            detail: 'Impossible de déplacer la tâche',
            life: 3000
          });
          
          // Recharger uniquement les tâches du statut affecté pour annuler le changement visuel
          await taskStore.refreshTasksByStatus(statusId, taskId, oldStatusId);
        } finally {
          isDragging.value = false;
        }
      };

      onMounted(() => {
        loadProjectData();
      });

      return {
        project,
        statuses,
        tasksByStatus,
        getTasksByStatus,
        getATfaireStatusId,
        showStatusModal,
        showTaskModal,
        showTaskDetailsModal,
        editingStatus,
        editingTask,
        selectedTask,
        statusForm,
        taskForm,
        saveStatus,
        editStatus,
        deleteStatus,
        closeStatusModal,
        createTask,
        editTask,
        deleteTask,
        closeTaskModal,
        viewTaskDetails,
        closeTaskDetailsModal,
        getStatusName,
        formatDate,
        onTaskEnd,
        onTaskAdd,
        showDeleteStatusModal,
        showDeleteTaskModal,
        statusToDelete,
        taskToDelete,
        confirmDeleteStatus,
        cancelDeleteStatus,
        confirmDeleteTask,
        cancelDeleteTask,
        t
      };
    }
  };
  </script>