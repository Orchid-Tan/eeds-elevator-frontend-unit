import type { RouteRecordRaw } from "vue-router";

export const staticRoutes: RouteRecordRaw[] = [
  {
    path: "/",
    component: () => import("@/layouts/AppLayout.vue"),
    redirect: "/unit",
    children: [
      {
        path: "unit",
        name: "UnitInfo",
        component: () => import("@/views/unit/UnitInfoView.vue"),
        meta: { title: "企业信息" },
      },
      {
        path: "elevator",
        name: "ElevatorOverview",
        component: () => import("@/views/elevator/ElevatorOverviewView.vue"),
        meta: { title: "电梯总况" },
      },
      {
        path: "contract",
        name: "MaintenanceContract",
        component: () => import("@/views/contract/MaintenanceContractView.vue"),
        meta: { title: "维保合同" },
      },
    ],
  },
];
