<template>
    <button @click="toggleDrawer" 
            class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-200 relative z-40 cursor-pointer">
        <span class="text-white text-sm font-semibold">
            {{ userInitial }}
        </span>
    </button>

    <div v-if="isDrawerOpen" 
                @click="closeDrawer"
                class="fixed inset-0 bg-black/30 backdrop-blur-none bg-opacity-50 z-40 transition-opacity duration-200">
    </div>

    <div v-if="isDrawerOpen" 
            class="fixed top-0 right-0 h-1/5 w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out rounded-3xl m-10 dark:bg-gray-900">
        
        <div class="p-4 border-b border-gray-200">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer">
                        <span class="text-white text-sm font-semibold">
                            {{ userInitial }}
                        </span>
                    </div>
                    <div>
                        <p class="text-sm font-medium text-gray-900 dark:text-gray-300">{{ userName }}</p>
                        <p class="text-xs text-gray-500 dark:text-gray-300">{{ userEmail }}</p>
                    </div>
                </div>
                <button @click="closeDrawer" 
                        class="p-1 hover:bg-gray-100 rounded-lg transition-colors duration-200 cursor-pointer dark:bg-gray-300">
                    <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
        </div>

        <div class="py-1">
            <button @click="handleLogout" 
                    class="w-full flex items-center space-x-3 px-4 py-2 text-sm text-red-600 dark:text-red-300 dark:hover:bg-gray-800 rounded-lg hover:bg-red-50 transition-colors duration-200 cursor-pointer">
                <LogoutIcon class="w-4 h-4" />
                <span>{{ t('userInterface.layoutLogout.button') }}</span>
            </button>
        </div>
    </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue';
import { useUserStore } from '@/stores/authStore.js';
import { useRouter } from 'vue-router';
import LogoutIcon from '@/components/icons/LogoutIcon.vue';
import { useI18n } from 'vue-i18n';



export default {
    name: 'UserDrawer',
    components: {
        LogoutIcon
    },
    setup() {
        const userStore = useUserStore();
        const router = useRouter();
        const isDrawerOpen = ref(false);
        const { t } = useI18n()



        const userName = computed(() => userStore.userName);
        const userEmail = computed(() => userStore.userEmail);
        const userInitial = computed(() => {
            const name = userName.value;
            return name ? name.charAt(0).toUpperCase() : 'U';
        });

        const toggleDrawer = () => {

            isDrawerOpen.value = !isDrawerOpen.value;

        };

        const closeDrawer = () => {
            isDrawerOpen.value = false;
        };

        const handleLogout = async () => {
            try {
                closeDrawer();
                await userStore.logoutUser();
                setTimeout(() => {
                    router.push('/login');
                }, 1000);
            } catch (error) {
                console.error('Erreur de déconnexion:', error);
            }
        };

        onMounted(() => {
            userStore.initializeAuth();
        });


        return {
            isDrawerOpen,
            toggleDrawer,
            closeDrawer,
            handleLogout,
            userName,
            userEmail,
            userInitial,
            t
        };
    }
};
</script>