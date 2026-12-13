<template>
  <div v-if="message" class="alert alert-danger">{{ message }}</div>

  <div class="row g-3">
    <div
      v-for="voiture in voitures"
      :key="voiture.id_voiture"
      class="col-12 col-md-6 col-lg-4"
    >
      <div class="card h-100">
        <img
          v-if="voiture.photo"
          :src="urlImage(voiture.photo)"
          :alt="voiture.modele"
          class="card-img-top photo"
          crossorigin="anonymous"
        />
        <div v-else class="card-img-top photo photo-vide">Photo à venir</div>

        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <h3 class="h5 card-title mb-1">
              {{ nomMarque(voiture.id_marque) }} {{ voiture.modele }}
              {{ voiture.annee }}
            </h3>
            <span
              class="badge"
              :class="
                voiture.statut === 'disponible'
                  ? 'text-bg-success'
                  : 'text-bg-secondary'
              "
            >
              {{ voiture.statut === "disponible" ? "Disponible" : "Indisponible" }}
            </span>
          </div>
          <p class="text-secondary small mb-3">
            {{ nomCategorie(voiture.id_categorie) }} ·
            {{ voiture.nb_places }} places · {{ voiture.transmission }}
          </p>
          <div class="d-flex justify-content-between align-items-center">
            <span class="fs-5 fw-semibold">
              {{ prix(voiture.prix_jour) }} $
              <small class="text-secondary fw-normal">/ jour</small>
            </span>
            <RouterLink
              v-if="voiture.statut === 'disponible'"
             :to="`/locations/ajouter?voiture=${voiture.id_voiture}`"
              class="btn btn-warning btn-sm"
              >Réserver</RouterLink
            >
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Pagination -->
  <nav
    class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-4"
    aria-label="Pagination des voitures"
  >
    <span class="text-secondary"
      >Page {{ page }} sur {{ totalPages }} · {{ total }} voiture(s)</span
    >
    <div class="btn-group">
      <button
        class="btn btn-outline-dark"
        :disabled="page <= 1"
        @click="chargerPage(page - 1)"
      >
        Précédent
      </button>
      <button
        class="btn btn-outline-dark"
        :disabled="page >= totalPages"
        @click="chargerPage(page + 1)"
      >
        Suivant
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onBeforeMount } from "vue";
import { RouterLink } from "vue-router";
import http from "../../services/http";
import useVoitures from "../../services/VoitureServices";

const { getAllVoitures } = useVoitures();
const voitures = ref([]);
const marques = ref([]);
const categories = ref([]);
const page = ref(1);
const totalPages = ref(1);
const total = ref(0);
const message = ref("");

// l'API enregistre un chemin relatif (uploads/...) : on ajoute l'adresse du serveur
const urlImage = (chemin) =>
  import.meta.env.VITE_APP_API_URL.replace("/api", "") + "/" + chemin;

// la voiture contient seulement les id : on cherche les noms dans les listes
const nomMarque = (id) => marques.value.find((m) => m.id === id)?.nom;
const nomCategorie = (id) =>
  categories.value.find((c) => c.id_categorie === id)?.nom;

// "45.00" devient "45,00"
const prix = (valeur) => Number(valeur).toFixed(2).replace(".", ",");

function chargerPage(numero) {
  getAllVoitures(numero)
    .then((resultat) => {
      voitures.value = resultat.voitures;
      page.value = resultat.currentPage;
      totalPages.value = resultat.totalPages || 1;
      total.value = resultat.totalItems;
      message.value = "";
    })
    .catch(() => {
      message.value =
        "Impossible de charger les voitures (le backend est-il lancé ?)";
    });
}

onBeforeMount(() => {
  http
    .get("/marques?page=1&limit=100")
    .then((r) => (marques.value = r.data.data))
    .catch((err) => console.log("erreur de lecture des marques", err));
  http
    .get("/categories?page=1&limit=100")
    .then((r) => (categories.value = r.data.data))
    .catch((err) => console.log("erreur de lecture des catégories", err));
  chargerPage(1);
});
</script>

<style scoped>
.photo {
  height: 180px;
  object-fit: cover;
}
.photo-vide {
  background: #e9ecef;
  color: #6c757d;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>