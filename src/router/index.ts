import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";

import HomeView from "@views/lift/HomeView.vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: HomeView,
  },
  {
    path: "/sso",
    component: () => import("@views/auth/SSOView.vue"),
  },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

console.log(import.meta.env.BASE_URL);
console.log(import.meta.env.DEV);
console.log(import.meta.env.MODE);
