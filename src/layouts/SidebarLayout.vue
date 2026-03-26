    <template>
    <div class="flex">
        <Sidebar />
        <main class="flex-1 pl-64">
            <router-view />
        </main>
    </div>
    </template>

    <script>
    import Sidebar from '@/components/Sidebar.vue'
    export default { components: { Sidebar  } }
    </script>