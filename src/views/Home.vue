<template>
    <div class="min-h-screen bg-gradient-to-br bg-gray-50 dark:bg-gray-900 ">
        <div class="container mx-auto px-4 py-16">
            <div class="text-center">
                <h1 class="text-5xl font-bold text-gray-800 mb-6 dark:text-gray-200">
                    {{ t('userInterface.contentHome.title') }}
                </h1>
                <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto dark:text-gray-200">
                    {{ t('userInterface.contentHome.subtitle') }}

                </p>
                
                <div class="grid md:grid-cols-3 gap-8 mt-12 max-w-4xl mx-auto">
                    <FeatureCard
                        :title="t('userInterface.contentHome.featureCard1.title')"
                        :description="t('userInterface.contentHome.featureCard1.description')"
                    />
                    
                    <FeatureCard
                        :title="t('userInterface.contentHome.featureCard2.title')"
                        :description="t('userInterface.contentHome.featureCard2.description')"
                    />
                    
                    <FeatureCard
                        :title="t('userInterface.contentHome.featureCard3.title')"
                        :description="t('userInterface.contentHome.featureCard3.description')"
                    />
                </div>
                
                <div class="mt-12">
                    <Button @click="$router.push('/projects')" variant="primary" size="medium">
                        {{ t('userInterface.contentHome.button') }}
                        <template #icon>
                            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                            </svg>
                        </template>
                    </Button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useUserStore } from '@/stores/authStore.js'
import FeatureCard from '@/components/ui/FeatureCard.vue'
import Button from '@/components/ui/Button.vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const userStore = useUserStore()
const router = useRouter()
</script>

<style scoped>
</style>
