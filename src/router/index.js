import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import AgenceList from "@/components/agences/AgenceList.vue";
import { useUserStore } from "../stores/userStore";
 
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    // Connexion (Delon)
    {
      path: "/connexion",
      name: "connexion",
      component: () => import("@/views/LoginView.vue"),
    },
    {
      path: "/inscription",
      name: "inscription",
      component: () => import("@/views/RegisterView.vue"),
    },
    {
      path: "/roles",
      name: "role-list",
      component: () => import("@/components/roles/RoleList.vue"),
      meta: { roles: ["admin"] },
    },
    {
      path: "/roles/ajouter",
      name: "add-role",
      component: () => import("@/components/roles/AddRole.vue"),
      meta: { roles: ["admin"] },
    },
    {
      path: "/roles/:id/edit",
      name: "update-role",
      component: () => import("@/components/roles/UpdateRole.vue"),
      meta: { roles: ["admin"] },
    },
    {
      path: "/roles/:id/details",
      name: "role-details",
      component: () => import("@/components/roles/RoleDetails.vue"),
      meta: { roles: ["admin"] },
    },
    // Utilisateurs (Delon) : admin
    {
      path: "/users",
      name: "user-list",
      component: () => import("@/components/users/UserList.vue"),
      meta: { roles: ["admin"] },
    },
    {
      path: "/users/:id/edit",
      name: "update-user",
      component: () => import("@/components/users/UpdateUser.vue"),
      meta: { roles: ["admin"] },
    },
    {
      path: "/users/:id/details",
      name: "user-details",
      component: () => import("@/components/users/UserDetails.vue"),
      meta: { roles: ["admin"] },
    },
    // Agences (Yassine) : lecture publique, écriture admin
    {
      path: "/agences",
      name: "agence-list",
      component: AgenceList,
    },
    {
      path: "/agences/ajouter",
      name: "add-agence",
      component: () => import("@/components/agences/AddAgence.vue"),
      meta: { roles: ["admin"] },
    },
    {
      path: "/agences/:id/edit",
      name: "update-agence",
      component: () => import("@/components/agences/UpdateAgence.vue"),
      meta: { roles: ["admin"] },
    },
    {
      path: "/agences/:id/details",
      name: "agence-details",
      component: () => import("@/components/agences/AgenceDetails.vue"),
    },
    // Locations (Yassine) : toutes protégées
    {
      path: "/locations",
      name: "location-list",
      component: () => import("@/components/locations/LocationList.vue"),
      meta: { roles: ["admin", "employe"] },
    },
       // Voitures (Laurent) : gestion réservée à l'admin
    {
      path: "/voitures",
      name: "voiture-list",
      component: () => import("@/components/voitures/VoitureList.vue"),
      meta: { roles: ["admin"] },
    },

        {
      path: "/voitures/ajouter",
      name: "add-voiture",
      component: () => import("@/components/voitures/VoitureForm.vue"),
      meta: { roles: ["admin"] },
    },
    {
      path: "/voitures/:id/edit",
      name: "update-voiture",
      component: () => import("@/components/voitures/VoitureForm.vue"),
      meta: { roles: ["admin"] },
    },
    // Catégories (Laurent) : lecture publique, écriture admin
    {
      path: "/categories",
      name: "categorie-list",
      component: () => import("@/components/categories/CategorieList.vue"),
    },
    
    {
      path: "/categories/ajouter",
      name: "add-categorie",
      component: () => import("@/components/categories/CategorieForm.vue"),
      meta: { roles: ["admin"] },
    },
    {
      path: "/categories/:id/edit",
      name: "update-categorie",
      component: () => import("@/components/categories/CategorieForm.vue"),
      meta: { roles: ["admin"] },
    },

    // Marques (Dorcas) : lecture publique, écriture admin
    {
      path: "/marques",
      name: "marque-list",
      component: () => import("@/components/marques/MarqueList.vue"),
    },

    {
      path: "/marques/ajouter",
      name: "add-marque",
      component: () => import("@/components/marques/MarqueForm.vue"),
      meta: { roles: ["admin"] },
    },
    {
      path: "/marques/:id/edit",
      name: "update-marque",
      component: () => import("@/components/marques/MarqueForm.vue"),
      meta: { roles: ["admin"] },
    },
        // Paiements (Dorcas) : réservés au personnel (admin, employe)
    {
      path: "/paiements",
      name: "paiement-list",
      component: () => import("@/components/paiements/PaiementList.vue"),
      meta: { roles: ["admin", "employe"] },
    },
    {
      path: "/paiements/ajouter",
      name: "add-paiement",
      component: () => import("@/components/paiements/PaiementForm.vue"),
      meta: { roles: ["admin", "employe"] },
    },
    {
      path: "/paiements/:id/edit",
      name: "update-paiement",
      component: () => import("@/components/paiements/PaiementForm.vue"),
      meta: { roles: ["admin", "employe"] },
    },

    {
      path: "/locations/ajouter",
      name: "add-location",
      component: () => import("@/components/locations/AddLocation.vue"),
      meta: { connecte: true },
    },
    {
      path: "/locations/:id/edit",
      name: "update-location",
      component: () => import("@/components/locations/UpdateLocation.vue"),
      meta: { roles: ["admin", "employe"] },
    },
    {
      path: "/locations/:id/details",
      name: "location-details",
      component: () => import("@/components/locations/LocationDetails.vue"),
      meta: { connecte: true },
    },
  ],
});
 
// garde : vérifie la connexion et le rôle avant d'ouvrir une page
router.beforeEach((to) => {
  const userStore = useUserStore();
  const besoinConnexion = to.meta.connecte || to.meta.roles;
  if (besoinConnexion && !userStore.estConnecte) {
    return { name: "connexion", query: { redirect: to.fullPath } };
  }
  if (to.meta.roles && !to.meta.roles.includes(userStore.role)) {
    return { name: "home" }; // connecté mais rôle non autorisé
  }
});
 
export default router;