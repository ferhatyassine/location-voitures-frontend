<template>
  <main class="container py-4">
    <RouterLink to="/locations" class="d-inline-block mb-3">← Retour à la liste</RouterLink>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <div v-if="location" class="card">
      <div class="card-body">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <h1 class="h3 mb-0">Contrat {{ location.numero_contrat }}</h1>
          <span class="badge fs-6" :class="statuts[location.statut]?.[1]">{{ statuts[location.statut]?.[0] || location.statut }}</span>
        </div>
        <div class="row g-4">
          <div class="col-12 col-md-6">
            <h2 class="h6 text-secondary text-uppercase">Client</h2>
            <p class="mb-0">{{ location.User?.prenom }} {{ location.User?.nom }}<br />{{ location.User?.email }}</p>
          </div>
          <div class="col-12 col-md-6">
            <h2 class="h6 text-secondary text-uppercase">Voiture</h2>
            <p class="mb-0">{{ location.Voiture?.modele }} {{ location.Voiture?.annee }}<br />{{ location.Voiture?.immatriculation }}</p>
          </div>
          <div class="col-12 col-md-6">
            <h2 class="h6 text-secondary text-uppercase">Retrait</h2>
            <p class="mb-0">{{ formatDate(location.date_retrait) }}<br />{{ location.agenceRetrait?.nom }}</p>
          </div>
          <div class="col-12 col-md-6">
            <h2 class="h6 text-secondary text-uppercase">Retour</h2>
            <p class="mb-0">Prévu : {{ formatDate(location.date_retour_prevue) }}<br />Réel : {{ formatDate(location.date_retour_reelle) }}<br />{{ location.agenceRetour?.nom }}</p>
          </div>
          <div class="col-12 col-md-6">
            <h2 class="h6 text-secondary text-uppercase">Kilométrage</h2>
            <p class="mb-0">Départ : {{ location.km_depart ?? "—" }} · Retour : {{ location.km_retour ?? "—" }}</p>
          </div>
          <div class="col-12 col-md-6">
            <h2 class="h6 text-secondary text-uppercase">Montant</h2>
            <p class="mb-0">{{ location.montant_total }} $ (frais de retard : {{ location.frais_retard ?? 0 }} $)</p>
          </div>
        </div>
        <button v-if="estPersonnel" @click="router.push(`/locations/${location.id}/edit`)" class="btn btn-primary mt-4">Modifier</button>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onBeforeMount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import useLocations from "../../services/LocationServices";
import { useUserStore } from "../../stores/userStore";

const { getLocationById } = useLocations();
const route = useRoute();
const router = useRouter();
const userStore = useUserStore();
const estPersonnel = computed(() => ["admin", "employe"].includes(userStore.role));
const location = ref(null);
const message = ref("");

const statuts = {
  reservee: ["Réservée", "text-bg-primary"],
  en_cours: ["En cours", "text-bg-warning"],
  terminee: ["Terminée", "text-bg-success"],
  annulee: ["Annulée", "text-bg-secondary"],
};

const formatDate = (date) =>
  date ? new Date(date).toLocaleString("fr-CA", { dateStyle: "short", timeStyle: "short" }) : "—";

onBeforeMount(() => {
  getLocationById(route.params.id)
    .then((data) => {
      location.value = data;
    })
    .catch((err) => {
      message.value = err.response?.data?.message || "Location introuvable";
    });
});
</script>

<style lang="css" scoped></style>
