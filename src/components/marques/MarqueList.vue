<template>
  <main class="container py-4">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
      <h1 class="h2 mb-0">Liste des marques</h1>
      <RouterLink v-if="estAdmin" to="/marques/ajouter" class="btn btn-warning">
        + Ajouter une marque
      </RouterLink>
    </div>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <div class="table-responsive">
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th scope="col">Logo</th>
            <th scope="col">Nom</th>
            <th scope="col">Pays d'origine</th>
            <th v-if="estAdmin" scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="marque in marques" :key="marque.id">
            <td>
              <img
                v-if="marque.logo"
                :src="urlImage(marque.logo)"
                :alt="marque.nom"
                width="100"
                height="70"
                class="rounded object-fit-contain bg-white border"
                crossorigin="anonymous"
              />
              <span v-else class="text-secondary small">Aucun</span>
            </td>
            <td class="fw-semibold">{{ marque.nom }}</td>
            <td>{{ marque.pays }}</td>
            <td v-if="estAdmin">
              <div class="d-flex flex-wrap gap-1">
                <RouterLink :to="`/marques/${marque.id}/edit`" class="btn btn-primary btn-sm">
                  Modifier
                </RouterLink>
                <button class="btn btn-danger btn-sm" @click="supprimer(marque)">
                  Supprimer
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="marques.length === 0">
            <td colspan="4" class="text-center text-secondary">Aucune marque</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <nav class="d-flex flex-wrap justify-content-between align-items-center gap-2" aria-label="Pagination">
      <span class="text-secondary">
        Page {{ page }} sur {{ totalPages }} · {{ total }} marque(s)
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
import { ref, computed, onBeforeMount } from "vue";
import { RouterLink } from "vue-router";
import http from "../../services/http";
import useMarques from "../../services/MarqueServices";
import { useUserStore } from "../../stores/userStore";

const { getAllMarques, deleteMarque } = useMarques();
const userStore = useUserStore();
// seul l'admin voit les boutons Ajouter, Modifier et Supprimer
const estAdmin = computed(() => userStore.role === "admin");

const marques = ref([]);
const page = ref(1);
const totalPages = ref(1);
const total = ref(0);
const message = ref("");

const urlImage = (chemin) =>
  import.meta.env.VITE_APP_API_URL.replace("/api", "") + "/" + chemin;

function chargerPage(numero) {
  getAllMarques(numero)
    .then((resultat) => {
      marques.value = resultat.data;
      page.value = resultat.pagination.page;
      totalPages.value = resultat.pagination.totalPages || 1;
      total.value = resultat.pagination.total;
    })
    .catch(() => {
      message.value = "Impossible de charger les marques (le backend est-il lancé ?)";
    });
}

onBeforeMount(() => {
  chargerPage(1);
});

async function supprimer(marque) {
  message.value = "";
  try {
    // une marque utilisée par des voitures ne doit pas être supprimée : on vérifie avant
    const resultat = await http.get("/voitures?page=1&limit=1000");
    const voitures = resultat.data.voitures || resultat.data.data || [];
    const nombre = voitures.filter(
      (v) => (v.marqueId ?? v.id_marque ?? v.MarqueId) === marque.id,
    ).length;
    if (nombre > 0) {
      message.value = `Suppression impossible : « ${marque.nom} » est utilisée par ${nombre} voiture(s)`;
      return;
    }
    if (!confirm(`Voulez-vous vraiment supprimer « ${marque.nom} » ?`)) return;
    await deleteMarque(marque.id);
    chargerPage(1);
  } catch (err) {
    message.value = err.response?.data?.message || "Suppression impossible";
  }
}
</script>