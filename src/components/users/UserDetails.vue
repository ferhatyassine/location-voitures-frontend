<template>
  <main class="container py-4">
    <RouterLink to="/users" class="d-inline-block mb-3"
      >← Retour à la liste</RouterLink
    >

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <div v-if="user" class="card">
      <div class="row g-0">
        <div class="col-12 col-md-5">
          <img
            v-if="user.photo"
            :src="urlImage(user.photo)"
            :alt="user.nom"
            class="img-fluid w-100 h-100 object-fit-cover rounded-start"
            crossorigin="anonymous"
          />
          <div
            v-else
            class="bg-light h-100 d-flex align-items-center justify-content-center p-5 text-secondary"
          >
            Aucune image
          </div>
        </div>
        <div class="col-12 col-md-7">
          <div class="card-body">
            <h1 class="h3 card-title">{{ user.prenom }} {{ user.nom }}</h1>
            <ul class="list-unstyled mb-3">
              <li><strong>Email :</strong> {{ user.email }}</li>
              <li><strong>Téléphone :</strong> {{ user.telephone || "—" }}</li>
              <li><strong>Naissance :</strong> {{ user.naissance || "—" }}</li>
              <li>
                <strong>Permis :</strong> {{ user.num_permis || "—" }} (expire :
                {{ user.expiration_permis || "—" }})
              </li>
              <li><strong>Actif :</strong> {{ user.actif ? "Oui" : "Non" }}</li>
              <li>
                <strong>Rôles :</strong>
                <span
                  v-for="r in user.Roles"
                  :key="r.id"
                  class="badge text-bg-dark me-1"
                  >{{ r.libelle_role
                  }}<button
                    v-if="estAdmin"
                    type="button"
                    class="btn-close btn-close-white ms-1"
                    style="font-size: 0.6rem"
                    :aria-label="'Retirer ' + r.libelle_role"
                    @click="retirerRole(r)"
                  ></button
                ></span>
              </li>
            </ul>
            <button
              v-if="estAdmin"
              @click="router.push(`/users/${user.id}/edit`)"
              class="btn btn-primary"
            >
              Modifier
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Donner un role (admin) -->
    <form
      v-if="user && estAdmin"
      @submit.prevent="donnerRole"
      class="card p-4 mt-4"
    >
      <h2 class="h5">Donner un rôle</h2>
      <div v-if="succes" class="alert alert-success">{{ succes }}</div>
      <div class="row g-3 align-items-end">
        <div class="col-12 col-md-8">
          <label class="form-label" for="role">Rôle</label>
          <select id="role" class="form-select" v-model="roleChoisi">
            <option value="">Choisir un rôle</option>
            <option v-for="r in roles" :key="r.id" :value="r.libelle_role">
              {{ r.libelle_role }}
            </option>
          </select>
        </div>
        <div class="col-12 col-md-4 d-grid">
          <button type="submit" class="btn btn-dark" :disabled="!roleChoisi">
            Donner ce rôle
          </button>
        </div>
      </div>
    </form>
  </main>
</template>

<script setup>
import { ref, computed, onBeforeMount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import useUsers from "../../services/UserServices";
import { useUserStore } from "../../stores/userStore";

const { getUserById, getRoles, addRoleUser, removeRoleUser } = useUsers();
const route = useRoute();
const router = useRouter();
const userStore = useUserStore();
const estAdmin = computed(() => userStore.role === "admin");
const user = ref(null);
const message = ref("");

const urlImage = (chemin) =>
  import.meta.env.VITE_APP_API_URL.replace("/api", "") + "/" + chemin;
const roles = ref([]);
const roleChoisi = ref("");
const succes = ref("");

// relire l'utilisateur (apres chaque changement de role)
function chargerUser() {
  getUserById(route.params.id)
    .then((data) => {
      user.value = data;
    })
    .catch(() => {
      message.value = "Utilisateur introuvable";
    });
}

onBeforeMount(() => {
  chargerUser();
  if (estAdmin.value) getRoles().then((data) => (roles.value = data));
});

function donnerRole() {
  message.value = "";
  addRoleUser(user.value.id, roleChoisi.value)
    .then((resultat) => {
      succes.value = resultat.message;
      roleChoisi.value = "";
      chargerUser();
    })
    .catch((err) => {
      message.value =
        err.response?.data?.message || "Impossible de donner ce rôle";
    });
}

function retirerRole(role) {
  if (confirm(`Retirer le rôle ${role.libelle_role} ?`)) {
    removeRoleUser(user.value.id, role.id)
      .then((resultat) => {
        succes.value = resultat.message;
        chargerUser();
      })
      .catch((err) => {
        message.value =
          err.response?.data?.message || "Impossible de retirer ce rôle";
      });
  }
}
</script>

<style lang="css" scoped></style>
