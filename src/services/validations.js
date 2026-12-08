// Validations cote client (avant l'envoi a l'API)
// Chaque fonction renvoie un tableau d'erreurs { path, msg },
// le meme format que les erreurs de l'API (express-validator) :
// les formulaires les affichent donc de la meme facon.

const vide = (valeur) => valeur === "" || valeur === null || valeur === undefined;

// code postal canadien : A1A 1A1 (avec ou sans espace)
const CODE_POSTAL = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/;
// telephone : chiffres, espaces, +, -, ., ( ) ; au moins 10 chiffres
const TELEPHONE = /^[0-9 ()+.-]+$/;

export function validerAgence(agence) {
  const erreurs = [];
  const ajouter = (path, msg) => erreurs.push({ path, msg });

  if (vide(agence.nom)) ajouter("nom", "Le nom est obligatoire");
  else if (agence.nom.length > 100) ajouter("nom", "Le nom ne doit pas dépasser 100 caractères");

  if (vide(agence.adresse)) ajouter("adresse", "L'adresse est obligatoire");

  if (vide(agence.ville)) ajouter("ville", "La ville est obligatoire");
  else if (agence.ville.length > 50) ajouter("ville", "La ville ne doit pas dépasser 50 caractères");

  if (vide(agence.code_postal)) ajouter("code_postal", "Le code postal est obligatoire");
  else if (!CODE_POSTAL.test(agence.code_postal.trim())) {
    ajouter("code_postal", "Le code postal doit être au format A1A 1A1");
  }

  // le telephone est facultatif, mais s'il est rempli il doit etre valide
  if (!vide(agence.telephone)) {
    const chiffres = agence.telephone.replace(/\D/g, "");
    if (!TELEPHONE.test(agence.telephone) || chiffres.length < 10 || agence.telephone.length > 20) {
      ajouter("telephone", "Le téléphone n'est pas valide (ex. : 613-555-1234)");
    }
  }

  if (vide(agence.heure_ouverture)) ajouter("heure_ouverture", "L'heure d'ouverture est obligatoire");
  if (vide(agence.heure_fermeture)) ajouter("heure_fermeture", "L'heure de fermeture est obligatoire");
  // "08:00" < "18:00" : les heures HH:MM se comparent comme du texte
  else if (!vide(agence.heure_ouverture) && agence.heure_fermeture <= agence.heure_ouverture) {
    ajouter("heure_fermeture", "L'heure de fermeture doit être après l'heure d'ouverture");
  }

  return erreurs;
}

export function validerLocation(location) {
  const erreurs = [];
  const ajouter = (path, msg) => erreurs.push({ path, msg });
  const nombre = (valeur) => Number(valeur);

  if (vide(location.numero_contrat)) ajouter("numero_contrat", "Le numéro de contrat est obligatoire");
  else if (location.numero_contrat.length > 20) {
    ajouter("numero_contrat", "Le numéro de contrat ne doit pas dépasser 20 caractères");
  }

  if (vide(location.userId)) ajouter("userId", "Le client est obligatoire");
  if (vide(location.voitureId)) ajouter("voitureId", "La voiture est obligatoire");
  if (vide(location.agenceRetraitId)) ajouter("agenceRetraitId", "L'agence de retrait est obligatoire");
  if (vide(location.agenceRetourId)) ajouter("agenceRetourId", "L'agence de retour est obligatoire");

  // les dates
  if (vide(location.date_retrait)) ajouter("date_retrait", "La date de retrait est obligatoire");
  if (vide(location.date_retour_prevue)) ajouter("date_retour_prevue", "La date de retour prévue est obligatoire");
  else if (!vide(location.date_retrait) && new Date(location.date_retour_prevue) <= new Date(location.date_retrait)) {
    ajouter("date_retour_prevue", "Le retour prévu doit être après la date de retrait");
  }
  if (!vide(location.date_retour_reelle) && !vide(location.date_retrait)) {
    if (new Date(location.date_retour_reelle) < new Date(location.date_retrait)) {
      ajouter("date_retour_reelle", "Le retour réel ne peut pas être avant la date de retrait");
    }
  }

  // les nombres
  if (vide(location.montant_total)) ajouter("montant_total", "Le montant total est obligatoire");
  else if (nombre(location.montant_total) < 0) ajouter("montant_total", "Le montant doit être positif");

  if (!vide(location.km_depart) && (!Number.isInteger(nombre(location.km_depart)) || nombre(location.km_depart) < 0)) {
    ajouter("km_depart", "Le km de départ doit être un entier positif");
  }
  if (!vide(location.km_retour) && (!Number.isInteger(nombre(location.km_retour)) || nombre(location.km_retour) < 0)) {
    ajouter("km_retour", "Le km de retour doit être un entier positif");
  } else if (!vide(location.km_retour) && !vide(location.km_depart) && nombre(location.km_retour) < nombre(location.km_depart)) {
    ajouter("km_retour", "Le km de retour doit être supérieur au km de départ");
  }
  if (!vide(location.frais_retard) && nombre(location.frais_retard) < 0) {
    ajouter("frais_retard", "Les frais de retard doivent être positifs");
  }

  return erreurs;
}
