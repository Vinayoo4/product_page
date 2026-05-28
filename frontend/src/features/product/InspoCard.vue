<template>
  <div class="w-full max-w-lg">
    <div v-if="loading" class="text-center py-10">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
      <p class="mt-4 text-gray-600">Aligning your workspace...</p>
    </div>

    <div v-else-if="error" class="bg-red-50 text-red-600 p-4 rounded-lg">
      <p>{{ error }}</p>
      <button @click="fetchQuote" class="mt-2 text-sm underline">Try again</button>
    </div>

    <div v-else-if="quote" class="bg-white rounded-xl shadow-lg overflow-hidden">
      <div
        class="h-64 bg-cover bg-center relative"
        :style="{ backgroundImage: `url(${quote.image_url})` }"
      >
        <div class="absolute inset-0 bg-black bg-opacity-40"></div>
        <div class="absolute top-4 right-4 bg-white bg-opacity-90 px-3 py-1 rounded-full text-xs font-bold text-gray-800 uppercase tracking-wide">
          {{ quote.theme }}
        </div>
      </div>

      <div class="p-8">
        <blockquote class="text-2xl font-medium text-gray-900 mb-4 italic">
          "{{ quote.text }}"
        </blockquote>
        <div class="flex justify-between items-end">
          <div class="text-gray-600 font-medium">— {{ quote.author }}</div>
          <button
            @click="toggleFavorite"
            class="text-2xl hover:scale-110 transition-transform"
            :class="isFavorited ? 'text-red-500' : 'text-gray-300 hover:text-red-300'"
            :disabled="savingFav"
          >
            {{ isFavorited ? '❤️' : '🤍' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../../stores/auth';
import type { Quote } from '../../../../shared/types/quote';

const authStore = useAuthStore();
const quote = ref<Quote | null>(null);
const loading = ref(true);
const error = ref('');
const isFavorited = ref(false);
const savingFav = ref(false);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const fetchQuote = async () => {
  loading.value = true;
  error.value = '';

  try {
    const res = await fetch(`${API_URL}/quotes/daily`, {
      headers: { 'Authorization': `Bearer ${authStore.token}` }
    });

    if (!res.ok) throw new Error('Failed to load today\'s inspiration');

    const data = await res.json();
    quote.value = data.quote;

    await checkFavorite();
    localStorage.setItem('offline_daily_quote', JSON.stringify(data.quote));
  } catch (err: any) {
    const offlineQuote = localStorage.getItem('offline_daily_quote');
    if (offlineQuote) {
      quote.value = JSON.parse(offlineQuote);
      error.value = 'You are offline. Showing cached inspiration.';
    } else {
      error.value = err.message || 'Network error';
    }
  } finally {
    loading.value = false;
  }
};

const checkFavorite = async () => {
  if (!quote.value) return;
  try {
    const res = await fetch(`${API_URL}/quotes/favorites`, {
      headers: { 'Authorization': `Bearer ${authStore.token}` }
    });
    if (res.ok) {
      const data = await res.json();
      isFavorited.value = data.favorites.some((f: any) => f.favorite.target_id === quote.value?.id);
    }
  } catch (e) {
  }
};

const toggleFavorite = async () => {
  if (!quote.value || savingFav.value) return;
  savingFav.value = true;

  try {
    if (isFavorited.value) {
      await fetch(`${API_URL}/quotes/favorites/${quote.value.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${authStore.token}` }
      });
      isFavorited.value = false;
    } else {
      await fetch(`${API_URL}/quotes/favorites`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authStore.token}`
        },
        body: JSON.stringify({ quote_id: quote.value.id })
      });
      isFavorited.value = true;
    }
  } catch (err) {
  } finally {
    savingFav.value = false;
  }
};

onMounted(() => {
  fetchQuote();
});
</script>
