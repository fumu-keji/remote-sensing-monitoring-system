import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/AsideSkeleton.vue"),
    redirect: { name: "ResourceChangeDetection" },
    children: [
      {
        path: "ResourceChangeDetection",
        name: "ResourceChangeDetection",
        meta: { activeMenuIndex: "ResourceChangeDetection"},
        component: () => import("@/views/business/ResourceChangeDetection/ResourceChangeDetection.vue"),
      },
      {
        path: "LawEnforcementSupervision",
        name: "LawEnforcementSupervision",
        meta: { activeMenuIndex: "LawEnforcementSupervision"},
        component: () => import("@/views/business/LawEnforcementSupervision/LawEnforcementSupervision.vue"),
      },
      {
        path: "EcologicalStatus",
        name: "EcologicalStatus",
        meta: { activeMenuIndex: "EcologicalStatus"},
        component: () => import("@/views/business/EcologicalStatus/EcologicalStatus.vue"),
      },
      {
        path: "AnalysisAssessment",
        name: "AnalysisAssessment",
        meta: { activeMenuIndex: "AnalysisAssessment"},
        component: () => import("@/views/business/AnalysisAssessment/AnalysisAssessment.vue"),
      },
      {
        path: "DecisionSupport",
        name: "DecisionSupport",
        meta: { activeMenuIndex: "DecisionSupport"},
        component: () => import("@/views/business/DecisionSupport/DecisionSupport.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
