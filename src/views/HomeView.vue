<script setup>
import { ref, onMounted } from "vue";
import http from "../services/http";

const voitures = ref([]);

onMounted(async () => {
  try {
   const response = await http.get("/voitures");
    voitures.value = response.data.voitures;
  } catch (error) {
    console.error(error);
  }
});
</script>

<template>
  <main>
    <!-- 1. Bannière -->
    <section class="bg-dark text-light py-5">
      <div class="container py-4">
        <div class="row align-items-center g-4">
          <div class="col-12 col-lg-7">
            <p class="text-uppercase fw-semibold text-warning mb-2">
              Location de voitures à Ottawa
            </p>
            <h1 class="display-5 fw-bold">
              Réservez la bonne voiture, dans l'agence la plus proche.
            </h1>
            <p class="lead text-light-emphasis">
              Choisissez une voiture, une agence de retrait et une agence de
              retour, puis suivez vos locations en ligne.
            </p>
            <div class="d-flex flex-wrap gap-2 mt-4">
              <a href="#" class="btn btn-warning btn-lg">Voir les voitures</a>
              <a href="#" class="btn btn-outline-light btn-lg">Trouver une agence</a>
            </div>
          </div>
          <div class="col-12 col-lg-5">
            <div class="banniere-image rounded-3 d-flex align-items-center justify-content-center">
              [Image libre de droits : voiture]
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Recherche -->
    <section class="container recherche">
      <form class="card shadow p-3" @submit.prevent>
        <div class="row g-3 align-items-end">
          <div class="col-12 col-md-4">
            <label for="agence" class="form-label">Agence de retrait</label>
            <select id="agence" class="form-select">
              <option>Choisir une agence</option>
            </select>
          </div>
          <div class="col-6 col-md-3">
            <label for="dateRetrait" class="form-label">Date de retrait</label>
            <input id="dateRetrait" type="date" class="form-control" />
          </div>
          <div class="col-6 col-md-3">
            <label for="dateRetour" class="form-label">Date de retour</label>
            <input id="dateRetour" type="date" class="form-control" />
          </div>
          <div class="col-12 col-md-2 d-grid">
            <button type="submit" class="btn btn-dark">Rechercher</button>
          </div>
        </div>
      </form>
    </section>

    <!-- 3. Voitures disponibles (Laurent) -->
    <section class="container py-5">
  <h2 class="fw-bold mb-3">Voitures disponibles</h2>

  <p>Nombre de voitures : {{ voitures.length }}</p>

  <ul>
    <li v-for="voiture in voitures" :key="voiture.id_voiture">
      {{ voiture.modele }}
    </li>
  </ul>
</section>

    <!-- 4. Comment ça marche -->
    <section class="container pb-5">
      <h2 class="fw-bold mb-3">Comment ça marche</h2>
      <div class="row g-3">
        <div class="col-12 col-md-4">
          <div class="card h-100 p-3">
            <p class="fs-3 fw-bold text-warning mb-1">1</p>
            <h3 class="h5">Créez votre compte</h3>
            <p class="text-secondary mb-0">Inscription rapide, puis connexion sécurisée.</p>
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="card h-100 p-3">
            <p class="fs-3 fw-bold text-warning mb-1">2</p>
            <h3 class="h5">Choisissez la voiture</h3>
            <p class="text-secondary mb-0">Par catégorie, marque et prix par jour.</p>
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="card h-100 p-3">
            <p class="fs-3 fw-bold text-warning mb-1">3</p>
            <h3 class="h5">Retirez et rendez</h3>
            <p class="text-secondary mb-0">Une agence de retrait, une agence de retour.</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.banniere-image {
  height: 280px;
  background: #2b3035;
  border: 1px dashed #6c757d;
  color: #adb5bd;
}
.recherche {
  margin-top: -2rem;
}
</style>
