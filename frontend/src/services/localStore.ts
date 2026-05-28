import type { TransformationHistory } from '../../../shared/types/emoji';

const OFFLINE_SYNC_QUEUE = 'inspo_offline_sync_queue';

export const localStore = {
  async saveOfflineTransformation(tx: TransformationHistory) {
    const queueJson = localStorage.getItem(OFFLINE_SYNC_QUEUE);
    const queue: TransformationHistory[] = queueJson ? JSON.parse(queueJson) : [];
    queue.push(tx);
    localStorage.setItem(OFFLINE_SYNC_QUEUE, JSON.stringify(queue));
  },

  async getOfflineQueue(): Promise<TransformationHistory[]> {
    const queueJson = localStorage.getItem(OFFLINE_SYNC_QUEUE);
    return queueJson ? JSON.parse(queueJson) : [];
  },

  async clearOfflineQueue() {
    localStorage.removeItem(OFFLINE_SYNC_QUEUE);
  },

  async syncWithServer(token: string, apiUrl: string) {
    const queue = await this.getOfflineQueue();
    if (queue.length === 0) return;

    try {
      const res = await fetch(`${apiUrl}/emojify/sync`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ transformations: queue })
      });

      if (res.ok) {
        await this.clearOfflineQueue();
      }
    } catch (err) {
      // Intentionally silent in production to avoid console noise on background task
    }
  }
};

window.addEventListener('online', () => {
  const token = localStorage.getItem('auth_token');
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
  if (token) {
    localStore.syncWithServer(token, apiUrl);
  }
});
