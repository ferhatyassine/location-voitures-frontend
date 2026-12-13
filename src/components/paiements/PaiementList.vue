<template>
  <main class="container py-4">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
      <h1 class="h2 mb-0">Liste des paiements</h1>
      <RouterLink to="/paiements/ajouter" class="btn btn-warning">
        + Ajouter un paiement
      </RouterLink>
    </div>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>

    <div class="table-responsive">
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th scope="col">Référence</th>
            <th scope="col">Date</th>
            <th scope="col">Montant</th>
            <th scope="col">Type</th>
            <th scope="col">Méthode</th>
            <th scope="col">Statut</th>
            <th scope="col">Location</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="paiement in paiements" :key="paiement.id">
            <td class="fw-semibold">{{ paiement.reference || "—" }}</td>
            <td>{{ date(paiement.date_paiement) }}</td>
            <td>{{ prix(paiement.montant) }} $</td>
            <td>{{ libelle(paiement.type) }}</td>
            <td>{{ libelle(paiement.methode) }}</td>
            <td>
              <span class="badge" :class="couleurStatut(paiement.statut)">
                {{ libelle(paiement.statut) }}
              </span>
            </td>
            <td>{{ paiement.Location?.numero_contrat || "n° " + paiement.locationId }}</td>
            <td>
              <div class="d-flex flex-wrap gap-1">
                <RouterLink :to="`/paiements/${paiement.id}/edit`" class="btn btn-primary btn-sm">
                  Modifier
                </RouterLink>
                <button v-if="estAdmin" class="btn btn-danger btn-sm" @click="supprimer(paiement)">
                  Supprimer
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="paiements.length === 0">
            <td colspan="8" class="text-center text-secondary">Aucun paiement</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <nav class="d-flex flex-wrap justify-content-between align-items-center gap-2" aria-label="Pagination">
      <span class="text-secondary">
        Page {{ page }} sur {{ totalPages }} · {{ total }} paiement(s)
      </span>
      <div class="btn-group">
        <button class="btn btn-outline-dark" :disabled="page <= 1" @click="chargerPage(page - 1)">
          Précédent
        </button>
        <button class="btn btn-outline-dark" :disabled="page >= totalPages" @click="chargerPage(page + 1)">
          Suivant
        </button>
      </div>
    </nav>
  </main>
</template>

<script setup>
import { ref, computed, onBeforeMount } from "vue";
import { RouterLink } from "vue-router";
import usePaiements from "../../services/PaiementServices";
import { useUserStore } from "../../stores/userStore";

const { getAllPaiements, deletePaiement } = usePaiements();
const userStore = useUserStore();
// la suppression est réservée à l'admin (l'employé peut ajouter et modifier)
const estAdmin = computed(() => userStore.role === "admin");

const paiements = ref([]);
const page = ref(1);
const totalPages = ref(1);
const total = ref(0);
const message = ref("");

// "45.00" devient "45,00"
const prix = (valeur) => Number(valeur).toFixed(2).replace(".", ",");
// "2026-12-10T..." devient "10/12/2026"
const date = (valeur) => (valeur ? new Date(valeur).toLocaleDateString("fr-CA") : "—");
// "en_attente" devient "En attente", "penalite" devient "Pénalité"...
const libelles = {
  location: "Location", caution: "Caution", penalite: "Pénalité", remboursement: "Remboursement",
  carte: "Carte", especes: "Espèces", virement: "Virement", paypal: "PayPal",
  en_attente: "En attente", paye: "Payé", annule: "Annulé", rembourse: "Remboursé",
};
const libelle = (valeur) => libelles[valeur] || valeur;
const couleurStatut = (statut) =>
  ({ paye: "bg-success", en_attente: "bg-warning text-dark", annule: "bg-danger", rembourse: "bg-secondary" })[statut] || "bg-light text-dark";

function chargerPage(numero) {
  getAllPaiements(numero)
    .then((resultat) => {
      paiements.value = resultat.data;
      page.value = resultat.pagination.page;
      totalPages.value = resultat.pagination.totalPages || 1;
      total.value = resultat.pagination.total;
    })
    .catch(() => {
      message.value = "Impossible de charger les paiements (le backend est-il lancé ?)";
    });
}

onBeforeMount(() => {
  chargerPage(1);
});

async function supprimer(paiement) {
  message.value = "";
  if (!confirm(`Voulez-vous vraiment supprimer le paiement « ${paiement.reference || paiement.id} » ?`)) return;
  try {
    await deletePaiement(paiement.id);
    chargerPage(1);
  } catch (err) {
    message.value = err.response?.data?.message || "Suppression impossible";
  }
}
</script>