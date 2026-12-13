<template>
<main class="container py-5 d-flex justify-content-center">
<form @submit.prevent="submit" class="card p-4 w-100" style="max-width: 420px" novalidate>
<h1 class="h3">Connexion</h1>
 
      <div v-if="message" class="alert alert-danger py-2">{{ message }}</div>
 
      <div class="mb-3">
<label class="form-label" for="email">Email</label>
<input id="email" type="email" class="form-control" :class="{ 'is-invalid': erreurs.email }" v-model="email" />
<div class="invalid-feedback">{{ erreurs.email }}</div>
</div>
<div class="mb-3">
<label class="form-label" for="mdp">Mot de passe</label>
<input id="mdp" type="password" class="form-control" :class="{ 'is-invalid': erreurs.mdp }" v-model="mdp" />
<div class="invalid-feedback">{{ erreurs.mdp }}</div>
</div>
<button type="submit" class="btn btn-warning w-100">Se connecter</button>
<RouterLink class="btn btn-outline-secondary w-100 mt-2" to="/inscription">
S'inscrire
</RouterLink>
</form>
</main>
</template>
 
<script setup>
import { ref } from "vue";
import { RouterLink, useRouter, useRoute } from "vue-router";
import { useUserStore } from "../stores/userStore";
 
const userStore = useUserStore();
const router = useRouter();
const route = useRoute();
const email = ref("");
const mdp = ref("");
const erreurs = ref({});
const message = ref("");
 
// validation avant l'envoi
function valider() {
  erreurs.value = {};
  if (!/^\S+@\S+\.\S+$/.test(email.value)) erreurs.value.email = "L'email n'est pas valide";
  if (!mdp.value) erreurs.value.mdp = "Le mot de passe est obligatoire";
  return Object.keys(erreurs.value).length === 0;
}
 
function submit() {
  message.value = "";
  if (!valider()) return;
  userStore
    .connexion(email.value, mdp.value)
    .then(() => {
      // retour a la page demandee avant la connexion, sinon l'accueil
      router.push(route.query.redirect || "/");
    })
    .catch((err) => {
      message.value = err.response?.data?.message || "Connexion impossible";
    });
}
</script>