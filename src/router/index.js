import { createWebHistory, createRouter } from 'vue-router'
import { useUserStore } from '@/stores/authStore.js'

import RegisterForm from '@/components/RegisterForm.vue';
import LoginForm from '@/components/LoginForm.vue';
import Home from '@/views/Home.vue';
import Project from '@/views/project/Project.vue';
import Statistics from '@/views/Statistics.vue';

const routes = [
    { 
        path: '/',
        redirect: '/register'
    },
    { 
        path: '/register', 
        component: RegisterForm, 
        meta: { requiresGuest: true } 
    },
    { 
        path: '/login', 
        component: LoginForm, 
        meta: { requiresGuest: true } 
    },
    {
        path:'/home',
        component: Home,
        meta: { requiresAuth: true , layout: 'SidebarLayout'}
    },
    {
        path:'/projects', 
        component: Project, 
        meta: { requiresAuth: true , layout: 'SidebarLayout'}
    },
    {
        path:'/statistics',
        component: Statistics,
        meta: { requiresAuth: true , layout: 'SidebarLayout'}
    },
    {
        path:'/project/:id', 
        component: () => import('@/views/project/ProjectDetail.vue'), 
        meta: { requiresAuth: true , layout: 'SidebarLayout'}
    },
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})

// Navigation guard pour protéger les routes
router.beforeEach((to, from, next) => {
    const userStore = useUserStore()
    
    // Vérifier si l'utilisateur est authentifié
    const isAuthenticated = userStore.isAuthenticated
    
    
    if (to.meta.requiresAuth && !isAuthenticated) {
        next('/login')
        return
    }
    
    
    if (to.meta.requiresGuest && isAuthenticated) {
        next('/home')
        return
    }
    if (to.meta.requiresGuest && isAuthenticated) {
        next('/projects')
        return
    }
    if (to.meta.requiresGuest && isAuthenticated) {
        next('/statistics')
        return
    }


    next()
})