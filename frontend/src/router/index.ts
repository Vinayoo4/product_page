import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/inspo'
  },
  {
    path: '/auth',
    name: 'Auth',
    component: () => import('../features/auth/AuthForm.vue')
  },
  {
    path: '/inspo',
    name: 'InspoAlert',
    component: () => import('../features/product/InspoCard.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/emojify',
    name: 'Emojify',
    component: () => import('../features/product/EmojifyForm.vue'),
    meta: { requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/auth');
  } else if (to.path === '/auth' && authStore.isAuthenticated) {
    next('/inspo');
  } else {
    next();
  }
});

export default router;
