<template>
  <main class="container py-4">
    <div
      class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"
    >
      <h1 class="h2 mb-0">Liste des rôles</h1>
      <RouterLink v-if="estAdmin" to="/roles/ajouter" class="btn btn-warning"
        >+ Ajouter un rôle</RouterLink
      >
    </div>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <div class="table-responsive">
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th scope="col">Libellé</th>
            <th scope="col">Description</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="role in roles" :key="role.id">
            <td class="fw-semibold">{{ role.libelle_role }}</td>
            <td>{{ role.description }}</td>
            <td>
              <div class="d-flex flex-wrap gap-1">
                <button
                  v-if="estAdmin"
                  @click="goToUpdate(role.id)"
                  class="btn btn-primary btn-sm"
                >
                  Modifier
                </button>
                <button
                  v-if="estAdmin"
                  @click="removeRole(role.id)"
                  class="btn btn-danger btn-sm"
                >
                  Supprimer
                </button>
                <button
                  @click="goToDetails(role.id)"
                  class="btn btn-info btn-sm"
                >
                  Voir
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="roles.length === 0">
            <td colspan="3" class="text-center text-secondary">Aucun rôle</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="text-secondary">{{ total }} rôle(s)</p>
  </main>
</template>

<script setup>
import { ref, computed, onBeforeMount } from "vue";
import { useRouter, RouterLink } from "vue-router";
import useRoles from "../../services/RoleServices";
import { useUserStore } from "../../stores/userStore";

const { getAllRoles, deleteRole } = useRoles();
const roles = ref([]);
const page = ref(1);
const totalPages = ref(1);
const total = ref(0);
const message = ref("");
const router = useRouter();

// les boutons dependent du role de l'utilisateur connecte
const userStore = useUserStore();
const estAdmin = computed(() => userStore.role === "admin");

function chargerPage(numero) {
  getAllRoles(numero)
    .then((resultat) => {
      roles.value = resultat.data;
      total.value = resultat.data.length;
    })
    .catch(() => {
      message.value =
        "Impossible de charger les roles (le backend est-il lancé ?)";
    });
}

onBeforeMount(() => {
  chargerPage(1);
});

function goToUpdate(id) {
  router.push(`/roles/${id}/edit`);
}

function removeRole(id) {
  if (
    confirm(
      "Supprimer ce rôle ? Attention : ne supprimez pas admin, employe ou client.",
    )
  ) {
    deleteRole(id)
      .then(() => {
        roles.value = roles.value.filter((role) => role.id !== id);
        total.value--;
      })
      .catch((err) => {
        message.value = err.response?.data?.message || "Suppression impossible";
      });
  }
}

function goToDetails(id) {
  router.push(`/roles/${id}/details`);
}
</script>

<style lang="css" scoped></style>
