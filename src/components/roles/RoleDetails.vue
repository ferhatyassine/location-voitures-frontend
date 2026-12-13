<template>
  <main class="container py-4">
    <RouterLink to="/roles" class="d-inline-block mb-3"
      >← Retour à la liste</RouterLink
    >

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <div v-if="role" class="card">
      <div class="row g-0">
        <div class="col-12">
          <div class="card-body">
            <h1 class="h3 card-title">{{ role.libelle_role }}</h1>
            <ul class="list-unstyled mb-3">
              <li><strong>Description :</strong> {{ role.description }}</li>
            </ul>
            <button
              v-if="estAdmin"
              @click="router.push(`/roles/${role.id}/edit`)"
              class="btn btn-primary"
            >
              Modifier
            </button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onBeforeMount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import useRoles from "../../services/RoleServices";
import { useUserStore } from "../../stores/userStore";

const { getRoleById } = useRoles();
const route = useRoute();
const router = useRouter();
const userStore = useUserStore();
const estAdmin = computed(() => userStore.role === "admin");
const role = ref(null);
const message = ref("");

onBeforeMount(() => {
  getRoleById(route.params.id)
    .then((data) => {
      role.value = data;
    })
    .catch(() => {
      message.value = "Rôle introuvable";
    });
});
</script>

<style lang="css" scoped></style>
