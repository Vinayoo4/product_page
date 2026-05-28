<template>
  <div class="w-full max-w-4xl bg-white rounded-xl shadow-lg p-6">
    <h2 class="text-2xl font-bold mb-6 text-primary">Emojify Snippets</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Original Text</label>
        <textarea
          v-model="inputText"
          class="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary font-mono text-sm resize-none"
          placeholder="Paste your technical snippet or notes here..."
        ></textarea>
        <button
          @click="transformText"
          class="mt-4 w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none transition-colors disabled:opacity-50"
          :disabled="!inputText || loading"
        >
          {{ loading ? 'Emojifying...' : 'Emojify Text 🚀' }}
        </button>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Emojified Output</label>
        <div class="relative">
          <textarea
            v-model="outputText"
            readonly
            class="w-full h-64 p-4 bg-gray-50 border border-gray-300 rounded-lg font-mono text-sm resize-none"
            placeholder="Result will appear here..."
          ></textarea>
          <button
            v-if="outputText"
            @click="copyToClipboard"
            class="absolute top-2 right-2 bg-white text-gray-700 border border-gray-300 p-2 rounded hover:bg-gray-100 shadow-sm text-xs flex items-center gap-1"
          >
            <span v-if="copied">Copied!</span>
            <span v-else>Copy</span>
          </button>
        </div>

        <div v-if="error" class="mt-4 text-red-500 text-sm">
          {{ error }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { localStore } from '../../services/localStore';
import { v4 as uuidv4 } from 'uuid';

const authStore = useAuthStore();
const inputText = ref('');
const outputText = ref('');
const loading = ref(false);
const error = ref('');
const copied = ref(false);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const transformText = async () => {
  if (!inputText.value) return;
  loading.value = true;
  error.value = '';

  try {
    const res = await fetch(`${API_URL}/emojify/transform`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authStore.token}`
      },
      body: JSON.stringify({ text: inputText.value })
    });

    if (!res.ok) throw new Error('Network error');

    const data = await res.json();
    outputText.value = data.transformation.emojified_output;

  } catch (err: any) {
    try {
      const rulesRes = await fetch('/seed/emoji_rules.json');
      const rules = await rulesRes.json();

      let result = inputText.value;
      const sortedRules = [...rules].sort((a: any, b: any) => b.keyword.length - a.keyword.length);

      for (const rule of sortedRules) {
        const regex = new RegExp(`\\b${rule.keyword}\\b`, 'gi');
        result = result.replace(regex, (match) => {
          const emoji = rule.emojis[Math.floor(Math.random() * rule.emojis.length)];
          return rule.fallback_strategy === 'replace' ? emoji : `${match} ${emoji}`;
        });
      }

      outputText.value = result;

      if (authStore.user) {
        await localStore.saveOfflineTransformation({
          id: `tx_local_${uuidv4()}`,
          user_id: authStore.user.id,
          original_text: inputText.value,
          emojified_output: result,
          timestamp: Date.now(),
          is_synced: false
        });
      }
      error.value = 'Offline mode: Result generated locally and saved to sync queue.';
    } catch (offlineErr) {
      error.value = 'Failed to generate output offline. Please ensure rules are cached.';
    }
  } finally {
    loading.value = false;
  }
};

const copyToClipboard = () => {
  if (!outputText.value) return;
  navigator.clipboard.writeText(outputText.value).then(() => {
    copied.value = true;
    setTimeout(() => { copied.value = false; }, 2000);
  });
};
</script>
