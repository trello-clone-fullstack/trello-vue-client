<template>
        <header class="bg-gray-50 dark:bg-gray-900  border-gray-200 dark:border-gray-700">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <nav class="flex space-x-4 items-center">
                <h1 class="text-2xl font-bold text-blue-700 dark:text-blue-400">Trello Clone</h1>
                </nav>
                <div v-if="!userStore.isLoggedIn" class="flex space-x-4 items-center">
                        <RouterLink to="/register" class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium justify-end cursor-pointer ">{{ t('header.linkRegister') }}</RouterLink>
                        <RouterLink to="/login" class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium">{{ t('header.linkLogin') }}</RouterLink>
                    <DarkMode/>
                    <select v-model="$i18n.locale" 
                        @change="changeLocale($event.target.value)" 
                        :value="locale"
                        class="appearance-none bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg  pt-0.5 pb-0.5  p-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none  cursor-pointer shadow-sm hover:shadow-md ">
                    <option value="en" class="py-2">🇺🇸 EN</option>
                    <option value="fr" class="py-2">🇫🇷 FR </option>
                    </select>
                </div>
                    
                </div>
            </div>
        </header>
</template>

<script setup>
import { useUserStore } from '@/stores/authStore.js';
import { useI18n } from 'vue-i18n'
import DarkMode from '../DarkMode.vue';

const userStore = useUserStore();
const { t } = useI18n()



const { locale } = useI18n({ useScope: 'global' });

const changeLocale = (lang) => {
    // Sauvegarder la langue dans localStorage
    localStorage.setItem('lang', lang);
    
    // Appliquer immédiatement le changement de locale
    locale.value = lang;
    
    // Optionnel: recharger la page pour s'assurer que tout est traduit
    // window.location.reload();
}
    
</script>