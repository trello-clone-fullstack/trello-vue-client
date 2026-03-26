<template>
  <div class="flex gap-4 overflow-x-auto pb-4 items-start">
    <div 
      v-for="status in statuses" 
      :key="status.id"
      :data-status-id="status.id"
      class="shrink-0 w-72 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 min-h-fit"
    >
      <!-- En-tête de la colonne -->
      <div class="p-4 border-b border-gray-200 dark:border-gray-600">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="w-3 h-3 rounded-full" :style="{ backgroundColor: status.color }"></div>
            <h3 class="font-medium text-gray-900 dark:text-white">{{ status.status_name }}</h3>
            <span class="text-sm text-gray-500 dark:text-gray-400">({{ getTasksByStatus(status.id).length }})</span>
          </div>
          <div v-if="editable" class="flex gap-1">
            <button @click="handleStatusEdit(status)" class="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded">
              <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
            <button @click="handleStatusDelete(status.id)" class="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded">
              <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Bouton créer tâche (uniquement pour "À faire") -->
      <div v-if="editable && status.status_name.toLowerCase().includes('faire')" class="p-3">
        <button @click="handleCreateTask(status.id)" 
                class="w-full border-2 border-dashed border-gray-300 dark:border-gray-500 rounded-lg p-3 text-gray-500 dark:text-gray-400 hover:border-gray-400 dark:hover:border-gray-300 hover:text-gray-600 dark:hover:text-gray-300 transition-colors flex items-center justify-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Créer une tâche
        </button>
      </div>

      <!-- Liste des tâches draggable -->
      <draggable 
        v-if="draggable"
        :list="tasksByStatus[status.id]" 
        :group="{ name: 'tasks', put: true, pull: true }"
        item-key="id"
        class="p-3 space-y-2 min-h-fit"
        @end="handleDragEnd"
        @add="handleDragAdd"
        ghost-class="opacity-50"
        chosen-class="scale-105"
        drag-class="rotate-2"
      >
        <template #item="{ element: task }">
          <div 
            :data-id="task.id"
            class="bg-white dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-sm transition-shadow cursor-pointer group"
            @click="handleTaskClick(task)">
            <div class="flex justify-between items-start">
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 dark:text-gray-300 text-sm">{{ task.task_name }}</h4>
              </div>
              <div v-if="editable" class="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button @click.stop="handleTaskEdit(task)" class="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded">
                  <svg class="w-3 h-3 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
                <button @click.stop="handleTaskDelete(task.id)" class="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded">
                  <svg class="w-3 h-3 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </template>
      </draggable>

      <!-- Liste des tâches statique (sans drag & drop) -->
      <div v-else class="p-3 space-y-2 min-h-fit">
        <div 
          v-for="task in tasksByStatus[status.id]" 
          :key="task.id"
          class="bg-white dark:bg-gray-900 dark:text-gray-300 p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-sm transition-shadow cursor-pointer group"
          @click="handleTaskClick(task)">
          <div class="flex justify-between items-start">
            <div class="flex-1">
              <h4 class="font-medium text-gray-900 dark:text-gray-300 text-sm ">{{ task.task_name }}</h4>
            </div>
            <div v-if="editable" class="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity ">
              <button @click.stop="handleTaskEdit(task)" class="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded">
                <svg class="w-3 h-3 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
              <button @click.stop="handleTaskDelete(task.id)" class="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded">
                <svg class="w-3 h-3 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import draggable from 'vuedraggable'

const props = defineProps({
  statuses: {
    type: Array,
    required: true
  },
  tasksByStatus: {
    type: Object,
    required: true
  },
  editable: {
    type: Boolean,
    default: true
  },
  draggable: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits([
  'task-click', 'task-edit', 'task-delete',
  'status-edit', 'status-delete', 'task-create',
  'task-move', 'task-reorder'
])

const getTasksByStatus = (statusId) => {
  return props.tasksByStatus[statusId] || []
}

const handleTaskClick = (task) => {
  emit('task-click', task)
}

const handleTaskEdit = (task) => {
  emit('task-edit', task)
}

const handleTaskDelete = (taskId) => {
  emit('task-delete', taskId)
}

const handleStatusEdit = (status) => {
  emit('status-edit', status)
}

const handleStatusDelete = (statusId) => {
  emit('status-delete', statusId)
}

const handleCreateTask = (statusId) => {
  emit('task-create', statusId)
}

const handleDragEnd = (event) => {
  emit('task-reorder', event)
}

const handleDragAdd = (event) => {
  emit('task-move', event)
}
</script>
