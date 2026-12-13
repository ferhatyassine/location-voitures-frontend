<template>
  <main class="container py-4">
    <RouterLink to="/agences" class="d-inline-block mb-3">← Retour à la liste</RouterLink>
    <h1 class="h2">Ajouter une agence</h1>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <form @submit.prevent="submit" class="card p-4">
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
        <button type="submit" class="btn btn-success">Ajouter</button>
      </div>
    </form>
  </main>
</template>

<script setup>
import { ref } from "vue";
import { useRouter, RouterLink } from "vue-router";
import useAgences from "../../services/AgenceServices";
import { validerAgence } from "../../services/validations";

const { addAgence } = useAgences();
const router = useRouter();
const agence = ref({
  nom: "",
  adresse: "",
  ville: "",
  code_postal: "",
  telephone: "",
  heure_ouverture: "",
  heure_fermeture: "",
});
const erreurs = ref([]); // erreurs de validation (cote client ou renvoyees par l'API)
const message = ref("");

// le champ a-t-il une erreur ?
const error = (champ) => erreurs.value.some((e) => e.path === champ);
// le message d'erreur du champ
const errorMessage = (champ) => erreurs.value.find((e) => e.path === champ)?.msg;

function submit() {
  erreurs.value = [];
  message.value = "";
  // 1) validation cote client : on n'appelle pas l'API si le formulaire est invalide
  erreurs.value = validerAgence(agence.value);
  if (erreurs.value.length) return;
  // 2) envoi a l'API (elle peut encore renvoyer ses propres erreurs)
  addAgence(agence.value)
    .then(() => {
      router.push("/agences");
    })
    .catch((err) => {
      erreurs.value = err.response?.data?.errors || [];
      message.value = erreurs.value.length ? "" : err.response?.data?.message || "Ajout impossible";
    });
}
</script>

<style lang="css" scoped></style>
