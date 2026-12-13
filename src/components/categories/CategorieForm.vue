<template>
  <main class="container py-4">
    <RouterLink to="/categories" class="d-inline-block mb-3">← Retour à la liste</RouterLink>
    <h1 class="h2">{{ id ? "Modifier la catégorie" : "Ajouter une catégorie" }}</h1>
    <p class="text-secondary">Les champs marqués * sont obligatoires.</p>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>
    <div v-if="succes" class="alert alert-success">{{ succes }}</div>

    <form class="card p-4 mb-4" novalidate @submit.prevent="enregistrer">
      <div class="row g-3">
        <div class="col-12 col-md-6">
          <label class="form-label" for="nom">Nom *</label>
          <input id="nom" type="text" class="form-control" :class="{ 'is-invalid': erreur('nom') }" v-model="categorie.nom" />
          <div class="invalid-feedback">{{ erreur("nom") }}</div>
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label" for="age_minimum">Âge minimum *</label>
          <input id="age_minimum" type="number" min="18" class="form-control" :class="{ 'is-invalid': erreur('age_minimum') }" v-model="categorie.age_minimum" />
          <div class="invalid-feedback">{{ erreur("age_minimum") }}</div>
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label" for="prix_jour_base">Prix par jour ($) *</label>
          <input id="prix_jour_base" type="number" step="0.01" min="0" class="form-control" :class="{ 'is-invalid': erreur('prix_jour_base') }" v-model="categorie.prix_jour_base" />
          <div class="invalid-feedback">{{ erreur("prix_jour_base") }}</div>
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label" for="caution">Caution ($) *</label>
          <input id="caution" type="number" step="0.01" min="0" class="form-control" :class="{ 'is-invalid': erreur('caution') }" v-model="categorie.caution" />
          <div class="invalid-feedback">{{ erreur("caution") }}</div>
        </div>
        <div class="col-12">
          <label class="form-label" for="description">Description</label>
          <textarea id="description" rows="3" class="form-control" v-model="categorie.description"></textarea>
        </div>
      </div>
      <div class="d-flex justify-content-end gap-2 mt-4">
        <RouterLink to="/categories" class="btn btn-outline-secondary">Annuler</RouterLink>
        <button type="submit" class="btn btn-success">{{ id ? "Enregistrer" : "Ajouter" }}</button>
      </div>
    </form>

    <!-- l'image s'envoie seulement quand la catégorie existe déjà -->
    <form v-if="id" class="card p-4" @submit.prevent="envoyerImage">
      <h2 class="h5">Image de la catégorie</h2>
      <div class="row g-3 align-items-end">
        <div class="col-12 col-md-8">
          <label class="form-label" for="image">Image (JPG, PNG ou WEBP, 2 Mo maximum)</label>
          <input id="image" type="file" class="form-control" accept="image/jpeg,image/png,image/webp" @change="choisirFichier" />
        </div>
        <div class="col-12 col-md-4 d-grid">
          <button type="submit" class="btn btn-dark" :disabled="!fichier">Envoyer l'image</button>
        </div>
      </div>
    </form>
  </main>
</template>

<script setup>
import { ref, onBeforeMount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import useCategories from "../../services/CategorieServices";

const { getCategorieById, addCategorie, updateCategorie, uploadImageCategorie } = useCategories();
const route = useRoute();
const router = useRouter();
// /categories/ajouter : pas d'id ; /categories/3/edit : id = 3
const id = route.params.id;

const categorie = ref({
  nom: "",
  description: "",
  prix_jour_base: "",
  caution: "",
  age_minimum: "",
});
const fichier = ref(null);
const erreurs = ref([]);
const message = ref("");
const succes = ref("");

// le message d'erreur d'un champ
const erreur = (champ) => erreurs.value.find((e) => e.path === champ)?.msg;

// en modification : on remplit le formulaire avec la catégorie
onBeforeMount(() => {
  if (!id) return;
  getCategorieById(id)
    .then((data) => {
      categorie.value = {
        nom: data.nom,
        description: data.description || "",
        prix_jour_base: data.prix_jour_base,
        caution: data.caution,
        age_minimum: data.age_minimum,
      };
    })
    .catch(() => {
      message.value = "Catégorie introuvable";
    });
});

// vérifier les champs avant d'appeler l'API
function valider() {
  const liste = [];
  const c = categorie.value;
  if (!c.nom.trim()) liste.push({ path: "nom", msg: "Le nom est obligatoire" });
  if (Number(c.prix_jour_base) <= 0) {
    liste.push({ path: "prix_jour_base", msg: "Le prix doit être plus grand que 0" });
  }
  if (c.caution === "" || Number(c.caution) < 0) {
    liste.push({ path: "caution", msg: "La caution est obligatoire et ne peut pas être négative" });
  }
  if (!Number.isInteger(Number(c.age_minimum)) || Number(c.age_minimum) < 18) {
    liste.push({ path: "age_minimum", msg: "L'âge minimum doit être un nombre entier, 18 ou plus" });
  }
  erreurs.value = liste;
  return liste.length === 0;
}

async function enregistrer() {
  message.value = "";
  succes.value = "";
  if (!valider()) return;
  try {
    if (id) await updateCategorie(id, categorie.value);
    else await addCategorie(categorie.value);
    router.push("/categories");
  } catch (err) {
    erreurs.value = err.response?.data?.errors || [];
    if (!erreurs.value.length) {
      message.value = err.response?.data?.message || "Enregistrement impossible";
    }
  }
}

function choisirFichier(event) {
  fichier.value = event.target.files[0] || null;
}

async function envoyerImage() {
  message.value = "";
  succes.value = "";
  try {
    await uploadImageCategorie(id, fichier.value);
    succes.value = "Image enregistrée";
  } catch (err) {
    message.value = err.response?.data?.message || "Envoi de l'image impossible";
  }
}
</script>