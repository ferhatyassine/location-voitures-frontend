<template>
  <!-- novalidate : nos propres messages remplacent les bulles du navigateur -->
  <form @submit.prevent="emit('submit')" class="card p-4" novalidate>
    <div class="row g-3">
      <div class="col-12 col-md-6">
        <label class="form-label" for="numero_contrat">Numéro de contrat *</label>
        <input id="numero_contrat" type="text" class="form-control" :class="{ 'is-invalid': error('numero_contrat') }" v-model="location.numero_contrat" placeholder="LOC-2026-0001" />
        <div class="invalid-feedback">{{ errorMessage("numero_contrat") }}</div>
      </div>
      <div class="col-12 col-md-6">
        <label class="form-label" for="statut">Statut</label>
        <select id="statut" class="form-select" :class="{ 'is-invalid': error('statut') }" v-model="location.statut">
          <option value="reservee">Réservée</option>
          <option value="en_cours">En cours</option>
          <option value="terminee">Terminée</option>
          <option value="annulee">Annulée</option>
        </select>
        <div class="invalid-feedback">{{ errorMessage("statut") }}</div>
      </div>

      <div class="col-12 col-md-6">
        <label class="form-label" for="userId">Client *</label>
        <!-- un client connecte reserve pour lui-meme : pas de choix -->
        <input v-if="!estPersonnel" id="userId" type="text" class="form-control" :value="nomClient" disabled />
        <select v-else-if="clients.length" id="userId" class="form-select" :class="{ 'is-invalid': error('userId') }" v-model="location.userId">
          <option value="">Choisir un client</option>
          <option v-for="client in clients" :key="client.id" :value="client.id">{{ client.prenom }} {{ client.nom }} ({{ client.email }})</option>
        </select>
        <input v-else id="userId" type="number" min="1" class="form-control" :class="{ 'is-invalid': error('userId') }" v-model="location.userId" placeholder="Id du client" />
        <div class="invalid-feedback">{{ errorMessage("userId") }}</div>
      </div>
      <div class="col-12 col-md-6">
        <label class="form-label" for="voitureId">Voiture *</label>
        <select id="voitureId" class="form-select" :class="{ 'is-invalid': error('voitureId') }" v-model="location.voitureId">
          <option value="">Choisir une voiture</option>
          <option v-for="voiture in voitures" :key="voiture.id_voiture" :value="voiture.id_voiture">{{ voiture.modele }} {{ voiture.annee }} — {{ voiture.immatriculation }}</option>
        </select>
        <div class="invalid-feedback">{{ errorMessage("voitureId") }}</div>
      </div>

      <div class="col-12 col-md-6">
        <label class="form-label" for="agenceRetraitId">Agence de retrait *</label>
        <select id="agenceRetraitId" class="form-select" :class="{ 'is-invalid': error('agenceRetraitId') }" v-model="location.agenceRetraitId">
          <option value="">Choisir une agence</option>
          <option v-for="agence in agences" :key="agence.id" :value="agence.id">{{ agence.nom }}</option>
        </select>
        <div class="invalid-feedback">{{ errorMessage("agenceRetraitId") }}</div>
      </div>
      <div class="col-12 col-md-6">
        <label class="form-label" for="agenceRetourId">Agence de retour *</label>
        <select id="agenceRetourId" class="form-select" :class="{ 'is-invalid': error('agenceRetourId') }" v-model="location.agenceRetourId">
          <option value="">Choisir une agence</option>
          <option v-for="agence in agences" :key="agence.id" :value="agence.id">{{ agence.nom }}</option>
        </select>
        <div class="invalid-feedback">{{ errorMessage("agenceRetourId") }}</div>
      </div>

      <div class="col-12 col-md-4">
        <label class="form-label" for="date_retrait">Date de retrait *</label>
        <input id="date_retrait" type="datetime-local" class="form-control" :class="{ 'is-invalid': error('date_retrait') }" v-model="location.date_retrait" />
        <div class="invalid-feedback">{{ errorMessage("date_retrait") }}</div>
      </div>
      <div class="col-12 col-md-4">
        <label class="form-label" for="date_retour_prevue">Date de retour prévue *</label>
        <input id="date_retour_prevue" type="datetime-local" class="form-control" :class="{ 'is-invalid': error('date_retour_prevue') }" v-model="location.date_retour_prevue" />
        <div class="invalid-feedback">{{ errorMessage("date_retour_prevue") }}</div>
      </div>
      <div class="col-12 col-md-4">
        <label class="form-label" for="date_retour_reelle">Date de retour réelle</label>
        <input id="date_retour_reelle" type="datetime-local" class="form-control" :class="{ 'is-invalid': error('date_retour_reelle') }" v-model="location.date_retour_reelle" />
        <div class="invalid-feedback">{{ errorMessage("date_retour_reelle") }}</div>
      </div>

      <div class="col-6 col-md-3">
        <label class="form-label" for="km_depart">Km au départ</label>
        <input id="km_depart" type="number" min="0" class="form-control" :class="{ 'is-invalid': error('km_depart') }" v-model="location.km_depart" />
        <div class="invalid-feedback">{{ errorMessage("km_depart") }}</div>
      </div>
      <div class="col-6 col-md-3">
        <label class="form-label" for="km_retour">Km au retour</label>
        <input id="km_retour" type="number" min="0" class="form-control" :class="{ 'is-invalid': error('km_retour') }" v-model="location.km_retour" />
        <div class="invalid-feedback">{{ errorMessage("km_retour") }}</div>
      </div>
      <div class="col-6 col-md-3">
        <label class="form-label" for="montant_total">Montant total ($) *</label>
        <input id="montant_total" type="number" step="0.01" min="0" class="form-control" :class="{ 'is-invalid': error('montant_total') }" v-model="location.montant_total" />
        <div class="invalid-feedback">{{ errorMessage("montant_total") }}</div>
      </div>
      <div class="col-6 col-md-3">
        <label class="form-label" for="frais_retard">Frais de retard ($)</label>
        <input id="frais_retard" type="number" step="0.01" min="0" class="form-control" :class="{ 'is-invalid': error('frais_retard') }" v-model="location.frais_retard" />
        <div class="invalid-feedback">{{ errorMessage("frais_retard") }}</div>
      </div>
    </div>

    <div class="d-flex justify-content-end gap-2 mt-4">
      <RouterLink to="/locations" class="btn btn-outline-secondary">Annuler</RouterLink>
      <button type="submit" class="btn btn-success">{{ texteBouton }}</button>
    </div>
  </form>
</template>

<script setup>
import { ref, computed, onBeforeMount } from "vue";
import { RouterLink } from "vue-router";
import http from "../../services/http";
import { useUserStore } from "../../stores/userStore";

// le formulaire est partage par AddLocation et UpdateLocation
const props = defineProps({
  location: { type: Object, required: true },
  erreurs: { type: Array, default: () => [] },
  texteBouton: { type: String, default: "Enregistrer" },
});
const emit = defineEmits(["submit"]);

const voitures = ref([]);
const agences = ref([]);
const clients = ref([]);

const userStore = useUserStore();
const estPersonnel = computed(() => ["admin", "employe"].includes(userStore.role));
const nomClient = computed(() => `${userStore.user?.prenom || ""} ${userStore.user?.nom || ""} (vous)`);

const error = (champ) => props.erreurs.some((e) => e.path === champ);
const errorMessage = (champ) => props.erreurs.find((e) => e.path === champ)?.msg;

// listes deroulantes : voitures et agences (publiques), clients (admin seulement)
onBeforeMount(() => {
  http.get("/voitures?page=1&limit=100").then((r) => (voitures.value = r.data.voitures || []));
  http.get("/agences?page=1&limit=100").then((r) => (agences.value = r.data.data || []));
  if (userStore.role !== "admin") return; // la liste des utilisateurs est reservee a l'admin
  http
    .get("/users?page=1&limit=100")
    .then((r) => (clients.value = r.data.data || []))
    .catch(() => (clients.value = [])); // pas admin : on saisit l'id du client
});
</script>

<style lang="css" scoped></style>
