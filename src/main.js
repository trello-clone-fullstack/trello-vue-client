import './assets/style.css'
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import ToastService from 'primevue/toastservice';
import { createPinia } from 'pinia'


import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import { createI18n } from 'vue-i18n'
import en from './i18n/locales/en.json'
import fr from './i18n/locales/fr.json'

const messages = { en, fr }

const browserLocale = navigator.language.split('-')[0]

const savedLocale = localStorage.getItem('lang');

    const defaultLocale = 
    savedLocale && messages[savedLocale] 
        ? savedLocale 
        : browserLocale && messages[browserLocale] 
        ? browserLocale 
        : 'en'   
        
    localStorage.setItem('lang', defaultLocale);   
    

const i18n = createI18n({
    legacy: false,
    locale: defaultLocale,
    fallbackLocale: 'fr',
    messages: {
        en:en
        ,
        fr: fr
    }
    })

const pinia = createPinia()
const app = createApp(App)
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: false,
            cssLayer: false
        }
    }
});
app.use(ToastService);
app.use(router);
app.use(pinia);
app.use(i18n)

app.mount('#app')