<template>
  <main class="container py-4">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
      <h1 class="h2 mb-0">Gestion des voitures</h1>
      <RouterLink to="/voitures/ajouter" class="btn btn-warning">+ Ajouter une voiture</RouterLink>
    </div>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <div class="table-responsive">
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th scope="col">Photo</th>
            <th scope="col">Voiture</th>
            <th scope="col">Immatriculation</th>
            <th scope="col">Catégorie</th>
            <th scope="col">Prix / jour</th>
            <th scope="col">Statut</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="voiture in voitures" :key="voiture.id_voiture">
            <td>
              <img
                v-if="voiture.photo"
                :src="urlImage(voiture.photo)"
                :alt="voiture.modele"
                width="100"
                height="70"
                class="rounded object-fit-cover"
                crossorigin="anonymous"
              />
              <span v-else class="text-secondary small">Aucune</span>
            </td>
            <td class="fw-semibold">
              {{ nomMarque(voiture.id_marque) }} {{ voiture.modele }} {{ voiture.annee }}
            </td>
            <td>{{ voiture.immatriculation }}</td>
            <td>{{ nomCategorie(voiture.id_categorie) }}</td>
            <td>{{ prix(voiture.prix_jour) }} $</td>
            <td>{{ voiture.statut }}</td>
            <td>
              <div class="d-flex flex-wrap gap-1">
                <RouterLink :to="`/voitures/${voiture.id_voiture}/edit`" class="btn btn-primary btn-sm">
                  Modifier
                </RouterLink>
                <button class="btn btn-danger btn-sm" @click="supprimer(voiture)">Supprimer</button>
              </div>
            </td>
          </tr>
          <tr v-if="voitures.length === 0">
            <td colspan="7" class="text-center text-secondary">Aucune voiture</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <nav
      class="d-flex flex-wrap justify-content-between align-items-center gap-2"
      aria-label="Pagination"
    >
      <span class="text-secondary">
        Page {{ page }} sur {{ totalPages }} · {{ total }} voiture(s)
      </span>
      <div class="btn-group">
        <button class="btn btn-outline-dark" :disabled="page <= 1" @click="chargerPage(page - 1)">
          Précédent
        </button>
        <button class="btn btn-outline-dark" :disabled="page >= totalPages" @click="chargerPage(page + 1)">
          Suivant
        </button>
      </div>
    </nav>
  </main>
</template>

<script setup>
import { ref, onBeforeMount } from "vue";
import { RouterLink } from "vue-router";
import http from "../../services/http";
import useVoitures from "../../services/VoitureServices";

const { getAllVoitures, deleteVoiture } = useVoitures();
const voitures = ref([]);
const marques = ref([]);
const categories = ref([]);
const page = ref(1);
const totalPages = ref(1);
const total = ref(0);
const message = ref("");

const urlImage = (chemin) =>
  import.meta.env.VITE_APP_API_URL.replace("/api", "") + "/" + chemin;

// la voiture contient seulement les id : on cherche les noms dans les listes
const nomMarque = (id) => marques.value.find((m) => m.id === id)?.nom;
const nomCategorie = (id) => categories.value.find((c) => c.id_categorie === id)?.nom;

const prix = (valeur) => Number(valeur).toFixed(2).replace(".", ",");

function chargerPage(numero) {
  getAllVoitures(numero, 10)
    .then((resultat) => {
      voitures.value = resultat.voitures;
      page.value = resultat.currentPage;
      totalPages.value = resultat.totalPages || 1;
      total.value = resultat.totalItems;
    })
    .catch(() => {
      message.value = "Impossible de charger les voitures (le backend est-il lancé ?)";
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

function supprimer(voiture) {
  message.value = "";
  if (!confirm(`Voulez-vous vraiment supprimer « ${voiture.modele} » ?`)) return;
  deleteVoiture(voiture.id_voiture)
    .then(() => {
      // si c'était la dernière voiture de la page, on revient à la page d'avant
      const derniere = voitures.value.length === 1 && page.value > 1;
      chargerPage(derniere ? page.value - 1 : page.value);
    })
    .catch(() => {
      message.value = "Suppression impossible : cette voiture a peut-être déjà des locations";
    });
}
</script>