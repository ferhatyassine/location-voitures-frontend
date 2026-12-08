<template>
  <main class="container py-4">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
      <h1 class="h2 mb-0">Liste des locations</h1>
      <RouterLink to="/locations/ajouter" class="btn btn-warning">+ Ajouter une location</RouterLink>
    </div>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <div class="table-responsive">
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th scope="col">Contrat</th>
            <th scope="col">Client</th>
            <th scope="col">Voiture</th>
            <th scope="col">Retrait</th>
            <th scope="col">Retour prévu</th>
            <th scope="col">Montant</th>
            <th scope="col">Statut</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="location in locations" :key="location.id">
            <td class="fw-semibold">{{ location.numero_contrat }}</td>
            <td>{{ location.User?.prenom }} {{ location.User?.nom }}</td>
            <td>{{ location.Voiture?.modele }}</td>
            <td>{{ formatDate(location.date_retrait) }}<br /><span class="small text-secondary">{{ location.agenceRetrait?.nom }}</span></td>
            <td>{{ formatDate(location.date_retour_prevue) }}<br /><span class="small text-secondary">{{ location.agenceRetour?.nom }}</span></td>
            <td>{{ location.montant_total }} $</td>
            <td><span class="badge" :class="couleurStatut(location.statut)">{{ texteStatut(location.statut) }}</span></td>
            <td>
              <div class="d-flex flex-wrap gap-1">
                <button @click="goToUpdate(location.id)" class="btn btn-primary btn-sm">Modifier</button>
                <button v-if="estAdmin" @click="removeLocation(location.id)" class="btn btn-danger btn-sm">Supprimer</button>
                <button @click="goToDetails(location.id)" class="btn btn-info btn-sm">Voir</button>
              </div>
            </td>
          </tr>
          <tr v-if="locations.length === 0">
            <td colspan="8" class="text-center text-secondary">Aucune location</td>
          </tr>
        </tbody>
      </table>
    </div>

    <nav class="d-flex flex-wrap justify-content-between align-items-center gap-2" aria-label="Pagination">
      <span class="text-secondary">Page {{ page }} sur {{ totalPages }} · {{ total }} location(s)</span>
      <div class="btn-group">
        <button class="btn btn-outline-dark" :disabled="page <= 1" @click="chargerPage(page - 1)">Précédent</button>
        <button class="btn btn-outline-dark" :disabled="page >= totalPages" @click="chargerPage(page + 1)">Suivant</button>
      </div>
    </nav>
  </main>
</template>

<script setup>
import { ref, computed, onBeforeMount } from "vue";
import { useRouter, RouterLink } from "vue-router";
import useLocations from "../../services/LocationServices";
import { useUserStore } from "../../stores/userStore";

const { getAllLocations, deleteLocation } = useLocations();
// l'employe peut modifier, mais seul l'admin peut supprimer (comme dans l'API)
const userStore = useUserStore();
const estAdmin = computed(() => userStore.role === "admin");
const locations = ref([]);
const page = ref(1);
const totalPages = ref(1);
const total = ref(0);
const message = ref("");
const router = useRouter();

const formatDate = (date) =>
  date ? new Date(date).toLocaleString("fr-CA", { dateStyle: "short", timeStyle: "short" }) : "—";

const statuts = {
  reservee: ["Réservée", "text-bg-primary"],
  en_cours: ["En cours", "text-bg-warning"],
  terminee: ["Terminée", "text-bg-success"],
  annulee: ["Annulée", "text-bg-secondary"],
};
const texteStatut = (statut) => statuts[statut]?.[0] || statut;
const couleurStatut = (statut) => statuts[statut]?.[1] || "text-bg-light";

function chargerPage(numero) {
  message.value = "";
  getAllLocations(numero)
    .then((resultat) => {
      locations.value = resultat.data;
      page.value = resultat.pagination.page;
      totalPages.value = resultat.pagination.totalPages || 1;
      total.value = resultat.pagination.total;
    })
    .catch((err) => {
      message.value = err.response?.data?.message || "Impossible de charger les locations (le backend est-il lancé ?)";
    });
}

onBeforeMount(() => {
  chargerPage(1);
});

function goToUpdate(id) {
  router.push(`/locations/${id}/edit`);
}

function removeLocation(id) {
  if (confirm("Voulez-vous vraiment supprimer cette location ?")) {
    deleteLocation(id)
      .then(() => {
        locations.value = locations.value.filter((location) => location.id !== id);
        total.value--;
      })
      .catch((err) => {
        message.value = err.response?.data?.message || "Suppression impossible";
      });
  }
}

function goToDetails(id) {
  router.push(`/locations/${id}/details`);
}
</script>

<style lang="css" scoped></style>
