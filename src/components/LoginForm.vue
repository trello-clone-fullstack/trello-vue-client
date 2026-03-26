

<template>
    <div class="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 w-full max-w-md border border-gray-200 dark:border-gray-700">
            <div class="text-center mb-8">
                <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-2">{{t('formLogin.title')}}</h1>
                <p class="text-gray-600 dark:text-gray-300">{{ t('formLogin.subtitle')}}</p>
            </div>
            
            <Toast />

            <Form v-slot="$form" :initialValues :resolver :validateOnValueUpdate="false" :validateOnBlur="true" @submit="onFormSubmit" class="space-y-6">
                <div class="space-y-2 relative">
                    <div class="relative">
                        <InputText name="email" type="email" :placeholder="t('placeholderLogin.email')" fluid class="pr-10 dark:bg-black dark:text-white dark:border-gray-500" />
                        <MailIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500 pointer-events-none" />
                    </div>
                    <Message v-if="$form.email?.invalid" severity="error" size="small" variant="simple">{{ $form.email.error.message }}</Message>
                </div>
                <div class="space-y-2 relative">
                    <div class="relative">
                        <InputText name="password" :type="showPassword ? 'text' : 'password'" :placeholder="t('placeholderLogin.password')" fluid class="pr-10 dark:bg-black dark:text-gray-400 dark:border-gray-500" />
                        <button 
                            type="button" 
                            @click="togglePassword" 
                            class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 focus:outline-none"
                        >
                            <EyeIcon v-if="showPassword" />
                            <ViewPassword v-else />
                        </button>
                    </div>
                    <Message v-if="$form.password?.invalid" severity="error" size="small" variant="simple">{{ $form.password.error.message }}</Message>
                </div>
                <div class="flex justify-end">
                    <Button type="submit" severity="primary" :label="t('formLogin.buttonLogin')" class="bg-blue-600! text-white! border-blue-600! hover:bg-blue-700!" />
                </div>
            </Form>
            
            <div class="mt-6 text-center">
                <p class="text-gray-600 dark:text-gray-300">{{ t('formLogin.closetitle') }}
                    <router-link to="/register" class="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold cursor-pointer ">{{ t('formLogin.linkRegister') }}</router-link>
                </p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useToast } from 'primevue/usetoast';
import { Form } from '@primevue/forms';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';
import Message from 'primevue/message';
import Toast from 'primevue/toast';
import { useRouter } from 'vue-router';
import MailIcon from '@/components/icons/MailIcon.vue';
import { useUserStore } from '@/stores/authStore.js';
import ViewPassword from './icons/HiddenIcon.vue';
import EyeIcon from './icons/EyeIcon.vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n()

const toast = useToast();
const router = useRouter();

const showPassword = ref(false);

const togglePassword = () => {
    showPassword.value = !showPassword.value;
};

const initialValues = ref({

    email: '',
    password: '',
    

});

const resolver = ({ values }) => {
    const errors = {};

    if (!values.email) {
        errors.email = [{ message: t('errorFormLogin.emailRequired') }];
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
        errors.email = [{ message: t('errorFormLogin.emailInvalid') }];
    }
    if (!values.password) {
            errors.password = [{ message: t('errorFormLogin.passwordRequired') }];
        }



    return {
        errors
    };
};


const onFormSubmit = async (event) => {
    const valid = event.valid;
    const values = {
        email: event.states.email.value,
        password: event.states.password.value
    };
    
    if (valid) {
        try {
            const userStore = useUserStore();
            await userStore.loginUser(values);
            
            toast.add({ 
                severity: 'success', 
                summary: t('toastLogin.summary'), 
                life: 3000 
            });
            setTimeout(() => {
                router.push('/home');
            }, 1000);
        } catch (error) {
            toast.add({ 
                severity: 'error', 
                summary: 'Erreur de connexion', 
                detail: error.response?.data?.message || 'Identifiants incorrects',
                life: 5000 
            });
        }
    }
}


</script>
