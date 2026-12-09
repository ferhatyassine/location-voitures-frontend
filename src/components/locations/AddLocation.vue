<template>
  <main class="container py-4">
    <RouterLink to="/locations" class="d-inline-block mb-3">← Retour à la liste</RouterLink>
    <h1 class="h2">Ajouter une location</h1>
    <p class="text-secondary">Les champs marqués * sont obligatoires.</p>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <LocationForm :location="location" :erreurs="erreurs" texte-bouton="Ajouter" @submit="submit" />
  </main>
</template>

<script setup>
import { ref } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import useLocations from "../../services/LocationServices";
import { useUserStore } from "../../stores/userStore";
import LocationForm from "./LocationForm.vue";
import { validerLocation } from "../../services/validations";

const { addLocation } = useLocations();
const route = useRoute();
const router = useRouter();
const userStore = useUserStore();
// un client reserve pour lui-meme : son id est mis automatiquement
const estPersonnel = ["admin", "employe"].includes(userStore.role);
const location = ref({
  numero_contrat: "",
  statut: "reservee",
  userId: estPersonnel ? "" : userStore.user?.id,
  voitureId: "",
  agenceRetraitId: "",
  agenceRetourId: "",
  date_retrait: "",
  date_retour_prevue: "",
  date_retour_reelle: "",
  km_depart: "",
  km_retour: "",
  montant_total: "",
  frais_retard: "",
});
// venant de la recherche de l'accueil : /locations/ajouter?agence=1&retrait=2026-12-20&retour=2026-12-23
// (meme agence pour le retrait et le retour ; heure par defaut : 10 h)
if (route.query.agence) {
  location.value.agenceRetraitId = Number(route.query.agence);
  location.value.agenceRetourId = Number(route.query.agence);
}
if (route.query.retrait) location.value.date_retrait = `${route.query.retrait}T10:00`;
if (route.query.retour) location.value.date_retour_prevue = `${route.query.retour}T10:00`;

// venant du bouton Réserver d'une carte : /locations/ajouter?voiture=12
if (route.query.voiture) location.value.voitureId = Number(route.query.voiture);

const erreurs = ref([]);
const message = ref("");

// on n'envoie pas les champs facultatifs laisses vides
const sansChampsVides = (objet) =>
  Object.fromEntries(Object.entries(objet).filter(([, valeur]) => valeur !== "" && valeur !== null));

function submit() {
  erreurs.value = [];
  message.value = "";
  // 1) validation cote client
  erreurs.value = validerLocation(location.value);
  if (erreurs.value.length) return;
  // 2) envoi a l'API
  addLocation(sansChampsVides(location.value))
    .then(() => {
      router.push("/locations");
    })
    .catch((err) => {
      erreurs.value = err.response?.data?.errors || [];
      message.value = erreurs.value.length ? "" : err.response?.data?.message || "Ajout impossible";
    });
}
</script>

<style lang="css" scoped></style>
