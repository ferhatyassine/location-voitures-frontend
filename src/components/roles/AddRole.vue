<template>
  <main class="container py-4">
    <RouterLink to="/roles" class="d-inline-block mb-3"
      >← Retour à la liste</RouterLink
    >
    <h1 class="h2">Ajouter un rôle</h1>
    <p class="text-secondary">Les champs marqués * sont obligatoires.</p>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <RoleForm
      :role="role"
      :erreurs="erreurs"
      texte-bouton="Ajouter"
      @submit="submit"
    />
  </main>
</template>

<script setup>
import { ref } from "vue";
import { useRouter, RouterLink } from "vue-router";
import useRoles from "../../services/RoleServices";
import RoleForm from "./RoleForm.vue";

const { addRole } = useRoles();
const router = useRouter();
const role = ref({
  libelle_role: "",
  description: "",
});
const erreurs = ref([]); // erreurs renvoyees par l'API
const message = ref("");

// on n'envoie pas les champs facultatifs laisses vides
const sansChampsVides = (objet) =>
  Object.fromEntries(
    Object.entries(objet).filter(
      ([, valeur]) => valeur !== "" && valeur !== null,
    ),
  );

function submit() {
  erreurs.value = [];
  message.value = "";
  addRole(sansChampsVides(role.value))
    .then(() => {
      router.push("/roles");
    })
    .catch((err) => {
      erreurs.value = err.response?.data?.errors || [];
      message.value = erreurs.value.length
        ? ""
        : err.response?.data?.message || "Ajout impossible";
    });
}
</script>

<style lang="css" scoped></style>
