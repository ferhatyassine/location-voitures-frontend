<template>
  <!-- novalidate : nos propres messages remplacent les bulles du navigateur -->
  <form @submit.prevent="envoyer" class="card p-4" novalidate>
    <div class="row g-3">
      <div class="col-12 col-md-6">
        <label class="form-label" for="prenom">Prénom *</label>
        <input
          id="prenom"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': error('prenom') }"
          v-model="user.prenom"
        />
        <div class="invalid-feedback">{{ errorMessage("prenom") }}</div>
      </div>
      <div class="col-12 col-md-6">
        <label class="form-label" for="nom">Nom *</label>
        <input
          id="nom"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': error('nom') }"
          v-model="user.nom"
        />
        <div class="invalid-feedback">{{ errorMessage("nom") }}</div>
      </div>
      <div class="col-12 col-md-6">
        <label class="form-label" for="email">Email *</label>
        <input
          id="email"
          type="email"
          class="form-control"
          :class="{ 'is-invalid': error('email') }"
          v-model="user.email"
        />
        <div class="invalid-feedback">{{ errorMessage("email") }}</div>
      </div>
      <div class="col-12 col-md-6">
        <label class="form-label" for="mdp"
          >Nouveau mot de passe (laisser vide pour le garder)</label
        >
        <input
          id="mdp"
          type="password"
          class="form-control"
          :class="{ 'is-invalid': error('mdp') }"
          v-model="user.mdp"
        />
        <div class="invalid-feedback">{{ errorMessage("mdp") }}</div>
      </div>
      <div class="col-6 col-md-3">
        <label class="form-label" for="telephone">Téléphone</label>
        <input
          id="telephone"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': error('telephone') }"
          v-model="user.telephone"
        />
        <div class="invalid-feedback">{{ errorMessage("telephone") }}</div>
      </div>
      <div class="col-6 col-md-3">
        <label class="form-label" for="naissance">Naissance</label>
        <input
          id="naissance"
          type="date"
          class="form-control"
          :class="{ 'is-invalid': error('naissance') }"
          v-model="user.naissance"
        />
        <div class="invalid-feedback">{{ errorMessage("naissance") }}</div>
      </div>
      <div class="col-6 col-md-3">
        <label class="form-label" for="num_permis">Numéro de permis</label>
        <input
          id="num_permis"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': error('num_permis') }"
          v-model="user.num_permis"
        />
        <div class="invalid-feedback">{{ errorMessage("num_permis") }}</div>
      </div>
      <div class="col-6 col-md-3">
        <label class="form-label" for="expiration_permis"
          >Expiration du permis</label
        >
        <input
          id="expiration_permis"
          type="date"
          class="form-control"
          :class="{ 'is-invalid': error('expiration_permis') }"
          v-model="user.expiration_permis"
        />
        <div class="invalid-feedback">
          {{ errorMessage("expiration_permis") }}
        </div>
      </div>
      <div class="col-12">
        <div class="form-check mt-md-4">
          <input
            id="actif"
            type="checkbox"
            class="form-check-input"
            v-model="user.actif"
          />
          <label class="form-check-label" for="actif">Compte actif</label>
        </div>
      </div>
    </div>

    <div class="d-flex justify-content-end gap-2 mt-4">
      <RouterLink to="/users" class="btn btn-outline-secondary"
        >Annuler</RouterLink
      >
      <button type="submit" class="btn btn-success">{{ texteBouton }}</button>
    </div>
  </form>
</template>

<script setup>
import { ref, computed } from "vue";
import { RouterLink } from "vue-router";

// formulaire partage par AddUser et UpdateUser
const props = defineProps({
  user: { type: Object, required: true },
  erreurs: { type: Array, default: () => [] }, // erreurs renvoyees par l'API
  texteBouton: { type: String, default: "Enregistrer" },
});
const emit = defineEmits(["submit"]);

// erreurs trouvees avant l'envoi (validation cote client)
const erreursClient = ref([]);
const toutesLesErreurs = computed(() => [
  ...erreursClient.value,
  ...props.erreurs,
]);
const error = (champ) => toutesLesErreurs.value.some((e) => e.path === champ);
const errorMessage = (champ) =>
  toutesLesErreurs.value.find((e) => e.path === champ)?.msg;

const vide = (valeur) =>
  valeur === "" || valeur === null || valeur === undefined;

// validation avant l'envoi (cours : valider() puis submit)
function valider() {
  const erreurs = [];
  const ajouter = (path, msg) => erreurs.push({ path, msg });
  const v = props.user;
  if (vide(v.prenom)) ajouter("prenom", "Le prénom est obligatoire");
  if (vide(v.nom)) ajouter("nom", "Le nom est obligatoire");
  if (!/^\S+@\S+\.\S+$/.test(v.email || ""))
    ajouter("email", "L'email n'est pas valide");
  if (!vide(v.mdp) && v.mdp.length < 6)
    ajouter("mdp", "Le mot de passe doit contenir au moins 6 caractères");
  if (!vide(v.telephone) && v.telephone.length > 20)
    ajouter("telephone", "Le téléphone ne doit pas dépasser 20 caractères");
  erreursClient.value = erreurs;
  return erreurs.length === 0;
}

function envoyer() {
  if (valider()) emit("submit");
}
</script>

<style lang="css" scoped></style>
