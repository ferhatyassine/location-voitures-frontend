<template>
  <main class="container py-4">
    <div
      class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"
    >
      <h1 class="h2 mb-0">Liste des utilisateurs</h1>
    </div>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <div class="table-responsive">
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th scope="col">Image</th>
            <th scope="col">Nom</th>
            <th scope="col">Email</th>
            <th scope="col">Rôles</th>
            <th scope="col">Actif</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>
              <img
                v-if="user.photo"
                :src="urlImage(user.photo)"
                :alt="user.nom"
                width="80"
                height="56"
                class="rounded object-fit-cover"
                crossorigin="anonymous"
              />
              <span v-else class="text-secondary small">Aucune</span>
            </td>
            <td class="fw-semibold">{{ user.prenom }} {{ user.nom }}</td>
            <td>{{ user.email }}</td>
            <td>
              <span
                v-for="r in user.Roles"
                :key="r.id"
                class="badge text-bg-dark me-1"
                >{{ r.libelle_role }}</span
              >
            </td>
            <td>
              <span
                class="badge"
                :class="user.actif ? 'text-bg-success' : 'text-bg-secondary'"
                >{{ user.actif ? "Oui" : "Non" }}</span
              >
            </td>
            <td>
              <div class="d-flex flex-wrap gap-1">
                <button
                  v-if="estAdmin"
                  @click="goToUpdate(user.id)"
                  class="btn btn-primary btn-sm"
                >
                  Modifier
                </button>
                <button
                  v-if="estAdmin"
                  @click="removeUser(user.id)"
                  class="btn btn-danger btn-sm"
                >
                  Supprimer
                </button>
                <button
                  @click="goToDetails(user.id)"
                  class="btn btn-info btn-sm"
                >
                  Voir
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="users.length === 0">
            <td colspan="6" class="text-center text-secondary">
              Aucun utilisateur
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <nav
      class="d-flex flex-wrap justify-content-between align-items-center gap-2"
      aria-label="Pagination"
    >
      <span class="text-secondary"
        >Page {{ page }} sur {{ totalPages }} · {{ total }} utilisateur(s)</span
      >
      <div class="btn-group">
        <button
          class="btn btn-outline-dark"
          :disabled="page <= 1"
          @click="chargerPage(page - 1)"
        >
          Précédent
        </button>
        <button
          class="btn btn-outline-dark"
          :disabled="page >= totalPages"
          @click="chargerPage(page + 1)"
        >
          Suivant
        </button>
      </div>
    </nav>
  </main>
</template>

<script setup>
import { ref, computed, onBeforeMount } from "vue";
import { useRouter, RouterLink } from "vue-router";
import useUsers from "../../services/UserServices";
import { useUserStore } from "../../stores/userStore";

const { getAllUsers, deleteUser } = useUsers();
const users = ref([]);
const page = ref(1);
const totalPages = ref(1);
const total = ref(0);
const message = ref("");
const router = useRouter();

// les boutons dependent du role de l'utilisateur connecte
const userStore = useUserStore();
const estAdmin = computed(() => userStore.role === "admin");

// l'API enregistre un chemin relatif (uploads/...) : on ajoute l'adresse du serveur
const urlImage = (chemin) =>
  import.meta.env.VITE_APP_API_URL.replace("/api", "") + "/" + chemin;

function chargerPage(numero) {
  getAllUsers(numero)
    .then((resultat) => {
      users.value = resultat.data;
      page.value = resultat.pagination.page;
      totalPages.value = resultat.pagination.totalPages || 1;
      total.value = resultat.pagination.total;
    })
    .catch(() => {
      message.value =
        "Impossible de charger les users (le backend est-il lancé ?)";
    });
}

onBeforeMount(() => {
  chargerPage(1);
});

function goToUpdate(id) {
  router.push(`/users/${id}/edit`);
}

function removeUser(id) {
  if (confirm("Voulez-vous vraiment supprimer cet utilisateur ?")) {
    deleteUser(id)
      .then(() => {
        users.value = users.value.filter((user) => user.id !== id);
        total.value--;
      })
      .catch((err) => {
        message.value = err.response?.data?.message || "Suppression impossible";
      });
  }
}

function goToDetails(id) {
  router.push(`/users/${id}/details`);
}
</script>

<style lang="css" scoped></style>
