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
import { useRouter, RouterLink } from "vue-router";
import useLocations from "../../services/LocationServices";
import LocationForm from "./LocationForm.vue";

const { addLocation } = useLocations();
const router = useRouter();
const location = ref({
  numero_contrat: "",
  statut: "reservee",
  userId: "",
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
const erreurs = ref([]);
const message = ref("");

// on n'envoie pas les champs facultatifs laisses vides
const sansChampsVides = (objet) =>
  Object.fromEntries(Object.entries(objet).filter(([, valeur]) => valeur !== "" && valeur !== null));

function submit() {
  erreurs.value = [];
  message.value = "";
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
