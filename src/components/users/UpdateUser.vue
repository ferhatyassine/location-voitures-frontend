<template>
  <main class="container py-4">
    <RouterLink to="/users" class="d-inline-block mb-3"
      >← Retour à la liste</RouterLink
    >
    <h1 class="h2">Modifier l'utilisateur</h1>

    <div v-if="message" class="alert alert-danger">{{ message }}</div>
    <div v-if="succes" class="alert alert-success">{{ succes }}</div>

    <UserForm
      v-if="user"
      :user="user"
      :erreurs="erreurs"
      texte-bouton="Enregistrer"
      @submit="submit"
    />

    <!-- Photo de profil (Multer, champ "image") -->
    <form v-if="user" @submit.prevent="envoyerImage" class="card p-4 mt-4">
      <h2 class="h5">Photo de profil</h2>
      <div class="row g-3 align-items-end">
        <div class="col-12 col-md-8">
          <label class="form-label" for="image"
            >Image (JPG, PNG ou WEBP, 2 Mo max)</label
          >
          <input
            id="image"
            type="file"
            class="form-control"
            accept="image/jpeg,image/png,image/webp"
            @change="choisirFichier"
          />
        </div>
        <div class="col-12 col-md-4 d-grid">
          <button type="submit" class="btn btn-dark" :disabled="!fichier">
            Envoyer l'image
          </button>
        </div>
      </div>
    </form>
  </main>
</template>

<script setup>
import { ref, onBeforeMount } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import useUsers from "../../services/UserServices";
import UserForm from "./UserForm.vue";

const { getUserById, updateUser, uploadPhotoUser } = useUsers();
const route = useRoute();
const router = useRouter();
const user = ref(null);
const fichier = ref(null);
const erreurs = ref([]);
const message = ref("");
const succes = ref("");

// on n'envoie pas les champs facultatifs laisses vides
const sansChampsVides = (objet) =>
  Object.fromEntries(
    Object.entries(objet).filter(
      ([, valeur]) => valeur !== "" && valeur !== null,
    ),
  );

onBeforeMount(() => {
  getUserById(route.params.id)
    .then((data) => {
      // on garde seulement les champs du formulaire
      user.value = {
        prenom: data.prenom ?? "",
        nom: data.nom ?? "",
        email: data.email ?? "",
        mdp: "",
        telephone: data.telephone ?? "",
        naissance: (data.naissance || "").slice(0, 10),
        num_permis: data.num_permis ?? "",
        expiration_permis: (data.expiration_permis || "").slice(0, 10),
        actif: !!data.actif,
      };
    })
    .catch(() => {
      message.value = "Utilisateur introuvable";
    });
});

function submit() {
  erreurs.value = [];
  message.value = "";
  updateUser(route.params.id, sansChampsVides(user.value))
    .then(() => {
      router.push("/users");
    })
    .catch((err) => {
      erreurs.value = err.response?.data?.errors || [];
      message.value = erreurs.value.length
        ? ""
        : err.response?.data?.message || "Modification impossible";
    });
}

function choisirFichier(event) {
  fichier.value = event.target.files[0] || null;
}

function envoyerImage() {
  message.value = "";
  succes.value = "";
  uploadPhotoUser(route.params.id, fichier.value)
    .then(() => {
      succes.value = "Image enregistrée";
    })
    .catch((err) => {
      message.value =
        err.response?.data?.message || "Envoi de l'image impossible";
    });
}
</script>

<style lang="css" scoped></style>
