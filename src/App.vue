

<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <HeaderTrello />
    <main class="flex-1">
      <div v-if="route.meta.layout === 'SidebarLayout'">
        <div :class="layout.class">
          <LogoutLayout />
          <SidebarLayout />
        </div>
      </div>
      
      <div v-else>
        <component :is="layout">
          <router-view />
        </component>
      </div>
    </main>
  </div>
</template>
<script setup>
import { RouterLink, RouterView } from 'vue-router';
import HeaderTrello from '@/components/Reusable/HeaderTrello.vue';

import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SidebarLayout from '@/layouts/SidebarLayout.vue'
import LogoutLayout from '@/layouts/LogoutLayout.vue'

const route = useRoute()

const layout = computed(() => {
  if (route.meta.layout === 'SidebarLayout') {
    return {
      component: 'div',
      class: 'min-h-screen bg-white dark:bg-gray-900 relative'
    }
  }
  return 'div'
})
</script>

<style scoped>

</style>
