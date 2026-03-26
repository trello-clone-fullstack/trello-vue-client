<template>
    <aside class="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 shadow-lg z-20 border-r border-gray-200 dark:border-gray-700">
        <div class="p-4">
            <!-- <h2 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Menu</h2> -->
            <h1 class="text-2xl font-bold text-blue-700 dark:text-blue-400 pb-3">Trello Clone</h1>

            <nav class="space-y-2">
                <SidebarLink to="/home" :label="t('userInterface.sidebar.home')" />
                <SidebarLink to="/projects" :label="t('userInterface.sidebar.projects')" />
                <SidebarLink to="/statistics" :label="t('userInterface.sidebar.statistics')" />
            </nav>
        </div>
    </aside>
</template>

<script setup>
import SidebarLink from '@/components/ui/SidebarLink.vue'
import { useUserStore } from '@/stores/authStore.js';
import { useI18n } from 'vue-i18n';

const { t } = useI18n()
</script>

<style scoped>
/* Animation des liens */
.router-link-active {
    background-color: rgb(239 246 255);
    color: rgb(37 99 235);
}

/* Effet de survol des icônes */
.group:hover svg {
    transform: scale(1.05);
    transition: transform 0.2s ease;
}
</style>
