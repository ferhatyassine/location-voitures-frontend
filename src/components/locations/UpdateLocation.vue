<template>
  <main class="container py-4">
    <RouterLink to="/locations" class="d-inline-block mb-3">← Retour à la liste</RouterLink>
    <h1 class="h2">Modifier la location</h1>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <LocationForm v-if="location" :location="location" :erreurs="erreurs" texte-bouton="Enregistrer" @submit="submit" />
  </main>
</template>

<script setup>
import { ref, onBeforeMount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import useLocations from "../../services/LocationServices";
import LocationForm from "./LocationForm.vue";
import { validerLocation } from "../../services/validations";

const { getLocationById, updateLocation } = useLocations();
const route = useRoute();
const router = useRouter();
const location = ref(null);
const erreurs = ref([]);
const message = ref("");

// date de l'API (2026-12-01T15:00:00.000Z) -> valeur d'un champ datetime-local (heure locale)
const versChampDate = (date) => {
  if (!date) return "";
  const d = new Date(date);
  const deux = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}T${deux(d.getHours())}:${deux(d.getMinutes())}`;
};

const sansChampsVides = (objet) =>
  Object.fromEntries(Object.entries(objet).filter(([, valeur]) => valeur !== "" && valeur !== null));

onBeforeMount(() => {
  getLocationById(route.params.id)
    .then((data) => {
      location.value = {
        numero_contrat: data.numero_contrat,
        statut: data.statut,
        userId: data.userId,
        voitureId: data.voitureId,
        agenceRetraitId: data.agenceRetraitId,
        agenceRetourId: data.agenceRetourId,
        date_retrait: versChampDate(data.date_retrait),
        date_retour_prevue: versChampDate(data.date_retour_prevue),
        date_retour_reelle: versChampDate(data.date_retour_reelle),
        km_depart: data.km_depart ?? "",
        km_retour: data.km_retour ?? "",
        montant_total: data.montant_total,
        frais_retard: data.frais_retard ?? "",
      };
    })
    .catch((err) => {
      message.value = err.response?.data?.message || "Location introuvable";
    });
});

function submit() {
  erreurs.value = [];
  message.value = "";
  // 1) validation cote client
  erreurs.value = validerLocation(location.value);
  if (erreurs.value.length) return;
  // 2) envoi a l'API
  updateLocation(route.params.id, sansChampsVides(location.value))
    .then(() => {
      router.push("/locations");
    })
    .catch((err) => {
      erreurs.value = err.response?.data?.errors || [];
      message.value = erreurs.value.length ? "" : err.response?.data?.message || "Modification impossible";
    });
}
</script>

<style lang="css" scoped></style>
