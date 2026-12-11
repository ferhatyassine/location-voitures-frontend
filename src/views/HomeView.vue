<script setup>
import { ref, onBeforeMount } from "vue";
import { useRouter, RouterLink } from "vue-router";
import useAgences from "../services/AgenceServices";
import VoitureCatalogue from "../components/voitures/VoitureCatalogue.vue";

const { getAllAgences } = useAgences();
const router = useRouter();

// les agences de la liste deroulante
const agences = ref([]);

// les champs du formulaire de recherche
const agenceId = ref("");
const dateRetrait = ref("");
const dateRetour = ref("");
const erreurs = ref({});

// charger les agences avant l'affichage de la page
onBeforeMount(() => {
  getAllAgences(1, 100)
    .then((result) => {
      agences.value = result.data;
    })
    .catch(() => {
      agences.value = [];
    });
});

// validation avant la recherche
function valider() {
  erreurs.value = {};
  if (!agenceId.value) erreurs.value.agence = "Choisissez une agence";
  if (!dateRetrait.value) erreurs.value.dateRetrait = "Date obligatoire";
  if (!dateRetour.value) erreurs.value.dateRetour = "Date obligatoire";
  else if (dateRetrait.value && dateRetour.value <= dateRetrait.value) {
    erreurs.value.dateRetour = "Le retour doit être après le retrait";
  }
  return Object.keys(erreurs.value).length === 0;
}

// on ouvre "Ajouter une location" avec l'agence et les dates deja choisies
function rechercher() {
  if (!valider()) return;
  router.push({
    path: "/locations/ajouter",
    query: {
      agence: agenceId.value,
      retrait: dateRetrait.value,
      retour: dateRetour.value,
    },
  });
}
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
            <p class="lead text-light opacity-75">
              Choisissez une voiture, une agence de retrait et une agence de
              retour, puis suivez vos locations en ligne.
            </p>
            <div class="d-flex flex-wrap gap-2 mt-4">
              <a href="#voitures" class="btn btn-warning btn-lg">Voir les voitures</a>
              <RouterLink to="/agences" class="btn btn-outline-light btn-lg">
                Trouver une agence
              </RouterLink>
            </div>
          </div>
          <div class="col-12 col-lg-5">
            <img
              src="/banniere-voiture.jpg"
              alt="Voiture de location rouge sur une route de campagne"
              class="banniere-image rounded-3 w-100 shadow"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Recherche -->
    <section class="container recherche">
      <form class="card shadow p-3" @submit.prevent="rechercher">
        <div class="row g-3 align-items-start">
          <div class="col-12 col-md-4">
            <label for="agence" class="form-label">Agence de retrait</label>
            <select
              id="agence"
              class="form-select"
              :class="{ 'is-invalid': erreurs.agence }"
              v-model="agenceId"
            >
              <option value="">Choisir une agence</option>
              <option v-for="agence in agences" :key="agence.id" :value="agence.id">
                {{ agence.nom }} — {{ agence.ville }}
              </option>
            </select>
            <div class="invalid-feedback">{{ erreurs.agence }}</div>
          </div>
          <div class="col-6 col-md-3">
            <label for="dateRetrait" class="form-label">Date de retrait</label>
            <input
              id="dateRetrait"
              type="date"
              class="form-control"
              :class="{ 'is-invalid': erreurs.dateRetrait }"
              v-model="dateRetrait"
            />
            <div class="invalid-feedback">{{ erreurs.dateRetrait }}</div>
          </div>
          <div class="col-6 col-md-3">
            <label for="dateRetour" class="form-label">Date de retour</label>
            <input
              id="dateRetour"
              type="date"
              class="form-control"
              :class="{ 'is-invalid': erreurs.dateRetour }"
              v-model="dateRetour"
            />
            <div class="invalid-feedback">{{ erreurs.dateRetour }}</div>
          </div>
          <div class="col-12 col-md-2 d-grid">
            <!-- etiquette vide : aligne le bouton avec les champs (ecran large) -->
            <label class="form-label d-none d-md-block">&nbsp;</label>
            <button type="submit" class="btn btn-dark">Rechercher</button>
          </div>
        </div>
      </form>
    </section>

    <!-- 3. Voitures disponibles (Laurent) -->
    <section id="voitures" class="container py-5">
      <h2 class="fw-bold mb-3">Voitures disponibles</h2>
      <VoitureCatalogue />
    </section>

    <!-- 4. Comment ça marche -->
    <section class="container pb-5">
      <h2 class="fw-bold mb-3">Comment ça marche</h2>
      <div class="row g-3">
        <div class="col-12 col-md-4">
          <div class="card h-100 p-3">
            <p class="fs-3 fw-bold text-warning mb-1">1</p>
            <h3 class="h5">Créez votre compte</h3>
            <p class="text-secondary mb-0">
              Inscription rapide, puis connexion sécurisée.
            </p>
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="card h-100 p-3">
            <p class="fs-3 fw-bold text-warning mb-1">2</p>
            <h3 class="h5">Choisissez la voiture</h3>
            <p class="text-secondary mb-0">
              Par catégorie, marque et prix par jour.
            </p>
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="card h-100 p-3">
            <p class="fs-3 fw-bold text-warning mb-1">3</p>
            <h3 class="h5">Retirez et rendez</h3>
            <p class="text-secondary mb-0">
              Une agence de retrait, une agence de retour.
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.banniere-image {
  height: 280px;
  object-fit: cover;
  object-position: center 70%; /* garde la voiture visible (elle est en bas de la photo) */
}
.recherche {
  margin-top: -2rem;
}
</style>