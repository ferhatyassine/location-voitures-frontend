<template>
  <!-- novalidate : nos propres messages remplacent les bulles du navigateur -->
  <form @submit.prevent="envoyer" class="card p-4" novalidate>
    <div class="row g-3">
      <div class="col-12 col-md-6">
        <label class="form-label" for="libelle_role">Libellé *</label>
        <input
          id="libelle_role"
          type="text"
          placeholder="employe"
          class="form-control"
          :class="{ 'is-invalid': error('libelle_role') }"
          v-model="role.libelle_role"
        />
        <div class="invalid-feedback">{{ errorMessage("libelle_role") }}</div>
      </div>
      <div class="col-12 col-md-6">
        <label class="form-label" for="description">Description *</label>
        <input
          id="description"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': error('description') }"
          v-model="role.description"
        />
        <div class="invalid-feedback">{{ errorMessage("description") }}</div>
      </div>
    </div>

    <div class="d-flex justify-content-end gap-2 mt-4">
      <RouterLink to="/roles" class="btn btn-outline-secondary"
        >Annuler</RouterLink
      >
      <button type="submit" class="btn btn-success">{{ texteBouton }}</button>
    </div>
  </form>
</template>

<script setup>
import { ref, computed } from "vue";
import { RouterLink } from "vue-router";

// formulaire partage par AddRole et UpdateRole
const props = defineProps({
  role: { type: Object, required: true },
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
  const v = props.role;
  if (vide(v.libelle_role))
    ajouter("libelle_role", "Le libellé est obligatoire");
  else if (v.libelle_role.length > 50)
    ajouter("libelle_role", "Le libellé ne doit pas dépasser 50 caractères");
  if (vide(v.description))
    ajouter("description", "La description est obligatoire");
  erreursClient.value = erreurs;
  return erreurs.length === 0;
}

function envoyer() {
  if (valider()) emit("submit");
}
</script>

<style lang="css" scoped></style>
