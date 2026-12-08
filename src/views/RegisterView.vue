<template>
  <main class="container py-5 d-flex justify-content-center">
    <form
      class="card p-4 w-100"
      style="max-width: 420px"
      novalidate
      @submit.prevent="submit"
    >
      <h1 class="h3">Créer un compte client</h1>

      <div v-if="message" class="alert alert-danger py-2">{{ message }}</div>
      <div v-if="succes" class="alert alert-success py-2">{{ succes }}</div>

      <div class="mb-3">
        <label class="form-label" for="prenom">Prénom</label>
        <input
          id="prenom"
          v-model.trim="prenom"
          class="form-control"
          :class="{ 'is-invalid': erreurs.prenom }"
          autocomplete="given-name"
        />
        <div class="invalid-feedback">{{ erreurs.prenom }}</div>
      </div>

      <div class="mb-3">
        <label class="form-label" for="nom">Nom</label>
        <input
          id="nom"
          v-model.trim="nom"
          class="form-control"
          :class="{ 'is-invalid': erreurs.nom }"
          autocomplete="family-name"
        />
        <div class="invalid-feedback">{{ erreurs.nom }}</div>
      </div>

      <div class="mb-3">
        <label class="form-label" for="email">Email</label>
        <input
          id="email"
          v-model.trim="email"
          type="email"
          class="form-control"
          :class="{ 'is-invalid': erreurs.email }"
          autocomplete="email"
        />
        <div class="invalid-feedback">{{ erreurs.email }}</div>
      </div>

      <div class="mb-3">
        <label class="form-label" for="mdp">Mot de passe</label>
        <input
          id="mdp"
          v-model="mdp"
          type="password"
          class="form-control"
          :class="{ 'is-invalid': erreurs.mdp }"
          autocomplete="new-password"
        />
        <div class="invalid-feedback">{{ erreurs.mdp }}</div>
        <div class="form-text">Au moins 6 caractères.</div>
      </div>

      <div class="mb-3">
        <label class="form-label" for="naissance">Date de naissance</label>
        <input
          id="naissance"
          v-model="naissance"
          type="date"
          class="form-control"
          :class="{ 'is-invalid': erreurs.naissance }"
          autocomplete="bday"
        />
        <div class="invalid-feedback">{{ erreurs.naissance }}</div>
      </div>

      <button type="submit" class="btn btn-warning w-100">Créer mon compte</button>
      <RouterLink class="btn btn-link mt-2" to="/connexion">
        J'ai déjà un compte
      </RouterLink>
    </form>
  </main>
</template>

<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";
import useAuth from "../services/AuthServices";

const { register } = useAuth();
const prenom = ref("");
const nom = ref("");
const email = ref("");
const mdp = ref("");
const naissance = ref("");
const erreurs = ref({});
const message = ref("");
const succes = ref("");

function valider() {
  erreurs.value = {};
  if (!prenom.value) erreurs.value.prenom = "Le prénom est obligatoire";
  if (!nom.value) erreurs.value.nom = "Le nom est obligatoire";
  if (!/^\S+@\S+\.\S+$/.test(email.value)) {
    erreurs.value.email = "L'email n'est pas valide";
  }
  if (mdp.value.length < 6) {
    erreurs.value.mdp = "Le mot de passe doit contenir au moins 6 caractères";
  }
  if (!naissance.value) {
    erreurs.value.naissance = "La date de naissance est obligatoire";
  }
  return Object.keys(erreurs.value).length === 0;
}

async function submit() {
  message.value = "";
  succes.value = "";
  if (!valider()) return;

  try {
    const resultat = await register({
      prenom: prenom.value,
      nom: nom.value,
      email: email.value,
      mdp: mdp.value,
      naissance: naissance.value,
    });
    succes.value = resultat.message || "Compte créé avec succès. Vous pouvez vous connecter.";
  } catch (err) {
    const data = err.response?.data;
    message.value =
      data?.message ||
      data?.errors?.[0]?.msg ||
      "Inscription impossible. Veuillez réessayer.";
  }
}
</script>
