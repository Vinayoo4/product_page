<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <nav class="bg-white shadow-sm p-4 flex justify-between items-center" v-if="authStore.isAuthenticated">
      <div class="font-bold text-xl text-primary">InspoMoji</div>
      <div class="flex gap-4">
        <router-link to="/inspo" class="text-gray-600 hover:text-primary">InspoAlert</router-link>
        <router-link to="/emojify" class="text-gray-600 hover:text-primary">Emojify</router-link>
        <button @click="logout" class="text-red-500 hover:text-red-700">Logout</button>
      </div>
    </nav>
    <main class="flex-grow flex items-center justify-center p-4">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from './stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const logout = () => {
  authStore.logout()
  router.push('/auth')
}
</script>
