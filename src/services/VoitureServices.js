import http from "./http";

const useVoitures = () => {
  // Lire les voitures, 6 par page
  const getAllVoitures = async (page = 1, limit = 6) => {
    try {
      const result = await http.get(`/voitures?page=${page}&limit=${limit}`);
      // l'API renvoie { totalItems, totalPages, currentPage, voitures: [...] }
      return result.data;
    } catch (err) {
      console.log("erreur de lecture des voitures", err);
      throw err;
    }
  };

  // Lire une voiture
  const getVoitureById = async (id) => {
    try {
      const result = await http.get(`/voitures/${id}`);
      return result.data;
    } catch (err) {
      console.log("erreur de lecture de la voiture", err);
      throw err;
    }
  };

  // Ajouter une voiture (admin)
  const addVoiture = async (voiture) => {
    try {
      const result = await http.post("/voitures", voiture);
      return result.data;
    } catch (err) {
      console.log("erreur d'ajout de la voiture", err);
      throw err;
    }
  };

  // Modifier une voiture (admin)
  const updateVoiture = async (id, voiture) => {
    try {
      const result = await http.put(`/voitures/${id}`, voiture);
      return result.data;
    } catch (err) {
      console.log("erreur de modification de la voiture", err);
      throw err;
    }
  };

  // Supprimer une voiture (admin)
  const deleteVoiture = async (id) => {
    try {
      const result = await http.delete(`/voitures/${id}`);
      return result.data;
    } catch (err) {
      console.log("erreur de suppression de la voiture", err);
      throw err;
    }
  };

  // Envoyer la photo d'une voiture (admin, champ "image")
  const uploadPhotoVoiture = async (id, fichier) => {
    try {
      const formData = new FormData();
      formData.append("image", fichier);
      const result = await http.put(`/voitures/${id}/image`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return result.data.data;
    } catch (err) {
      console.log("erreur d'envoi de la photo", err);
      throw err;
    }
  };

  return {
    getAllVoitures,
    getVoitureById,
    addVoiture,
    updateVoiture,
    deleteVoiture,
    uploadPhotoVoiture,
  };
};

export default useVoitures;