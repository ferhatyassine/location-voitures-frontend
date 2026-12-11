<template>
  <main class="container py-4">
    <RouterLink to="/marques" class="d-inline-block mb-3">← Retour à la liste</RouterLink>
    <h1 class="h2">{{ id ? "Modifier la marque" : "Ajouter une marque" }}</h1>
    <p class="text-secondary">Les champs marqués * sont obligatoires.</p>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>
    <div v-if="succes" class="alert alert-success">{{ succes }}</div>

    <form class="card p-4 mb-4" novalidate @submit.prevent="enregistrer">
      <div class="row g-3">
        <div class="col-12 col-md-6">
          <label class="form-label" for="nom">Nom *</label>
          <input id="nom" type="text" maxlength="50" class="form-control" :class="{ 'is-invalid': erreur('nom') }" v-model="marque.nom" />
          <div class="invalid-feedback">{{ erreur("nom") }}</div>
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label" for="pays">Pays d'origine *</label>
          <input id="pays" type="text" maxlength="50" class="form-control" :class="{ 'is-invalid': erreur('pays') }" v-model="marque.pays" />
          <div class="invalid-feedback">{{ erreur("pays") }}</div>
        </div>
      </div>
      <div class="d-flex justify-content-end gap-2 mt-4">
        <RouterLink to="/marques" class="btn btn-outline-secondary">Annuler</RouterLink>
        <button type="submit" class="btn btn-success">{{ id ? "Enregistrer" : "Ajouter" }}</button>
      </div>
    </form>

    <!-- le logo s'envoie seulement quand la marque existe déjà -->
    <form v-if="id" class="card p-4" @submit.prevent="envoyerLogo">
      <h2 class="h5">Logo de la marque</h2>
      <div class="row g-3 align-items-end">
        <div class="col-12 col-md-8">
          <label class="form-label" for="image">Logo (JPG, PNG ou WEBP, 2 Mo maximum)</label>
          <input id="image" type="file" class="form-control" :class="{ 'is-invalid': erreurFichier }" accept="image/jpeg,image/png,image/webp" @change="choisirFichier" />
          <div class="invalid-feedback">{{ erreurFichier }}</div>
        </div>
        <div class="col-12 col-md-4 d-grid">
          <button type="submit" class="btn btn-dark" :disabled="!fichier">Envoyer le logo</button>
        </div>
      </div>
    </form>
  </main>
</template>

<script setup>
import { ref, onBeforeMount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import useMarques from "../../services/MarqueServices";

const { getMarqueById, addMarque, updateMarque, uploadLogoMarque } = useMarques();
const route = useRoute();
const router = useRouter();
// /marques/ajouter : pas d'id ; /marques/3/edit : id = 3
const id = route.params.id;

const marque = ref({ nom: "", pays: "" });
const fichier = ref(null);
const erreurFichier = ref("");
const erreurs = ref([]);
const message = ref("");
const succes = ref("");

// le message d'erreur d'un champ
const erreur = (champ) => erreurs.value.find((e) => e.path === champ)?.msg;

// en modification : on remplit le formulaire avec la marque
onBeforeMount(() => {
  if (!id) return;
  getMarqueById(id)
    .then((resultat) => {
      const data = resultat.data ?? resultat; // selon le format renvoyé par l'API
      marque.value = { nom: data.nom, pays: data.pays };
    })
    .catch(() => {
      message.value = "Marque introuvable";
    });
});

// vérifier les champs avant d'appeler l'API
function valider() {
  const liste = [];
  const m = marque.value;
  const lettres = /^[A-Za-zÀ-ÿ\s'-]+$/;

  if (!m.nom.trim()) liste.push({ path: "nom", msg: "Le nom est obligatoire" });
  else if (m.nom.trim().length < 2) liste.push({ path: "nom", msg: "Le nom doit contenir au moins 2 caractères" });
  else if (m.nom.length > 50) liste.push({ path: "nom", msg: "Le nom ne doit pas dépasser 50 caractères" });

  if (!m.pays.trim()) liste.push({ path: "pays", msg: "Le pays est obligatoire" });
  else if (!lettres.test(m.pays.trim())) liste.push({ path: "pays", msg: "Le pays ne doit contenir que des lettres" });
  else if (m.pays.length > 50) liste.push({ path: "pays", msg: "Le pays ne doit pas dépasser 50 caractères" });

  erreurs.value = liste;
  return liste.length === 0;
}

async function enregistrer() {
  message.value = "";
  succes.value = "";
  if (!valider()) return;
  const donnees = { nom: marque.value.nom.trim(), pays: marque.value.pays.trim() };
  try {
    if (id) await updateMarque(id, donnees);
    else await addMarque(donnees);
    router.push("/marques");
  } catch (err) {
    erreurs.value = err.response?.data?.errors || [];
    if (!erreurs.value.length) {
      message.value = err.response?.data?.message || "Enregistrement impossible";
    }
  }
}

function choisirFichier(event) {
  const f = event.target.files[0] || null;
  erreurFichier.value = "";
  fichier.value = null;
  if (!f) return;
  if (!["image/jpeg", "image/png", "image/webp"].includes(f.type)) {
    erreurFichier.value = "Formats acceptés : JPG, PNG ou WEBP";
  } else if (f.size > 2 * 1024 * 1024) {
    erreurFichier.value = "Le logo ne doit pas dépasser 2 Mo";
  } else {
    fichier.value = f;
  }
}

async function envoyerLogo() {
  message.value = "";
  succes.value = "";
  try {
    await uploadLogoMarque(id, fichier.value);
    succes.value = "Logo enregistré";
  } catch (err) {
    message.value = err.response?.data?.message || "Envoi du logo impossible";
  }
}
</script>
