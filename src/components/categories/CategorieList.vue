<template>
  <main class="container py-4">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
      <h1 class="h2 mb-0">Liste des catégories</h1>
      <RouterLink v-if="estAdmin" to="/categories/ajouter" class="btn btn-warning">
        + Ajouter une catégorie
      </RouterLink>
    </div>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <div class="table-responsive">
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th scope="col">Image</th>
            <th scope="col">Nom</th>
            <th scope="col">Description</th>
            <th scope="col">Prix / jour</th>
            <th scope="col">Caution</th>
            <th scope="col">Âge minimum</th>
            <th v-if="estAdmin" scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="categorie in categories" :key="categorie.id_categorie">
            <td>
              <img
                v-if="categorie.image"
                :src="urlImage(categorie.image)"
                :alt="categorie.nom"
                width="100"
                height="70"
                class="rounded object-fit-cover"
                crossorigin="anonymous"
              />
              <span v-else class="text-secondary small">Aucune</span>
            </td>
            <td class="fw-semibold">{{ categorie.nom }}</td>
            <td>{{ categorie.description }}</td>
            <td>{{ prix(categorie.prix_jour_base) }} $</td>
            <td>{{ prix(categorie.caution) }} $</td>
            <td>{{ categorie.age_minimum }} ans</td>
            <td v-if="estAdmin">
              <div class="d-flex flex-wrap gap-1">
                <RouterLink
                  :to="`/categories/${categorie.id_categorie}/edit`"
                  class="btn btn-primary btn-sm"
                >
                  Modifier
                </RouterLink>
                <button class="btn btn-danger btn-sm" @click="supprimer(categorie)">
                  Supprimer
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="categories.length === 0">
            <td colspan="7" class="text-center text-secondary">Aucune catégorie</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <nav
      class="d-flex flex-wrap justify-content-between align-items-center gap-2"
      aria-label="Pagination"
    >
      <span class="text-secondary">
        Page {{ page }} sur {{ totalPages }} · {{ total }} catégorie(s)
      </span>
      <div class="btn-group">
        <button class="btn btn-outline-dark" :disabled="page <= 1" @click="chargerPage(page - 1)">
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
import { RouterLink } from "vue-router";
import http from "../../services/http";
import useCategories from "../../services/CategorieServices";
import { useUserStore } from "../../stores/userStore";

const { getAllCategories, deleteCategorie } = useCategories();
const userStore = useUserStore();
// seul l'admin voit les boutons Ajouter, Modifier et Supprimer
const estAdmin = computed(() => userStore.role === "admin");

const categories = ref([]);
const page = ref(1);
const totalPages = ref(1);
const total = ref(0);
const message = ref("");

const urlImage = (chemin) =>
  import.meta.env.VITE_APP_API_URL.replace("/api", "") + "/" + chemin;

// "45.00" devient "45,00"
const prix = (valeur) => Number(valeur).toFixed(2).replace(".", ",");

function chargerPage(numero) {
  getAllCategories(numero)
    .then((resultat) => {
      categories.value = resultat.data;
      page.value = resultat.pagination.page;
      totalPages.value = resultat.pagination.totalPages || 1;
      total.value = resultat.pagination.total;
    })
    .catch(() => {
      message.value = "Impossible de charger les catégories (le backend est-il lancé ?)";
    });
}

onBeforeMount(() => {
  chargerPage(1);
});

async function supprimer(categorie) {
  message.value = "";
  try {
    // supprimer une catégorie supprimerait aussi ses voitures : on vérifie avant
    const resultat = await http.get("/voitures?page=1&limit=1000");
    const nombre = resultat.data.voitures.filter(
      (v) => v.id_categorie === categorie.id_categorie,
    ).length;
    if (nombre > 0) {
      message.value = `Suppression impossible : « ${categorie.nom} » contient ${nombre} voiture(s)`;
      return;
    }
    if (!confirm(`Voulez-vous vraiment supprimer « ${categorie.nom} » ?`)) return;
    await deleteCategorie(categorie.id_categorie);
    chargerPage(1);
  } catch (err) {
    message.value = err.response?.data?.message || "Suppression impossible";
  }
}
</script>