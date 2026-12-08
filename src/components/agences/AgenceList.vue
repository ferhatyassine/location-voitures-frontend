<template>
  <main class="container py-4">
    <div
      class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"
    >
      <h1 class="h2 mb-0">Liste des agences</h1>
      <RouterLink v-if="estAdmin" to="/agences/ajouter" class="btn btn-warning"
        >+ Ajouter une agence</RouterLink
      >
    </div>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <div class="table-responsive">
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th scope="col">Image</th>
            <th scope="col">Nom</th>
            <th scope="col">Ville</th>
            <th scope="col">Téléphone</th>
            <th scope="col">Horaires</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="agence in agences" :key="agence.id">
            <td>
              <img
                v-if="agence.image"
                :src="urlImage(agence.image)"
                :alt="agence.nom"
                width="100"
                height="70"
                class="rounded object-fit-cover"
                crossorigin="anonymous"
              />
              <span v-else class="text-secondary small">Aucune</span>
            </td>
            <td class="fw-semibold">{{ agence.nom }}</td>
            <td>{{ agence.ville }}</td>
            <td>{{ agence.telephone }}</td>
            <td>{{ agence.heure_ouverture?.slice(0, 5) }} – {{ agence.heure_fermeture?.slice(0, 5) }}</td>
            <td>
              <div class="d-flex flex-wrap gap-1">
                <button
                  v-if="estAdmin"
                  @click="goToUpdate(agence.id)"
                  class="btn btn-primary btn-sm"
                >
                  Modifier
                </button>
                <button
                  v-if="estAdmin"
                  @click="removeAgence(agence.id)"
                  class="btn btn-danger btn-sm"
                >
                  Supprimer
                </button>
                <button
                  @click="goToDetails(agence.id)"
                  class="btn btn-info btn-sm"
                >
                  Voir
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="agences.length === 0">
            <td colspan="6" class="text-center text-secondary">
              Aucune agence
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <nav
      class="d-flex flex-wrap justify-content-between align-items-center gap-2"
      aria-label="Pagination"
    >
      <span class="text-secondary"
        >Page {{ page }} sur {{ totalPages }} · {{ total }} agence(s)</span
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
  </main>
</template>

<script setup>
import { ref, computed, onBeforeMount } from "vue";
import { useRouter, RouterLink } from "vue-router";
import useAgences from "../../services/AgenceServices";
import { useUserStore } from "../../stores/userStore";

const { getAllAgences, deleteAgence } = useAgences();
const agences = ref([]);
const page = ref(1);
const totalPages = ref(1);
const total = ref(0);
const message = ref("");
const router = useRouter();

// seul l'admin peut ajouter, modifier et supprimer une agence
const userStore = useUserStore();
const estAdmin = computed(() => userStore.role === "admin");

// l'API enregistre un chemin relatif (uploads/...) : on ajoute l'adresse du serveur
const urlImage = (chemin) =>
  import.meta.env.VITE_APP_API_URL.replace("/api", "") + "/" + chemin;

function chargerPage(numero) {
  getAllAgences(numero)
    .then((resultat) => {
      agences.value = resultat.data;
      page.value = resultat.pagination.page;
      totalPages.value = resultat.pagination.totalPages || 1;
      total.value = resultat.pagination.total;
    })
    .catch(() => {
      message.value =
        "Impossible de charger les agences (le backend est-il lancé ?)";
    });
}

onBeforeMount(() => {
  chargerPage(1);
});

function goToUpdate(id) {
  router.push(`/agences/${id}/edit`);
}

function removeAgence(id) {
  if (confirm("Voulez-vous vraiment supprimer cette agence ?")) {
    deleteAgence(id)
      .then(() => {
        agences.value = agences.value.filter((agence) => agence.id !== id);
        total.value--;
      })
      .catch((err) => {
        message.value = err.response?.data?.message || "Suppression impossible";
      });
  }
}

function goToDetails(id) {
  router.push(`/agences/${id}/details`);
}
</script>

<style lang="css" scoped></style>
