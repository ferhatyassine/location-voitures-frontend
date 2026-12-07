import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import AgenceList from "@/components/agences/AgenceList.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    // Agences (Yassine)
    {
      path: "/agences",
      name: "agence-list",
      component: AgenceList,
    },
    {
      path: "/agences/ajouter",
      name: "add-agence",
      component: () => import("@/components/agences/AddAgence.vue"),
    },
    {
      path: "/agences/:id/edit",
      name: "update-agence",
      component: () => import("@/components/agences/UpdateAgence.vue"),
    },
    {
      path: "/agences/:id/details",
      name: "agence-details",
      component: () => import("@/components/agences/AgenceDetails.vue"),
    },
  ],
});

export default router;
