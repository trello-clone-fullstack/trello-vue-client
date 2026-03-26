<template>
    <div class="min-h-screen bg-gray-50  dark:bg-gray-900">
        <div class="container mx-auto px-4 py-8">
            <div class="mb-8">
                <h1 class="text-3xl font-bold text-gray-800 dark:text-gray-300">{{t('userInterface.contentStatistics.title')}}</h1>
                <p class="text-gray-600 mt-2 dark:text-gray-300">{{t('userInterface.contentStatistics.subtitle')}}</p>
            </div>

            <!-- Cartes de statistiques -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    icon="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    color="blue"
                    :title="t('userInterface.contentStatistics.cardtotal')"
                    :value="statisticsStore.totalProjects"
                />

                <StatCard
                    icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    color="green"
                    :title="t('userInterface.contentStatistics.cardcompleted')"
                    :value="statisticsStore.completedTasks"
                />

                <StatCard
                    icon="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    color="yellow"
                    :title="t('userInterface.contentStatistics.cardpending')"
                    :value="statisticsStore.inProgressTasks"
                />

                <StatCard
                    icon="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
                    color="green"
                    :title="t('userInterface.contentStatistics.cardproductivity')"
                    :value="`${statisticsStore.productivityRate}%`"
                />
            </div>

            <!-- Graphiques -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div class="bg-white rounded-lg shadow p-6  dark:bg-gray-800">
                    <h2 class="text-lg font-semibold mb-4 dark:text-gray-300">{{ t('userInterface.contentStatistics.repartionTasks') }}</h2>
                    <div class="space-y-3">
                        <div v-for="status in statisticsStore.tasksByStatus" :key="status.id" class="flex items-center justify-between">
                            <span class="text-sm text-gray-600 dark:text-gray-300">{{ status.name }}</span>
                            <div class="flex items-center">
                                <ProgressBar 
                                    :value="statisticsStore.totalTasks > 0 ? status.count : 0"
                                    :max="statisticsStore.totalTasks"
                                    :color="status.color || '#6B7280'"
                                    :height="8"
                                    class="mr-3 w-32 dark:text-gray-300"
                                />
                                <span class="text-sm font-medium dark:text-gray-300">{{ status.count }}</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <!-- Statistiques par projet -->
            <div class="mt-8">
                <h2 class="text-xl font-semibold mb-4 dark:text-gray-300">{{ t('userInterface.contentStatistics.statisticsByProject.title') }}</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div v-for="project in statisticsStore.projectStatistics" :key="project.id" class="bg-white rounded-lg shadow p-6 dark:bg-gray-800 dark:text-gray-300">
                        <h3 class="font-semibold mb-3">{{ project.name }}</h3>
                        <div class="space-y-2">
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-600 dark:text-gray-300">{{ t('userInterface.contentStatistics.statisticsByProject.total_tasks') }}:</span>
                                <span class="font-medium dark:text-gray-300">{{ project.totalTasks }}</span>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-600 dark:text-gray-300">{{ t('userInterface.contentStatistics.statisticsByProject.completed_tasks') }}:</span>
                                <span class="font-medium dark:text-gray-300">{{ project.completedTasks }}</span>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-600 dark:text-gray-300">{{ t('userInterface.contentStatistics.statisticsByProject.productivity_project') }}:</span>
                                <span class="font-medium dark:text-gray-300">{{ project.productivity }}%</span>
                            </div>
                            <div class="mt-3">
                                <ProgressBar 
                                    :value="project.productivity"
                                    :max="100"
                                    :color="project.productivity < 50 ? '#ef4444' : project.productivity < 80 ? '#f7dc6f' : '#10b981'"
                                    :height="8"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Message de productivité maximale -->
            <Alert 
                v-if="statisticsStore.isAllTasksCompleted()" 
                type="success"
                :title="t('userInterface.contentStatistics.alert.title')"
                :message="t('userInterface.contentStatistics.alert.message')"
                class="mt-8"
            />
        </div>
    </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useStatisticsStore } from '@/stores/statisticsStore.js'
import { useUserStore } from '@/stores/authStore.js'
import StatCard from '@/components/ui/StatCard.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import Alert from '@/components/ui/Alert.vue'

import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const userStore = useUserStore()
const statisticsStore = useStatisticsStore()

onMounted(async () => {
    try {
        await statisticsStore.refreshStatistics()
    } catch (error) {
        console.error('Erreur lors du chargement des statistiques:', error)
    }
})
</script>

<style scoped>
</style>
