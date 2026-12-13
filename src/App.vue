<script setup>
import { computed, watch } from "vue";
import { RouterLink, RouterView, useRouter, useRoute } from "vue-router";
import { useUserStore } from "./stores/userStore";

const userStore = useUserStore();
const router = useRouter();
const route = useRoute();
const estPersonnel = computed(() => ["admin", "employe"].includes(userStore.role));
const estAdmin = computed(() => userStore.role === "admin");

// sur téléphone : refermer le menu ☰ après chaque changement de page
watch(
  () => route.fullPath,
  () => {
    const menu = document.getElementById("menuPrincipal");
    if (menu && menu.classList.contains("show")) {
      document.querySelector('[data-bs-target="#menuPrincipal"]')?.click();
    }
  },
);

function deconnecter() {
  userStore.deconnexion();
  router.push("/connexion");
}
</script>
 
<template>
<header>
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
<div class="container">
<RouterLink class="navbar-brand fw-bold" to="/">LocAuto</RouterLink>
 
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
          aria-controls="menuPrincipal"
          aria-expanded="false"
          aria-label="Ouvrir le menu"
>
<span class="navbar-toggler-icon"></span>
</button>
 
        <div class="collapse navbar-collapse" id="menuPrincipal">
<ul class="navbar-nav me-auto">
<li class="nav-item">
<RouterLink class="nav-link" to="/">Accueil</RouterLink>
</li>

<li class="nav-item">
<RouterLink class="nav-link" to="/categories">Catégories</RouterLink>
</li>
<li class="nav-item">
<RouterLink class="nav-link" to="/marques">Marques</RouterLink>
</li>
<li v-if="userStore.role === 'admin'" class="nav-item">
<RouterLink class="nav-link" to="/voitures">Voitures</RouterLink>
</li>

<li class="nav-item">
<RouterLink class="nav-link" to="/agences">Agences</RouterLink>
</li>
<li class="nav-item">
<!-- admin / employe : la liste ; client et visiteur : reserver -->
<RouterLink v-if="estPersonnel" class="nav-link" to="/locations">Locations</RouterLink>
<RouterLink v-else class="nav-link" to="/locations/ajouter">Réserver</RouterLink>
</li>
<li v-if="estPersonnel" class="nav-item">
<RouterLink class="nav-link" to="/paiements">Paiements</RouterLink>
</li>
<li v-if="estAdmin" class="nav-item">
<RouterLink class="nav-link" to="/roles">Rôles</RouterLink>
</li>
<li v-if="estAdmin" class="nav-item">
<RouterLink class="nav-link" to="/users">Utilisateurs</RouterLink>
</li>
</ul>
 
          <!-- Connexion OU utilisateur connecté + Déconnexion -->
<div class="d-flex align-items-center gap-2">
<template v-if="userStore.estConnecte">
<span class="text-light small">
                {{ userStore.user?.prenom }} {{ userStore.user?.nom }} · {{ userStore.role }}
</span>
<button class="btn btn-outline-light" type="button" @click="deconnecter">
                Déconnexion
</button>
</template>
<RouterLink v-else class="btn btn-outline-light" to="/connexion">Connexion</RouterLink>
</div>
</div>
</div>
</nav>
</header>
 
  <RouterView />
 
  <footer class="bg-dark text-light py-4 mt-5">
<div class="container d-flex flex-wrap justify-content-between gap-2">
<span class="fw-bold">LocAuto</span>
<span>Projet de conception web — La Cité</span>
</div>
</footer>
</template>
 
<style scoped></style>
