<template>
  <main class="container py-4">
    <RouterLink to="/voitures" class="d-inline-block mb-3">← Retour à la liste</RouterLink>
    <h1 class="h2">{{ id ? "Modifier la voiture" : "Ajouter une voiture" }}</h1>
    <p class="text-secondary">Les champs marqués * sont obligatoires.</p>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>
    <div v-if="succes" class="alert alert-success">{{ succes }}</div>

    <form class="card p-4 mb-4" novalidate @submit.prevent="enregistrer">
      <div class="row g-3">
        <!-- listes déroulantes -->
        <div class="col-12 col-md-4">
          <label class="form-label" for="id_marque">Marque *</label>
          <select id="id_marque" class="form-select" :class="{ 'is-invalid': erreur('id_marque') }" v-model="voiture.id_marque">
            <option value="">Choisir une marque</option>
            <option v-for="m in marques" :key="m.id" :value="m.id">{{ m.nom }}</option>
          </select>
          <div class="invalid-feedback">{{ erreur("id_marque") }}</div>
        </div>
        <div class="col-12 col-md-4">
          <label class="form-label" for="id_categorie">Catégorie *</label>
          <select id="id_categorie" class="form-select" :class="{ 'is-invalid': erreur('id_categorie') }" v-model="voiture.id_categorie">
            <option value="">Choisir une catégorie</option>
            <option v-for="c in categories" :key="c.id_categorie" :value="c.id_categorie">{{ c.nom }}</option>
          </select>
          <div class="invalid-feedback">{{ erreur("id_categorie") }}</div>
        </div>
        <div class="col-12 col-md-4">
          <label class="form-label" for="statut">Statut</label>
          <select id="statut" class="form-select" v-model="voiture.statut">
            <option value="disponible">Disponible</option>
            <option value="louee">Louée</option>
            <option value="maintenance">En maintenance</option>
          </select>
        </div>

        <!-- les autres champs sont créés à partir de la liste « champs » -->
        <div v-for="champ in champs" :key="champ.nom" class="col-12 col-md-4">
          <label class="form-label" :for="champ.nom">{{ champ.titre }}</label>
          <input
            :id="champ.nom"
            :type="champ.type"
            class="form-control"
            :class="{ 'is-invalid': erreur(champ.nom) }"
            v-model="voiture[champ.nom]"
          />
          <div class="invalid-feedback">{{ erreur(champ.nom) }}</div>
        </div>
      </div>

      <div class="d-flex justify-content-end gap-2 mt-4">
        <RouterLink to="/voitures" class="btn btn-outline-secondary">Annuler</RouterLink>
        <button type="submit" class="btn btn-success">{{ id ? "Enregistrer" : "Ajouter" }}</button>
      </div>
    </form>

    <!-- la photo s'envoie seulement quand la voiture existe déjà -->
    <form v-if="id" class="card p-4" @submit.prevent="envoyerPhoto">
      <h2 class="h5">Photo de la voiture</h2>
      <div class="row g-3 align-items-end">
        <div class="col-12 col-md-8">
          <label class="form-label" for="photo">Photo (JPG, PNG ou WEBP, 2 Mo maximum)</label>
          <input id="photo" type="file" class="form-control" accept="image/jpeg,image/png,image/webp" @change="choisirFichier" />
        </div>
        <div class="col-12 col-md-4 d-grid">
          <button type="submit" class="btn btn-dark" :disabled="!fichier">Envoyer la photo</button>
        </div>
      </div>
    </form>
  </main>
</template>

<script setup>
import { ref, onBeforeMount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import http from "../../services/http";
import useVoitures from "../../services/VoitureServices";

const { getVoitureById, addVoiture, updateVoiture, uploadPhotoVoiture } = useVoitures();
const route = useRoute();
const router = useRouter();
// /voitures/ajouter : pas d'id ; /voitures/3/edit : id = 3
const id = route.params.id;

const champs = [
  { nom: "modele", titre: "Modèle *", type: "text" },
  { nom: "annee", titre: "Année *", type: "number" },
  { nom: "prix_jour", titre: "Prix par jour ($) *", type: "number" },
  { nom: "immatriculation", titre: "Immatriculation *", type: "text" },
  { nom: "vin", titre: "VIN (17 caractères) *", type: "text" },
  { nom: "nb_places", titre: "Nombre de places *", type: "number" },
  { nom: "couleur", titre: "Couleur", type: "text" },
  { nom: "carburant", titre: "Carburant", type: "text" },
  { nom: "transmission", titre: "Transmission", type: "text" },
  { nom: "kilometrage", titre: "Kilométrage", type: "number" },
];

const voiture = ref({
  id_marque: "",
  id_categorie: "",
  statut: "disponible",
  modele: "",
  annee: "",
  prix_jour: "",
  immatriculation: "",
  vin: "",
  nb_places: "",
  couleur: "",
  carburant: "",
  transmission: "",
  kilometrage: "",
});
const marques = ref([]);
const categories = ref([]);
const fichier = ref(null);
const erreurs = ref([]);
const message = ref("");
const succes = ref("");

// le message d'erreur d'un champ
const erreur = (champ) => erreurs.value.find((e) => e.path === champ)?.msg;

onBeforeMount(() => {
  // remplir les listes déroulantes
  http
    .get("/marques?page=1&limit=100")
    .then((r) => (marques.value = r.data.data))
    .catch(() => (message.value = "Impossible de charger les marques"));
  http
    .get("/categories?page=1&limit=100")
    .then((r) => (categories.value = r.data.data))
    .catch(() => (message.value = "Impossible de charger les catégories"));

  // en modification : on remplit le formulaire avec la voiture
  if (!id) return;
  getVoitureById(id)
    .then((data) => {
      for (const nom in voiture.value) voiture.value[nom] = data[nom] ?? "";
    })
    .catch(() => {
      message.value = "Voiture introuvable";
    });
});

// vérifier les champs avant d'appeler l'API
function valider() {
  const v = voiture.value;
  const liste = [];
  const ajouter = (path, msg) => liste.push({ path, msg });
  const anneeMax = new Date().getFullYear() + 1;

  if (!v.id_marque) ajouter("id_marque", "La marque est obligatoire");
  if (!v.id_categorie) ajouter("id_categorie", "La catégorie est obligatoire");
  if (!v.modele.trim()) ajouter("modele", "Le modèle est obligatoire");
  if (!Number.isInteger(Number(v.annee)) || v.annee < 1990 || v.annee > anneeMax) {
    ajouter("annee", `L'année doit être entre 1990 et ${anneeMax}`);
  }
  if (Number(v.prix_jour) <= 0) ajouter("prix_jour", "Le prix doit être plus grand que 0");
  if (!v.immatriculation.trim()) ajouter("immatriculation", "L'immatriculation est obligatoire");
  if (v.vin.trim().length !== 17) ajouter("vin", "Le VIN doit contenir 17 caractères");
  if (!Number.isInteger(Number(v.nb_places)) || v.nb_places < 1) {
    ajouter("nb_places", "Le nombre de places doit être 1 ou plus");
  }
  if (Number(v.kilometrage) < 0) ajouter("kilometrage", "Le kilométrage ne peut pas être négatif");

  erreurs.value = liste;
  return liste.length === 0;
}

async function enregistrer() {
  message.value = "";
  succes.value = "";
  if (!valider()) return;
  const donnees = {
    ...voiture.value,
    vin: voiture.value.vin.trim(),
    kilometrage: voiture.value.kilometrage === "" ? null : voiture.value.kilometrage,
  };
  try {
    if (id) await updateVoiture(id, donnees);
    else await addVoiture(donnees);
    router.push("/voitures");
  } catch (err) {
    erreurs.value = err.response?.data?.errors || [];
    if (!erreurs.value.length) {
      message.value =
        "Enregistrement impossible : l'immatriculation ou le VIN existe peut-être déjà";
    }
  }
}

function choisirFichier(event) {
  fichier.value = event.target.files[0] || null;
}

async function envoyerPhoto() {
  message.value = "";
  succes.value = "";
  try {
    await uploadPhotoVoiture(id, fichier.value);
    succes.value = "Photo enregistrée";
  } catch (err) {
    message.value = err.response?.data?.message || "Envoi de la photo impossible";
  }
}
</script>