<template>
  <main class="container py-4">
    <RouterLink to="/paiements" class="d-inline-block mb-3">← Retour à la liste</RouterLink>
    <h1 class="h2">{{ id ? "Modifier le paiement" : "Ajouter un paiement" }}</h1>
    <p class="text-secondary">Les champs marqués * sont obligatoires.</p>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <form class="card p-4" novalidate @submit.prevent="enregistrer">
      <div class="row g-3">
        <div class="col-12 col-md-6">
          <label class="form-label" for="locationId">Location concernée *</label>
          <select id="locationId" class="form-select" :class="{ 'is-invalid': erreur('locationId') }" v-model="paiement.locationId">
            <option value="">Choisir une location</option>
            <option v-for="l in locations" :key="idLocation(l)" :value="idLocation(l)">
                           {{ l.numero_contrat || "Location n° " + idLocation(l) }}{{ l.date_retrait ? " · " + new Date(l.date_retrait).toLocaleDateString("fr-CA") : "" }}
            </option>
          </select>
          <div class="invalid-feedback">{{ erreur("locationId") }}</div>
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label" for="reference">Référence</label>
          <input id="reference" type="text" maxlength="50" placeholder="ex. PAY-2026-001" class="form-control" :class="{ 'is-invalid': erreur('reference') }" v-model="paiement.reference" />
          <div class="invalid-feedback">{{ erreur("reference") }}</div>
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label" for="montant">Montant ($) *</label>
          <input id="montant" type="number" step="0.01" min="0" class="form-control" :class="{ 'is-invalid': erreur('montant') }" v-model="paiement.montant" />
          <div class="invalid-feedback">{{ erreur("montant") }}</div>
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label" for="date_paiement">Date du paiement *</label>
          <input id="date_paiement" type="date" class="form-control" :class="{ 'is-invalid': erreur('date_paiement') }" v-model="paiement.date_paiement" />
          <div class="invalid-feedback">{{ erreur("date_paiement") }}</div>
        </div>
        <div class="col-12 col-md-4">
          <label class="form-label" for="type">Type *</label>
          <select id="type" class="form-select" :class="{ 'is-invalid': erreur('type') }" v-model="paiement.type">
            <option value="">Choisir</option>
            <option value="location">Location</option>
            <option value="caution">Caution</option>
            <option value="penalite">Pénalité</option>
            <option value="remboursement">Remboursement</option>
          </select>
          <div class="invalid-feedback">{{ erreur("type") }}</div>
        </div>
        <div class="col-12 col-md-4">
          <label class="form-label" for="methode">Méthode *</label>
          <select id="methode" class="form-select" :class="{ 'is-invalid': erreur('methode') }" v-model="paiement.methode">
            <option value="">Choisir</option>
            <option value="carte">Carte</option>
            <option value="especes">Espèces</option>
            <option value="virement">Virement</option>
            <option value="paypal">PayPal</option>
          </select>
          <div class="invalid-feedback">{{ erreur("methode") }}</div>
        </div>
        <div class="col-12 col-md-4">
          <label class="form-label" for="statut">Statut</label>
          <select id="statut" class="form-select" :class="{ 'is-invalid': erreur('statut') }" v-model="paiement.statut">
            <option value="en_attente">En attente</option>
            <option value="paye">Payé</option>
            <option value="annule">Annulé</option>
            <option value="rembourse">Remboursé</option>
          </select>
          <div class="invalid-feedback">{{ erreur("statut") }}</div>
        </div>
      </div>
      <div class="d-flex justify-content-end gap-2 mt-4">
        <RouterLink to="/paiements" class="btn btn-outline-secondary">Annuler</RouterLink>
        <button type="submit" class="btn btn-success">{{ id ? "Enregistrer" : "Ajouter" }}</button>
      </div>
    </form>
  </main>
</template>

<script setup>
import { ref, onBeforeMount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import usePaiements from "../../services/PaiementServices";
import useLocations from "../../services/LocationServices";

const { getPaiementById, addPaiement, updatePaiement } = usePaiements();
const { getAllLocations } = useLocations();
const route = useRoute();
const router = useRouter();
// /paiements/ajouter : pas d'id ; /paiements/3/edit : id = 3
const id = route.params.id;

const paiement = ref({
  locationId: "",
  reference: "",
  montant: "",
  date_paiement: new Date().toISOString().slice(0, 10), // aujourd'hui par défaut
  type: "",
  methode: "",
  statut: "en_attente",
});
const locations = ref([]);
const erreurs = ref([]);
const message = ref("");

// le message d'erreur d'un champ
const erreur = (champ) => erreurs.value.find((e) => e.path === champ)?.msg;
// la clé d'une location peut s'appeler id ou id_location selon le modèle
const idLocation = (l) => l.id ?? l.id_location;

onBeforeMount(() => {
  // liste des locations pour le menu déroulant
  getAllLocations(1, 100)
    .then((resultat) => {
      locations.value = resultat.data || [];
    })
    .catch(() => {
      message.value = "Impossible de charger les locations";
    });

  // en modification : on remplit le formulaire avec le paiement
  if (!id) return;
  getPaiementById(id)
    .then((data) => {
      paiement.value = {
        locationId: data.locationId,
        reference: data.reference || "",
        montant: data.montant,
        date_paiement: (data.date_paiement || "").slice(0, 10),
        type: data.type,
        methode: data.methode,
        statut: data.statut || "en_attente",
      };
    })
    .catch(() => {
      message.value = "Paiement introuvable";
    });
});

// vérifier les champs avant d'appeler l'API
function valider() {
  const liste = [];
  const p = paiement.value;

  if (!p.locationId) liste.push({ path: "locationId", msg: "Choisissez la location concernée" });
  if (p.montant === "" || Number(p.montant) <= 0) {
    liste.push({ path: "montant", msg: "Le montant doit être plus grand que 0" });
  }
  if (!p.date_paiement) liste.push({ path: "date_paiement", msg: "La date est obligatoire" });
  if (!p.type) liste.push({ path: "type", msg: "Choisissez le type de paiement" });
  if (!p.methode) liste.push({ path: "methode", msg: "Choisissez la méthode de paiement" });
  if (p.reference && !/^[A-Za-z0-9-]{3,50}$/.test(p.reference.trim())) {
    liste.push({ path: "reference", msg: "Lettres, chiffres et tirets seulement (3 à 50 caractères)" });
  }

  erreurs.value = liste;
  return liste.length === 0;
}

async function enregistrer() {
  message.value = "";
  if (!valider()) return;
  const p = paiement.value;
  const donnees = {
    locationId: Number(p.locationId),
    montant: Number(p.montant),
    date_paiement: p.date_paiement,
    type: p.type,
    methode: p.methode,
    statut: p.statut,
  };
  if (p.reference.trim()) donnees.reference = p.reference.trim();
  try {
    if (id) await updatePaiement(id, donnees);
    else await addPaiement(donnees);
    router.push("/paiements");
  } catch (err) {
    erreurs.value = err.response?.data?.errors || [];
    if (!erreurs.value.length) {
      message.value = err.response?.data?.message || "Enregistrement impossible";
    }
  }
}
</script>