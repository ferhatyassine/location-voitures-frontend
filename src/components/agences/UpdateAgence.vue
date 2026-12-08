<template>
  <main class="container py-4">
    <RouterLink to="/agences" class="d-inline-block mb-3">← Retour à la liste</RouterLink>
    <h1 class="h2">Modifier l'agence</h1>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>
    <div v-if="succes" class="alert alert-success">{{ succes }}</div>

    <form v-if="agence" @submit.prevent="submit" class="card p-4 mb-4">
      <div class="row g-3">
        <div class="col-12 col-md-6">
          <label class="form-label" for="nom">Nom *</label>
          <input id="nom" type="text" class="form-control" :class="{ 'is-invalid': error('nom') }" v-model="agence.nom" />
          <div class="invalid-feedback">{{ errorMessage("nom") }}</div>
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label" for="telephone">Téléphone</label>
          <input id="telephone" type="text" class="form-control" :class="{ 'is-invalid': error('telephone') }" v-model="agence.telephone" />
          <div class="invalid-feedback">{{ errorMessage("telephone") }}</div>
        </div>
        <div class="col-12">
          <label class="form-label" for="adresse">Adresse *</label>
          <input id="adresse" type="text" class="form-control" :class="{ 'is-invalid': error('adresse') }" v-model="agence.adresse" />
          <div class="invalid-feedback">{{ errorMessage("adresse") }}</div>
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label" for="ville">Ville *</label>
          <input id="ville" type="text" class="form-control" :class="{ 'is-invalid': error('ville') }" v-model="agence.ville" />
          <div class="invalid-feedback">{{ errorMessage("ville") }}</div>
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label" for="code_postal">Code postal *</label>
          <input id="code_postal" type="text" class="form-control" :class="{ 'is-invalid': error('code_postal') }" v-model="agence.code_postal" />
          <div class="invalid-feedback">{{ errorMessage("code_postal") }}</div>
        </div>
        <div class="col-6">
          <label class="form-label" for="heure_ouverture">Heure d'ouverture *</label>
          <input id="heure_ouverture" type="time" class="form-control" :class="{ 'is-invalid': error('heure_ouverture') }" v-model="agence.heure_ouverture" />
          <div class="invalid-feedback">{{ errorMessage("heure_ouverture") }}</div>
        </div>
        <div class="col-6">
          <label class="form-label" for="heure_fermeture">Heure de fermeture *</label>
          <input id="heure_fermeture" type="time" class="form-control" :class="{ 'is-invalid': error('heure_fermeture') }" v-model="agence.heure_fermeture" />
          <div class="invalid-feedback">{{ errorMessage("heure_fermeture") }}</div>
        </div>
      </div>
      <div class="d-flex justify-content-end gap-2 mt-4">
        <RouterLink to="/agences" class="btn btn-outline-secondary">Annuler</RouterLink>
        <button type="submit" class="btn btn-primary">Enregistrer</button>
      </div>
    </form>

    <!-- Image de l'agence (Multer, champ "image") -->
    <form v-if="agence" @submit.prevent="envoyerImage" class="card p-4">
      <h2 class="h5">Image de l'agence</h2>
      <div class="row g-3 align-items-end">
        <div class="col-12 col-md-8">
          <label class="form-label" for="image">Image (JPG, PNG ou WEBP, 2 Mo max)</label>
          <input id="image" type="file" class="form-control" accept="image/jpeg,image/png,image/webp" @change="choisirFichier" />
        </div>
        <div class="col-12 col-md-4 d-grid">
          <button type="submit" class="btn btn-dark" :disabled="!fichier">Envoyer l'image</button>
        </div>
      </div>
    </form>
  </main>
</template>

<script setup>
import { ref, onBeforeMount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import useAgences from "../../services/AgenceServices";
import { validerAgence } from "../../services/validations";

const { getAgenceById, updateAgence, uploadImageAgence } = useAgences();
const route = useRoute();
const router = useRouter();
const agence = ref(null);
const fichier = ref(null);
const erreurs = ref([]);
const message = ref("");
const succes = ref("");

const error = (champ) => erreurs.value.some((e) => e.path === champ);
const errorMessage = (champ) => erreurs.value.find((e) => e.path === champ)?.msg;

onBeforeMount(() => {
  getAgenceById(route.params.id)
    .then((data) => {
      // on garde seulement les champs du formulaire ; heures au format HH:MM
      agence.value = {
        nom: data.nom,
        adresse: data.adresse,
        ville: data.ville,
        code_postal: data.code_postal,
        telephone: data.telephone || "",
        heure_ouverture: (data.heure_ouverture || "").slice(0, 5),
        heure_fermeture: (data.heure_fermeture || "").slice(0, 5),
      };
    })
    .catch(() => {
      message.value = "Agence introuvable";
    });
});

function submit() {
  erreurs.value = [];
  message.value = "";
  // 1) validation cote client : on n'appelle pas l'API si le formulaire est invalide
  erreurs.value = validerAgence(agence.value);
  if (erreurs.value.length) return;
  // 2) envoi a l'API (elle peut encore renvoyer ses propres erreurs)
  updateAgence(route.params.id, agence.value)
    .then(() => {
      router.push("/agences");
    })
    .catch((err) => {
      erreurs.value = err.response?.data?.errors || [];
      message.value = erreurs.value.length ? "" : err.response?.data?.message || "Modification impossible";
    });
}

function choisirFichier(event) {
  fichier.value = event.target.files[0] || null;
}

function envoyerImage() {
  message.value = "";
  succes.value = "";
  uploadImageAgence(route.params.id, fichier.value)
    .then(() => {
      succes.value = "Image enregistrée";
    })
    .catch((err) => {
      message.value = err.response?.data?.message || "Envoi de l'image impossible";
    });
}
</script>

<style lang="css" scoped></style>
