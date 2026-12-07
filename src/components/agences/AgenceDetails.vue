<template>
  <main class="container py-4">
    <RouterLink to="/agences" class="d-inline-block mb-3">← Retour à la liste</RouterLink>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <div v-if="agence" class="card">
      <div class="row g-0">
        <div class="col-12 col-md-5">
          <img v-if="agence.image" :src="urlImage(agence.image)" :alt="agence.nom" class="img-fluid h-100 object-fit-cover rounded-start" crossorigin="anonymous" />
          <div v-else class="bg-light h-100 d-flex align-items-center justify-content-center p-5 text-secondary">Aucune image</div>
        </div>
        <div class="col-12 col-md-7">
          <div class="card-body">
            <h1 class="h3 card-title">{{ agence.nom }}</h1>
            <ul class="list-unstyled mb-3">
              <li><strong>Adresse :</strong> {{ agence.adresse }}</li>
              <li><strong>Ville :</strong> {{ agence.ville }} ({{ agence.code_postal }})</li>
              <li><strong>Téléphone :</strong> {{ agence.telephone || "—" }}</li>
              <li><strong>Horaires :</strong> {{ agence.heure_ouverture?.slice(0, 5) }} – {{ agence.heure_fermeture?.slice(0, 5) }}</li>
            </ul>
            <button @click="router.push(`/agences/${agence.id}/edit`)" class="btn btn-primary">Modifier</button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, onBeforeMount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import useAgences from "../../services/AgenceServices";

const { getAgenceById } = useAgences();
const route = useRoute();
const router = useRouter();
const agence = ref(null);
const message = ref("");

const urlImage = (chemin) =>
  import.meta.env.VITE_APP_API_URL.replace("/api", "") + "/" + chemin;

onBeforeMount(() => {
  getAgenceById(route.params.id)
    .then((data) => {
      agence.value = data;
    })
    .catch(() => {
      message.value = "Agence introuvable";
    });
});
</script>

<style lang="css" scoped></style>
