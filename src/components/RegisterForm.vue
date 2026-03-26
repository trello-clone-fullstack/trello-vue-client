
<template>
    <div class="min-h-screen  flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 w-full max-w-md border border-gray-200 dark:border-gray-700">
            <div class="text-center mb-8">
                <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-2">{{ t('formRegister.title') }}</h1>

                <p class="text-gray-600 dark:text-gray-300">{{ t('formRegister.subtitle') }}</p>
            </div>
            
            <Toast />

            <Form v-slot="$form" :initialValues :resolver :validateOnValueUpdate="false" :validateOnBlur="true" @submit="onFormSubmit" class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div class="space-y-2 relative">
                        <div class="relative">
                            <InputText name="lastname" type="text" :placeholder="t('placeholderRegister.name')"  fluid class="pr-10 dark:bg-black dark:text-white dark:border-gray-500" />
                            <UserIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500 pointer-events-none" />
                        </div>
                        <Message v-if="$form.lastname?.invalid" severity="error" size="small" variant="simple">{{ $form.lastname.error.message }}</Message>
                    </div>
                    <div class="space-y-2 relative">
                        <div class="relative">
                            <InputText name="firstname" type="text" :placeholder="t('placeholderRegister.subname')" fluid class="pr-10 dark:bg-black dark:text-white dark:border-gray-500" />
                            <UserIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500 pointer-events-none" />
                        </div>
                        <Message v-if="$form.firstname?.invalid" severity="error" size="small" variant="simple">{{ $form.firstname.error.message }}</Message>
                    </div>
                </div>
                <div class="space-y-2 relative">
                    <div class="relative">
                        <InputText name="email" type="email" :placeholder="t('placeholderRegister.email')" fluid class="pr-10 dark:bg-black dark:text-white dark:border-gray-500" />
                        <MailIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500 pointer-events-none" />
                    </div>
                    <Message v-if="$form.email?.invalid" severity="error" size="small" variant="simple">{{ $form.email.error.message }}</Message>
                </div>
                <div class="space-y-2 relative">
                    <div class="relative">
                        <InputText name="password" :type="showPassword ? 'text' : 'password'" :placeholder="t('placeholderRegister.password')" fluid class="pr-10 dark:bg-black dark:text-white dark:border-gray-500" />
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
                <div class="space-y-2 relative">
                    <div class="relative">
                        <InputText name="password_confirmation" :type="showConfirmPassword ? 'text' : 'password'" :placeholder="t('placeholderRegister.password_confirmation')" fluid class="pr-10 dark:bg-black dark:text-white dark:border-gray-500" />
                        <button 
                            type="button" 
                            @click="toggleConfirmPassword" 
                            class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 focus:outline-none"
                        >
                            <EyeIcon v-if="showConfirmPassword" />
                            <ViewPassword v-else />
                        </button>
                    </div>
                    <Message v-if="$form.password_confirmation?.invalid" severity="error" size="small" variant="simple">{{ $form.password_confirmation.error.message }}</Message>
                </div>
                <div class="flex justify-end">
                    <Button type="submit" severity="primary" :label="t('formRegister.buttonRegister')" class="bg-blue-600! text-white! border-blue-600! hover:bg-blue-700! !justity-end" />
                </div>
            </Form>
            
            <div class="mt-6 text-center">
                <p class="text-gray-600 dark:text-gray-300">{{ t('formRegister.closetitle') }}
                    <router-link to="/login" class="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-semibold cursor-pointer ">{{ t('formRegister.linkLogin') }}</router-link>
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
import UserIcon from '@/components/icons/UserIcon.vue';
import MailIcon from '@/components/icons/MailIcon.vue';
import { useUserStore } from '@/stores/authStore.js';
import { useRouter } from 'vue-router';
import ViewPassword from './icons/HiddenIcon.vue';
import EyeIcon from './icons/EyeIcon.vue';
import { $t } from '@primeuix/themes';
import { useI18n } from 'vue-i18n'

const { t } = useI18n()





const toast = useToast();
const router = useRouter();
const userStore = useUserStore();

const showPassword = ref(false);
const showConfirmPassword = ref(false);

const togglePassword = () => {
    showPassword.value = !showPassword.value;
};

const toggleConfirmPassword = () => {
    showConfirmPassword.value = !showConfirmPassword.value;
};

const initialValues = ref({
    lastname: '',
    firstname: '',
    email: '',
    password: '',
    password_confirmation: '',


});

const resolver = ({ values }) => {
    const errors = {};

    if (!values.lastname) {
        errors.lastname = [{ message: t('errorFormRegister.lastnameRequired') }];
    }

    if (!values.firstname) {
        errors.firstname = [{ message: t('errorFormRegister.firstnameRequired') }];
    }
    if (!values.password) {
            errors.password = [{ message: t('errorFormRegister.passwordRequired') }];
        }
    if (values.password !== values.password_confirmation) {
        
    }
    if (!values.email) {
        errors.email = [{ message: t('errorFormRegister.emailRequired') }];
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
        errors.email = [{ message: t('errorFormRegister.emailInvalid') }];
    }

    



    return {
        errors
    };
};


const onFormSubmit = async (event) => {
    console.log('onFormSubmit appelé, event:', event);
    const valid = event.valid;
    const values = {
        firstname: event.states.firstname.value,
        lastname: event.states.lastname.value,
        email: event.states.email.value,
        password: event.states.password.value,
        password_confirmation: event.states.password_confirmation.value
    };
    
    console.log('valid:', valid, 'values:', values);
    
    if (valid) {
        try {
            console.log('Appel registerUser...');
            await userStore.registerUser(values);
            
            console.log('Register réussi, redirection...');
            toast.add({ 
                severity: 'success', 
                summary: t('toastRegister.summary'), 
                detail: t('toastRegister.detail'), 
                life: 3000 
            });
            setTimeout(() => {
                router.push('/login');
            }, 2000);
        } catch (error) {
            console.error('Erreur dans RegisterForm:', error);
            toast.add({ 
                severity: 'error', 
                summary: 'Erreur d\'inscription', 
                detail: error.response?.data?.message || 'L\'inscription a échoué',
                life: 5000 
            });
        }
    }
}


</script>
