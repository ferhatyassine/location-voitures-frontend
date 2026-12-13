import http from "./http";

const useAgences = () => {
  // Lire les agences (avec pagination : ?page=1&limit=10)
  const getAllAgences = async (page = 1, limit = 10) => {
    try {
      const result = await http.get(`/agences?page=${page}&limit=${limit}`);
      // l'API renvoie { data: [...], pagination: { total, page, limit, totalPages } }
      return result.data;
    } catch (err) {
      console.log("erreur de lecture des agences", err);
      throw err;
    }
  };

  // Lire une agence
  const getAgenceById = async (id) => {
    try {
      const result = await http.get(`/agences/${id}`);
      return result.data.data;
    } catch (err) {
      console.log("erreur de lecture de l'agence", err);
      throw err;
    }
  };

  // Ajouter une agence
  const addAgence = async (agence) => {
    try {
      const result = await http.post("/agences", agence);
      return result.data.data;
    } catch (err) {
      console.log("erreur d'ajout de l'agence", err);
      throw err;
    }
  };

  // Modifier une agence
  const updateAgence = async (id, agence) => {
    try {
      const result = await http.put(`/agences/${id}`, agence);
      return result.data.data;
    } catch (err) {
      console.log("erreur de modification de l'agence", err);
      throw err;
    }
  };

  // Supprimer une agence
  const deleteAgence = async (id) => {
    try {
      const result = await http.delete(`/agences/${id}`);
      return result.data;
    } catch (err) {
      console.log("erreur de suppression de l'agence", err);
      throw err;
    }
  };

  // Envoyer l'image d'une agence (form-data, champ "image")
  const uploadImageAgence = async (id, fichier) => {
    try {
      const formData = new FormData();
      formData.append("image", fichier);
      const result = await http.put(`/agences/${id}/image`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return result.data.data;
    } catch (err) {
      console.log("erreur d'envoi de l'image", err);
      throw err;
    }
  };

  return {
    getAllAgences,
    getAgenceById,
    addAgence,
    updateAgence,
    deleteAgence,
    uploadImageAgence,
  };
};

export default useAgences;
