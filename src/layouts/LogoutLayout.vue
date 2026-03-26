    <template>
    <div class="fixed top-0 left-64 right-0 h-16 bg-white dark:bg-gray-800 shadow-sm z-30 border-b border-gray-200 dark:border-gray-700">
        <div class="h-full flex items-center justify-end px-6 space-x-3 ">
            <div class="relative space-x-3">
                <DarkMode class=""/>
                <select v-model="$i18n.locale" 
                        @change="changeLocale($event.target.value)" 
                        :value="locale"
                        class="appearance-none bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded pt-0.5 pb-0.5  p-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 focus:outline-none cursor-pointer shadow-sm hover:shadow-md ">
                        <option value="en" class="py-2">🇺🇸 EN</option>
                        <option value="fr" class="py-2">🇫🇷 FR </option>
                </select>
            </div>
            
            <UserDrawer />

            
            
        </div>
        
    </div>
    </template>

    <script>
    import { onMounted, computed } from 'vue';
    import { useUserStore } from '@/stores/authStore.js';
    import { useRouter } from 'vue-router';
    import LogoutIcon from '@/components/icons/LogoutIcon.vue';
    import UserDrawer from '@/components/UserDrawer.vue';
    import { useI18n } from 'vue-i18n'
import DarkMode from '@/components/DarkMode.vue';

    export default {
    name: 'LogoutLayout',
    components: {
        LogoutIcon,
        UserDrawer,
        DarkMode
    },
    setup() {
        const userStore = useUserStore();
        const router = useRouter();
        const { locale } = useI18n({ useScope: 'global' });


        const userName = computed(() => userStore.userName);
        const userEmail = computed(() => userStore.userEmail);
        const userInitial = computed(() => {
            const name = userName.value;
            return name ? name.charAt(0).toUpperCase() : 'U';
        });

        const handleLogout = async () => {
        try {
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


        const changeLocale = (lang) => {
            // Sauvegarder la langue dans localStorage
            localStorage.setItem('lang', lang);
            
            // Appliquer immédiatement le changement de locale
            locale.value = lang;
            
            // Optionnel: recharger la page pour s'assurer que tout est traduit
            // window.location.reload();
        }

        return {
        handleLogout,
        userName,
        userEmail,
        userInitial,
        changeLocale,
        locale
        };
    }
    }
    </script>