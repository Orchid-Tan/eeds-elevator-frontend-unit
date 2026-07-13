import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";
import { staticRoutes } from "./static-routes";

const constantRoutes: RouteRecordRaw[] = [
  {
    path: "/sso",
    component: () => import("@views/auth/SSOView.vue"),
  },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: staticRoutes.concat(constantRoutes),
});

// console.log(import.meta.env.BASE_URL);
// console.log(import.meta.env.DEV);
// console.log(import.meta.env.MODE);
