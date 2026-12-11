import http from "./http";

const usePaiements = () => {
  // Lire les paiements, 10 par page (admin et employe)
  const getAllPaiements = async (page = 1, limit = 10) => {
    try {
      const result = await http.get(`/paiements?page=${page}&limit=${limit}`);
      // l'API renvoie { data: [...], pagination: { total, page, limit, totalPages } }
      return result.data;
    } catch (err) {
      console.log("erreur de lecture des paiements", err);
      throw err;
    }
  };

  // Lire un paiement
  const getPaiementById = async (id) => {
    try {
      const result = await http.get(`/paiements/${id}`);
      return result.data.data ?? result.data;
    } catch (err) {
      console.log("erreur de lecture du paiement", err);
      throw err;
    }
  };

  // Ajouter un paiement (admin et employe)
  const addPaiement = async (paiement) => {
    try {
      const result = await http.post("/paiements", paiement);
      return result.data;
    } catch (err) {
      console.log("erreur d'ajout du paiement", err);
      throw err;
    }
  };

  // Modifier un paiement (admin et employe)
  const updatePaiement = async (id, paiement) => {
    try {
      const result = await http.put(`/paiements/${id}`, paiement);
      return result.data;
    } catch (err) {
      console.log("erreur de modification du paiement", err);
      throw err;
    }
  };

  // Supprimer un paiement (admin seulement)
  const deletePaiement = async (id) => {
    try {
      const result = await http.delete(`/paiements/${id}`);
      return result.data;
    } catch (err) {
      console.log("erreur de suppression du paiement", err);
      throw err;
    }
  };

  return {
    getAllPaiements,
    getPaiementById,
    addPaiement,
    updatePaiement,
    deletePaiement,
  };
};

export default usePaiements;