<template>
  <main class="container py-4">
    <RouterLink to="/roles" class="d-inline-block mb-3"
      >← Retour à la liste</RouterLink
    >
    <h1 class="h2">Modifier le rôle</h1>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>
    <div v-if="succes" class="alert alert-success">{{ succes }}</div>

    <RoleForm
      v-if="role"
      :role="role"
      :erreurs="erreurs"
      texte-bouton="Enregistrer"
      @submit="submit"
    />
  </main>
</template>

<script setup>
import { ref, onBeforeMount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import useRoles from "../../services/RoleServices";
import RoleForm from "./RoleForm.vue";

const { getRoleById, updateRole } = useRoles();
const route = useRoute();
const router = useRouter();
const role = ref(null);
const erreurs = ref([]);
const message = ref("");
const succes = ref("");

// on n'envoie pas les champs facultatifs laisses vides
const sansChampsVides = (objet) =>
  Object.fromEntries(
    Object.entries(objet).filter(
      ([, valeur]) => valeur !== "" && valeur !== null,
    ),
  );

onBeforeMount(() => {
  getRoleById(route.params.id)
    .then((data) => {
      // on garde seulement les champs du formulaire
      role.value = {
        libelle_role: data.libelle_role ?? "",
        description: data.description ?? "",
      };
    })
    .catch(() => {
      message.value = "Rôle introuvable";
    });
});

function submit() {
  erreurs.value = [];
  message.value = "";
  updateRole(route.params.id, sansChampsVides(role.value))
    .then(() => {
      router.push("/roles");
    })
    .catch((err) => {
      erreurs.value = err.response?.data?.errors || [];
      message.value = erreurs.value.length
        ? ""
        : err.response?.data?.message || "Modification impossible";
    });
}
</script>

<style lang="css" scoped></style>
